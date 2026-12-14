// Starts the client without a terminal: the same setup as `npm run dev:secondary` (Vite on port
// 5174 + NW.js with the .nw-local-data profile, so accounts and settings are shared), but with no
// visible console. Vite is stopped when the game window closes. Output goes to the system temp
// folder (node-haxball-client-fork-launcher.log) for troubleshooting.
//
// Used by scripts/launch.vbs, which the desktop shortcut (npm run shortcut) points to.

import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { findpath } from "nw";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.argv[2]) || 5174;
const devUrl = `http://localhost:${port}`;
const log = fs.createWriteStream(path.join(os.tmpdir(), "node-haxball-client-fork-launcher.log"), { flags: "w" });
const write = (line) => log.write(`[${new Date().toISOString()}] ${line}\n`);

function isServing() {
  return new Promise((resolve) => {
    const request = http.get(devUrl, (response) => { response.resume(); resolve(true); });
    request.on("error", () => resolve(false));
    request.setTimeout(1000, () => { request.destroy(); resolve(false); });
  });
}

async function waitForServer(timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await isServing()) return true;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return false;
}

let vite = null;
const stopVite = () => {
  if (!vite || vite.exitCode !== null) return;
  // Vite may have child processes (esbuild); kill the whole tree.
  spawnSync("taskkill", ["/pid", String(vite.pid), "/t", "/f"], { windowsHide: true, stdio: "ignore" });
};
process.on("exit", stopVite);

try {
  if (await isServing()) {
    write(`Reusing the dev server already running on ${devUrl}`);
  } else {
    write(`Starting Vite on port ${port}`);
    vite = spawn(process.execPath, [path.join(projectRoot, "node_modules", "vite", "bin", "vite.js"), "--port", String(port), "--strictPort"], {
      cwd: projectRoot,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
    });
    vite.stdout.on("data", (chunk) => log.write(chunk));
    vite.stderr.on("data", (chunk) => log.write(chunk));
    vite.on("exit", (code) => write(`Vite exited (${code})`));
    if (!(await waitForServer(60_000))) throw new Error(`Vite did not start on ${devUrl}`);
  }

  const nwExecutable = await findpath();
  write(`Starting NW.js: ${nwExecutable}`);
  const nw = spawn(nwExecutable, [`--user-data-dir=${path.join(projectRoot, ".nw-local-data")}`, `--dev-port=${port}`, projectRoot, "development"], {
    cwd: projectRoot,
    windowsHide: false,
    stdio: ["ignore", "pipe", "pipe"],
  });
  nw.stdout.on("data", (chunk) => log.write(chunk));
  nw.stderr.on("data", (chunk) => log.write(chunk));
  nw.on("error", (error) => { write(`NW.js failed: ${error.message}`); process.exit(1); });
  nw.on("exit", (code) => { write(`NW.js exited (${code})`); process.exit(0); });
} catch (error) {
  write(`Launch failed: ${error.stack || error.message}`);
  stopVite();
  process.exit(1);
}
