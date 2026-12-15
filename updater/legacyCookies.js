// Brings over, once, the sign-ins of the app's previous name: the cookies of its profile (TikTok,
// Instagram, YouTube and any other site opened inside the client).
//
// The profile folder follows the app's name, so after a rename (1.3 "node-haxball-client", 2.0.1
// "node-haxball-client-fork", 2.0.2 "haxballcito") the sites would ask to sign in again. Updates
// that keep the name keep the profile, and these cookies with it.
//
// Chromium keeps cookies in an SQLite file (Default/Network/Cookies) with each value encrypted:
// "v10" + AES-256-GCM on Windows, with a key that "Local State" keeps encrypted by DPAPI for the
// Windows user; "v10" + AES-128-CBC with a fixed key on Linux ("v11", the keyring's, is skipped).
// From database version 24 the plain value starts with the SHA-256 of the cookie's host. This
// only reads the old profile, and sets through chrome.cookies the cookies this profile lacks.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { Buffer } from "node:buffer";
import process from "node:process";
import { execFile } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import { previousDataPath } from "./legacyLocalStorage.js";

const MARKER = "previous-cookies-imported";
// Seconds between 1601-01-01 (Chromium's epoch) and 1970-01-01.
const WINDOWS_EPOCH = 11644473600;
const SAME_SITE = { 0: "no_restriction", 1: "lax", 2: "strict" };

function cookiesFile(profile) {
  return [path.join(profile, "Network", "Cookies"), path.join(profile, "Cookies")].find((file) => fs.existsSync(file));
}

/** The key that "Local State" next to the profile keeps for its cookies, or null. */
function windowsKey(profile) {
  return new Promise((resolve) => {
    let encrypted;
    try {
      const state = JSON.parse(fs.readFileSync(path.join(path.dirname(profile), "Local State"), "utf8"));
      encrypted = Buffer.from(state.os_crypt.encrypted_key, "base64");
    } catch {
      return resolve(null);
    }
    if (encrypted.subarray(0, 5).toString() !== "DPAPI") return resolve(null);
    const script = "Add-Type -AssemblyName System.Security; $b=[Convert]::FromBase64String([Console]::In.ReadToEnd());" +
      "[Convert]::ToBase64String([Security.Cryptography.ProtectedData]::Unprotect($b,$null,'CurrentUser'))";
    const child = execFile("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script],
      { windowsHide: true, timeout: 20000 }, (err, stdout) => {
        const key = err ? null : Buffer.from(stdout.trim(), "base64");
        resolve(key?.length === 32 ? key : null);
      });
    child.stdin.end(encrypted.subarray(5).toString("base64"));
  });
}

function decrypter(key, version) {
  const linuxKey = crypto.pbkdf2Sync("peanuts", "saltysalt", 1, 16, "sha1");
  return (encrypted, plainValue) => {
    if (!encrypted?.length) return plainValue ?? null;
    if (encrypted.subarray(0, 3).toString() !== "v10") return null;
    let plain;
    try {
      if (key) {
        const decipher = crypto.createDecipheriv("aes-256-gcm", key, encrypted.subarray(3, 15));
        decipher.setAuthTag(encrypted.subarray(encrypted.length - 16));
        plain = Buffer.concat([decipher.update(encrypted.subarray(15, encrypted.length - 16)), decipher.final()]);
      } else {
        const decipher = crypto.createDecipheriv("aes-128-cbc", linuxKey, Buffer.alloc(16, " "));
        plain = Buffer.concat([decipher.update(encrypted.subarray(3)), decipher.final()]);
      }
    } catch {
      return null;
    }
    return (version >= 24 ? plain.subarray(32) : plain).toString("utf8");
  };
}

/** The old profile's lasting cookies, decrypted, as chrome.cookies.set details. */
export async function readPreviousCookies(profile) {
  const file = cookiesFile(profile);
  if (!file) return [];
  const key = process.platform === "win32" ? await windowsKey(profile) : null;
  // Without the key nothing can be read: no marker, so the next start tries again.
  if (process.platform === "win32" && !key) throw new Error("could not read the previous profile's cookie key");
  // A copy, so the old app's file is never opened for writing (or locked if it is running).
  const copy = path.join(os.tmpdir(), `haxballcito-cookies-${process.pid}.db`);
  fs.copyFileSync(file, copy);
  try {
    const db = new DatabaseSync(copy, { readOnly: true });
    try {
      const version = Number(db.prepare("SELECT value FROM meta WHERE key = 'version'").get()?.value ?? 0);
      const decrypt = decrypter(key, version);
      const now = Date.now() / 1000;
      const cookies = [];
      // Chromium's times (microseconds since 1601) are past JavaScript's safe integers.
      const rows = db.prepare("SELECT * FROM cookies");
      rows.setReadBigInts(true);
      for (const row of rows.all()) {
        // Lasting cookies only, and not the ones kept apart per top site (partitioned).
        if (!Number(row.is_persistent) || row.top_frame_site_key) continue;
        const expirationDate = Number(row.expires_utc) / 1e6 - WINDOWS_EPOCH;
        if (expirationDate <= now) continue;
        const value = decrypt(row.encrypted_value && Buffer.from(row.encrypted_value), row.value);
        if (value === null) continue;
        const host = String(row.host_key);
        const sameSite = SAME_SITE[Number(row.samesite)];
        const secure = Boolean(Number(row.is_secure)) || sameSite === "no_restriction";
        cookies.push({
          url: `${secure ? "https" : "http"}://${host.replace(/^\./, "")}${row.path || "/"}`,
          name: row.name,
          value,
          ...(host.startsWith(".") ? { domain: host } : {}),
          path: row.path || "/",
          secure,
          httpOnly: Boolean(Number(row.is_httponly)),
          ...(sameSite ? { sameSite } : {}),
          expirationDate,
        });
      }
      return cookies;
    } finally {
      db.close();
    }
  } finally {
    fs.rmSync(copy, { force: true });
  }
}

// chrome.cookies in NW.js answers through callbacks only.
const call = (fn, details) => new Promise((resolve) => fn(details, (result) => resolve(result ?? null)));

const cookieId = (domain, name, cookiePath) => `${domain.replace(/^\./, "")}\n${name}\n${cookiePath}`;

/**
 * Once per profile: sets the cookies of the newest previous name's profile that this one does
 * not have (a sign-in made in this profile wins).
 * @returns {Promise<{ imported: number, from: string } | null>}
 */
export async function importPreviousCookies({ cookiesApi, dataPath, name, previousNames = [] }) {
  const marker = path.join(dataPath, MARKER);
  if (fs.existsSync(marker)) return null;
  let result = null;
  for (const candidate of previousNames.filter(Boolean)) {
    const profile = previousDataPath(dataPath, name, candidate);
    if (!profile || !cookiesFile(profile)) continue;
    const cookies = await readPreviousCookies(profile);
    const existing = new Set(((await call(cookiesApi.getAll, {})) ?? []).map((c) => cookieId(c.domain, c.name, c.path)));
    let imported = 0;
    for (const cookie of cookies) {
      if (existing.has(cookieId(cookie.domain ?? new URL(cookie.url).hostname, cookie.name, cookie.path))) continue;
      if (await call(cookiesApi.set, cookie)) imported++;
    }
    result = { imported, from: profile };
    break;
  }
  fs.writeFileSync(marker, result ? `${result.from} ${result.imported}` : "none");
  return result;
}
