// Builds the Windows release with the version in every name, so each download is easy to tell apart:
//
//   ../<name>-out/<version>/                     (<name>: package.json "name", haxballcito)
//     <name>-<version>/                          the app folder
//       <name>-<version>.exe
//     <name>-<version>-win.zip                   the same folder's contents, ready to upload
//     manifest.json                                  what installed copies read to find updates
//
// The manifest points at the versioned zip and names the versioned exe ("execPath"), which is what
// lets copies that are already installed (with the old updater) find and start the new executable.
// Release notes come from release-notes.json (and release-notes-short.json for old update prompts).
//
// Usage: npm run dist:win            (build + zip + manifest)
//        npm run dist:win -- --no-zip
//        npm run dist:win -- --manifest-only   (only rewrites manifest.json, e.g. after editing notes)

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(fs.readFileSync(path.join(projectRoot, "package.json"), "utf8"));
const { name, version } = pkg;
const appName = `${name}-${version}`;
const exeName = `${appName}.exe`;
const zipName = `${appName}-win.zip`;

const outRoot = path.resolve(projectRoot, "..", `${name}-out`, version);
const appDir = path.join(outRoot, appName);
const zipPath = path.join(outRoot, zipName);
const manifestOnly = process.argv.includes("--manifest-only");
const skipZip = manifestOnly || process.argv.includes("--no-zip");

function run(command, args) {
  console.log(`> ${command} ${args.join(" ")}`);
  const result = spawnSync(command, args, { cwd: projectRoot, stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) {
    console.error(`Command failed (${result.status}): ${command}`);
    process.exit(result.status || 1);
  }
}

if (!manifestOnly) {
  fs.rmSync(appDir, { recursive: true, force: true });

  run("node", ["scripts/build-plugins.mjs"]);
  run("npx", ["vite", "build"]);
  run("npx", [
    "nwbuild",
    "--platform=win",
    "--mode=build",
    "--flavor=normal",
    // Community ffmpeg with AAC/H.264: the stock one has no AAC, so Instagram videos fail to play.
    "--ffmpeg=true",
    "--cacheDir=../nw-cache",
    `--outDir="${appDir}"`,
    "--managedManifest=true",
    // The exe's icon (several sizes); the windows use icons/app.png (package.json "window").
    "--app.icon=icons/app.ico",
    '"./dist/**/* ./updater/* ./icons/* ./main.js ./package.json"',
  ]);

  // nw-builder names the exe after the package; give it the version too.
  const builtExe = path.join(appDir, `${name}.exe`);
  if (!fs.existsSync(builtExe)) {
    console.error(`Expected ${builtExe} after the build.`);
    process.exit(1);
  }
  fs.renameSync(builtExe, path.join(appDir, exeName));
}

const downloadBase = path.posix.dirname(pkg.packages?.win?.url || "");
// Release notes: release-notes.json has every version's notes. The manifest carries
// - releases: all of them, newest first; updaters from 1.3.21 on show every version newer than the
//   installed one, each under its own heading, in a scrollable list.
// - notes: one-line notes from release-notes-short.json for the versions after the last one with the old
//   prompt (1.3.1 and before), which sizes its window as one line per note and has no scroll.
const LAST_OLD_PROMPT = "1.3.1";
const compareVersions = (a, b) => {
  const pa = a.split(".").map(Number), pb = b.split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  return 0;
};
const readNotes = (file) => {
  const full = path.join(projectRoot, file);
  return fs.existsSync(full) ? JSON.parse(fs.readFileSync(full, "utf8")) : {};
};
const versionsIn = (all) => Object.keys(all).filter((key) => /^\d+(\.\d+)*$/.test(key) && compareVersions(key, version) <= 0).sort((a, b) => compareVersions(b, a));
const allNotes = readNotes("release-notes.json");
const releases = versionsIn(allNotes).filter((v) => Array.isArray(allNotes[v]) && allNotes[v].length).map((v) => ({ version: v, notes: allNotes[v] }));
if (!releases.some((release) => release.version === version)) {
  console.warn(`No release notes for ${version} in release-notes.json; the update prompt will show the generic message.`);
}
const shortNotes = readNotes("release-notes-short.json");
const shortVersions = versionsIn(shortNotes).filter((v) => compareVersions(v, LAST_OLD_PROMPT) > 0 && Array.isArray(shortNotes[v]));
const legacyNotes = shortVersions.flatMap((v) => shortVersions.length > 1 ? [`— Versión ${v} —`, ...shortNotes[v]] : shortNotes[v]);
const longLegacyNote = legacyNotes.find((note) => note.length > 56);
if (longLegacyNote) console.warn(`Short note too long for old update prompts (keep it under 56 characters): ${longLegacyNote}`);

const manifest = {
  name,
  version,
  ...(legacyNotes.length ? { notes: legacyNotes } : {}),
  ...(releases.length ? { releases } : {}),
  packages: {
    win: { url: `${downloadBase}/${zipName}`, execPath: exeName },
  },
};
fs.mkdirSync(outRoot, { recursive: true });
fs.writeFileSync(path.join(outRoot, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

if (!skipZip) {
  fs.rmSync(zipPath, { force: true });
  // Files sit at the root of the zip: "Extract all" then makes a folder named after the zip, and the
  // updater finds execPath directly inside the extracted folder.
  run("powershell", [
    "-NoProfile",
    "-Command",
    `"Compress-Archive -Path '${appDir}\\*' -DestinationPath '${zipPath}' -Force"`,
  ]);
}

console.log(`\nApp folder: ${appDir}`);
if (!skipZip) console.log(`Zip:        ${zipPath}`);
console.log(`Manifest:   ${path.join(outRoot, "manifest.json")}`);
