// Where clips are saved, the folder picker and the clickable file name in the chat (from GifClip 2.3).
// Shared by the room part and the client part of Clips: both run in the same window.

const PICK_KEY = "clips.folder"; // { path, base }: the folder chosen with "Choose folder"

export function nodeModules() {
  try {
    return { fs: require("fs"), path: require("path"), os: require("os"), cp: require("child_process") };
  } catch {
    return null;
  }
}

const platform = () => (typeof process !== "undefined" && process.platform) || "win32";

function readPick() {
  try {
    return JSON.parse(localStorage.getItem(PICK_KEY) || "null");
  } catch {
    return null;
  }
}
export function writePick(pick) {
  try {
    if (pick) localStorage.setItem(PICK_KEY, JSON.stringify(pick));
    else localStorage.removeItem(PICK_KEY);
  } catch {
    /* no storage */
  }
}

export function defaultFolder(m = nodeModules()) {
  return m ? m.path.join(m.os.homedir(), "Documents", "Haxballcito Clips") : null;
}

// The folder in use: the one picked with "Choose folder" (while the "folder" setting is not changed
// by hand: where the client cannot save the setting, it stays in localStorage), else the "folder"
// setting, else Documents/Haxballcito Clips. "~" is the home folder.
export function clipsFolder(setting) {
  const m = nodeModules();
  if (!m) return null;
  const v = String(setting || "").trim();
  const pick = readPick();
  const chosen = pick && pick.path && (v === pick.base || v === pick.path) ? pick.path : v;
  const expanded = chosen === "~" || /^~[\\/]/.test(chosen) ? m.path.join(m.os.homedir(), chosen.slice(1)) : chosen;
  return m.path.resolve(expanded || defaultFolder(m));
}

function nearestExisting(m, p) {
  let d = p;
  for (let i = 0; i < 10 && d; i++) {
    try {
      if (m.fs.statSync(d).isDirectory()) return d;
    } catch {
      /* go up */
    }
    const up = m.path.dirname(d);
    if (up === d) break;
    d = up;
  }
  return m.os.homedir();
}

const PS_PICK = String.raw`
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false
Add-Type -AssemblyName System.Windows.Forms
$owner = New-Object System.Windows.Forms.Form
$owner.TopMost = $true
$f = New-Object System.Windows.Forms.FolderBrowserDialog
$f.Description = 'Folder for clips'
$f.ShowNewFolderButton = $true
if ($env:CLIPS_START) { $f.SelectedPath = $env:CLIPS_START }
if ($f.ShowDialog($owner) -eq [System.Windows.Forms.DialogResult]::OK) { [Console]::Out.Write($f.SelectedPath) }
`;

// The system's folder picker. Resolves to the folder, or null when cancelled.
export function pickFolder(start) {
  const m = nodeModules();
  if (!m) return Promise.reject(new Error("this client cannot pick folders: write the path in the \"folder\" setting"));
  start = nearestExisting(m, start || defaultFolder(m));
  return new Promise((resolve) => {
    const done = (err, out) => {
      const p = String(out || "").trim();
      resolve(!err && p ? m.path.resolve(p) : null);
    };
    const opts = { timeout: 10 * 60 * 1000, windowsHide: true, env: { ...process.env, CLIPS_START: start } };
    const os = platform();
    if (os === "win32") {
      const b64 = Buffer.from(PS_PICK, "utf16le").toString("base64");
      m.cp.execFile("powershell.exe", ["-NoProfile", "-STA", "-ExecutionPolicy", "Bypass", "-EncodedCommand", b64], opts, done);
    } else if (os === "darwin") {
      m.cp.execFile("osascript", ["-e", 'POSIX path of (choose folder with prompt "Folder for clips")'], opts, done);
    } else {
      m.cp.execFile("zenity", ["--file-selection", "--directory", "--title=Folder for clips", `--filename=${start}/`], opts, (err, out) => {
        if (err && err.code === "ENOENT") m.cp.execFile("kdialog", ["--getexistingdirectory", start], opts, done);
        else done(err, out);
      });
    }
  });
}

export function openPath(file) {
  if (typeof nw !== "undefined" && nw.Shell?.openItem) {
    nw.Shell.openItem(file);
    return;
  }
  const m = nodeModules();
  if (!m) return;
  const os = platform();
  const cmd = os === "win32" ? "explorer.exe" : os === "darwin" ? "open" : "xdg-open";
  const child = m.cp.spawn(cmd, [file], { detached: true, stdio: "ignore", windowsHide: true });
  child.on("error", () => {});
  child.unref();
}

const LINK_CSS = "text-decoration:underline;cursor:pointer;pointer-events:auto;";

// Underlines the file name in the chat message that was just written, to open the file with a click.
function linkInChat(name, file) {
  try {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let found = null;
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.nodeValue.includes(name) && n.parentElement && !n.parentElement.closest("style,script,[data-clip-link]")) found = n;
    }
    if (!found) return false;
    const mid = found.splitText(found.nodeValue.indexOf(name));
    mid.splitText(name.length);
    const a = document.createElement("span");
    a.textContent = name;
    a.title = "Open";
    a.dataset.clipLink = "";
    a.style.cssText = LINK_CSS;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openPath(file);
    });
    mid.parentNode.replaceChild(a, mid);
    return true;
  } catch {
    return false;
  }
}

// After the "saved" notice: a few tries, as the chat shows it a moment later.
export function linkSavedFile(name, file) {
  if (typeof document === "undefined") return;
  let tries = 0;
  const attempt = () => {
    if (!linkInChat(name, file) && ++tries < 5) setTimeout(attempt, 150);
  };
  setTimeout(attempt, 60);
}
