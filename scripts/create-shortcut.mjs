// Creates a "Node Haxball Client" shortcut on the desktop and in the Start menu that opens the
// client with no terminal (see scripts/launch.mjs). Usage: npm run shortcut

import { spawnSync } from "node:child_process";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { findpath } from "nw";

if (process.platform !== "win32") {
  console.error("Shortcuts are only created on Windows.");
  process.exit(1);
}

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const launcher = path.join(projectRoot, "scripts", "launch.vbs");
const icon = await findpath(); // nw.exe carries an icon; the project has no .ico of its own

const quote = (value) => `'${String(value).replace(/'/g, "''")}'`;
const command = `
$shell = New-Object -ComObject WScript.Shell
$targets = @([Environment]::GetFolderPath('Desktop'), (Join-Path ([Environment]::GetFolderPath('Programs')) ''))
foreach ($folder in $targets) {
  $link = $shell.CreateShortcut((Join-Path $folder 'Node Haxball Client (fork).lnk'))
  $link.TargetPath = Join-Path $env:WINDIR 'System32\\wscript.exe'
  $link.Arguments = '"' + ${quote(launcher)} + '"'
  $link.WorkingDirectory = ${quote(projectRoot)}
  $link.IconLocation = ${quote(icon)} + ',0'
  $link.Description = 'Node Haxball Client'
  $link.Save()
  Write-Output $link.FullName
}
`;

const result = spawnSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", command], { encoding: "utf8" });
if (result.status !== 0) {
  console.error(result.stderr || "Could not create the shortcut.");
  process.exit(1);
}
console.log(`Shortcut created:\n${result.stdout.trim()}`);
