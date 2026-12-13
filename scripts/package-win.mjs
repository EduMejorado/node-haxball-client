// Builds the Windows release with the version in every name, so each download is easy to tell apart:
//
//   ../node-haxball-client-out/<version>/
//     node-haxball-client-<version>/                the app folder
//       node-haxball-client-<version>.exe
//     node-haxball-client-<version>-win.zip          the same folder's contents, ready to upload
//     manifest.json                                  what installed copies read to find updates
//
// The manifest points at the versioned zip and names the versioned exe ("execPath"), which is what
// lets copies that are already installed (with the old updater) find and start the new executable.
// Release notes come from release-notes.json, under the current version.
//
// Usage: npm run dist:win            (build + zip + manifest)
//        npm run dist:win -- --no-zip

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
const skipZip = process.argv.includes("--no-zip");

function run(command, args) {
  console.log(`> ${command} ${args.join(" ")}`);
  const result = spawnSync(command, args, { cwd: projectRoot, stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) {
    console.error(`Command failed (${result.status}): ${command}`);
    process.exit(result.status || 1);
  }
}

fs.rmSync(appDir, { recursive: true, force: true });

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
  '"./dist/**/* ./updater/* ./main.js ./package.json"',
]);

// nw-builder names the exe after the package; give it the version too.
const builtExe = path.join(appDir, `${name}.exe`);
if (!fs.existsSync(builtExe)) {
  console.error(`Expected ${builtExe} after the build.`);
  process.exit(1);
}
fs.renameSync(builtExe, path.join(appDir, exeName));

const downloadBase = path.posix.dirname(pkg.packages?.win?.url || "");
const notesFile = path.join(projectRoot, "release-notes.json");
const notes = fs.existsSync(notesFile) ? JSON.parse(fs.readFileSync(notesFile, "utf8"))[version] : undefined;
if (!Array.isArray(notes) || notes.length === 0) {
  console.warn(`No release notes for ${version} in release-notes.json; the update prompt will show the generic message.`);
}

const manifest = {
  name,
  version,
  ...(Array.isArray(notes) && notes.length ? { notes } : {}),
  packages: {
    win: { url: `${downloadBase}/${zipName}`, execPath: exeName },
  },
};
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
