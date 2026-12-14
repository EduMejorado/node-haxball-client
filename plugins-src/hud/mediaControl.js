// Media controls for the Music HUD: play/pause, previous/next and the music app's own volume.
//
// Playback goes through the Windows media session of the player shown in the HUD (the same one
// as the volume flyout), so it works with the free Spotify app, browsers and most players.
// Volume changes only that app's audio session (as in the Windows volume mixer), never the game
// or the system volume. One idle-priority PowerShell process takes one JSON command per line on
// stdin and answers one JSON line; it starts on the first command and exits when idle.
// When a player is not in the Windows media session (or Windows has none), play/pause and
// previous/next fall back to the keyboard's media keys.

const IDLE_EXIT_MS = 5 * 60 * 1000;
const COMMAND_TIMEOUT_MS = 4000;
// Starting PowerShell and compiling its helpers takes a few seconds on slow computers: the first
// command waits for that before its own timeout counts.
const STARTUP_TIMEOUT_MS = 20000;
export const VOLUME_STEP = 0.05;

const SCRIPT = String.raw`
$ErrorActionPreference='SilentlyContinue'
try{(Get-Process -Id $PID).PriorityClass='Idle'}catch{}
[Console]::OutputEncoding=[Text.Encoding]::UTF8
Add-Type -Language CSharp -TypeDefinition @"
using System; using System.Runtime.InteropServices; using System.Collections.Generic; using System.Diagnostics;
namespace HaxMedia {
[Guid("BCDE0395-E52F-467C-8E3D-C4579291692E"), ComImport] class MMDeviceEnumeratorCo {}
[Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMMDeviceEnumerator { [PreserveSig] int EnumAudioEndpoints(int dataFlow, int stateMask, out IMMDeviceCollection c); }
[Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMMDeviceCollection { [PreserveSig] int GetCount(out int c); [PreserveSig] int Item(int i, out IMMDevice d); }
[Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMMDevice { [PreserveSig] int Activate(ref Guid iid, int dwClsCtx, IntPtr pActivationParams, [MarshalAs(UnmanagedType.IUnknown)] out object ppInterface); }
[Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IAudioSessionManager2 { int NotImpl1(); int NotImpl2(); [PreserveSig] int GetSessionEnumerator(out IAudioSessionEnumerator e); }
[Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IAudioSessionEnumerator { [PreserveSig] int GetCount(out int c); [PreserveSig] int GetSession(int i, out IAudioSessionControl2 s); }
[Guid("bfb7ff88-7239-4fc9-8fa2-07c950be9c6d"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IAudioSessionControl2 {
  int NotImpl0(); int NotImpl1(); int NotImpl2(); int NotImpl3(); int NotImpl4(); int NotImpl5(); int NotImpl6(); int NotImpl7(); int NotImpl8();
  int NotImpl9(); int NotImpl10(); [PreserveSig] int GetProcessId(out uint pid); }
[Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface ISimpleAudioVolume {
  [PreserveSig] int SetMasterVolume(float l, ref Guid ctx); [PreserveSig] int GetMasterVolume(out float l); [PreserveSig] int SetMute(bool m, ref Guid ctx); [PreserveSig] int GetMute(out bool m); }
public static class Audio {
  // Sessions of every active output device: an app may play on a device other than the default.
  static IEnumerable<KeyValuePair<string, IAudioSessionControl2>> Sessions() {
    var en = (IMMDeviceEnumerator)(new MMDeviceEnumeratorCo()); IMMDeviceCollection col;
    if (en.EnumAudioEndpoints(0, 1, out col) != 0) yield break; int dn; col.GetCount(out dn);
    for (int d = 0; d < dn; d++) { IMMDevice dev; col.Item(d, out dev); Guid iid = typeof(IAudioSessionManager2).GUID; object o;
      if (dev.Activate(ref iid, 23, IntPtr.Zero, out o) != 0) continue;
      IAudioSessionEnumerator se; ((IAudioSessionManager2)o).GetSessionEnumerator(out se); int n; se.GetCount(out n);
      for (int i = 0; i < n; i++) { IAudioSessionControl2 c; se.GetSession(i, out c); uint pid; c.GetProcessId(out pid); if (pid == 0) continue;
        string pn; try { pn = Process.GetProcessById((int)pid).ProcessName.ToLowerInvariant(); } catch { continue; }
        yield return new KeyValuePair<string, IAudioSessionControl2>(pn, c); } }
  }
  // delta: volume change (-1..1), NaN to keep; mute: -1 keep, 2 toggle. Returns "volume|muted", or "" without a session.
  public static string Change(string[] names, float delta, int mute) {
    var vols = new List<ISimpleAudioVolume>();
    foreach (var s in Sessions()) foreach (var name in names) if (name.Length > 0 && s.Key.Contains(name)) { vols.Add((ISimpleAudioVolume)s.Value); break; }
    if (vols.Count == 0) return "";
    float level; vols[0].GetMasterVolume(out level); bool muted; vols[0].GetMute(out muted); Guid g = Guid.Empty;
    if (!float.IsNaN(delta)) { level = Math.Max(0f, Math.Min(1f, level + delta)); foreach (var v in vols) v.SetMasterVolume(level, ref g);
      if (muted && delta > 0) { muted = false; foreach (var v in vols) v.SetMute(false, ref g); } }
    if (mute == 2) { muted = !muted; foreach (var v in vols) v.SetMute(muted, ref g); }
    return Math.Round(level * 100) + "|" + (muted ? 1 : 0);
  }
}}
"@
# Media keys: a separate type, so play/pause still works if the audio helper above cannot compile.
Add-Type -Language CSharp -TypeDefinition @"
using System; using System.Runtime.InteropServices;
namespace HaxKeys { public static class Keys {
  [DllImport("user32.dll")] static extern void keybd_event(byte vk, byte scan, uint flags, UIntPtr extra);
  public static bool Press(byte vk) { keybd_event(vk, 0, 1, UIntPtr.Zero); keybd_event(vk, 0, 3, UIntPtr.Zero); return true; }
}}
"@
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTask=[System.WindowsRuntimeSystemExtensions].GetMethods()|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation${"`"}1'}|select -First 1
function Wait-Op($op,[Type]$t){$task=$asTask.MakeGenericMethod($t).Invoke($null,@($op));[void]$task.Wait(3000);$task.Result}
# The player's own command; when there is no player session or it refuses, the media key.
function Invoke-Media($ses,[scriptblock]$call,[byte]$vk){
  if($ses){try{if([bool](Wait-Op (& $call $ses) ([bool]))){return @{ok=$true}}}catch{}}
  try{if([HaxKeys.Keys]::Press($vk)){return @{ok=$true;key=$true}}}catch{}
  return @{ok=$false;error='no-player'}
}
$mgr=$null
try{$TM=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime];$mgr=Wait-Op ($TM::RequestAsync()) $TM}catch{}
[Console]::Out.WriteLine('{"ready":true}');[Console]::Out.Flush()
while($null -ne ($line=[Console]::In.ReadLine())){
  $r=@{ok=$false}
  try{
    $c=$line|ConvertFrom-Json; $r.id=$c.id
    $ses=$null
    if($mgr){
      if($c.app){foreach($s in @($mgr.GetSessions())){if($s.SourceAppUserModelId -eq $c.app){$ses=$s;break}}}
      if(-not $ses){$ses=$mgr.GetCurrentSession()}
    }
    $names=@($c.processes|?{$_})
    if(-not $names.Count -and $ses){$names=@((([string]$ses.SourceAppUserModelId) -replace '\.exe$','' -split '[.!]')[0].ToLower())}
    $v=$null;$m=$null
    switch([string]$c.cmd){
      'toggle'{ $m=Invoke-Media $ses {param($s) $s.TryTogglePlayPauseAsync()} 0xB3 }
      'next'{ $m=Invoke-Media $ses {param($s) $s.TrySkipNextAsync()} 0xB0 }
      'previous'{ $m=Invoke-Media $ses {param($s) $s.TrySkipPreviousAsync()} 0xB1 }
      'volume'{ $v=[HaxMedia.Audio]::Change($names,[float]$c.delta,-1) }
      'mute'{ $v=[HaxMedia.Audio]::Change($names,[float]::NaN,2) }
      'status'{ $v=[HaxMedia.Audio]::Change($names,[float]::NaN,-1) }
    }
    if($m){$r.ok=$m.ok;if($m.error){$r.error=$m.error};if($m.key){$r.key=$true}}
    if($null -ne $v){ if($v){$p=$v -split '\|';$r.volume=[int]$p[0];$r.muted=($p[1] -eq '1');$r.ok=$true}else{$r.error='no-audio'} }
  }catch{ $r.error='failed' }
  [Console]::Out.WriteLine((ConvertTo-Json $r -Compress));[Console]::Out.Flush()
}
`;

function nodeRequire() {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try { if (typeof scope?.require === "function") return scope.require; } catch { /* cross-origin */ }
  }
  return null;
}

export function isMediaControlSupported() {
  const require = nodeRequire();
  if (!require) return false;
  try { return require("process").platform === "win32"; } catch { return false; }
}

// Audio-session process names for a Windows media app id (AUMID or exe name).
const APP_PROCESSES = [
  [/spotify/i, ["spotify"]],
  [/th-ch\.youtube-music|youtube.?music|ytmusic/i, ["youtube music", "youtube-music"]],
  [/pear/i, ["pear"]],
  [/chrome/i, ["chrome"]],
  [/msedge|microsoftedge/i, ["msedge"]],
  [/firefox/i, ["firefox"]],
  [/brave/i, ["brave"]],
  [/opera/i, ["opera"]],
  [/vivaldi/i, ["vivaldi"]],
  [/zunemusic|media\.?player/i, ["microsoft.media.player", "zunemusic", "music.ui"]],
  [/vlc/i, ["vlc"]],
  [/foobar/i, ["foobar2000"]],
  [/aimp/i, ["aimp"]],
  [/apple.?music|itunes/i, ["applemusic", "itunes"]],
];

export function processesForApp(app) {
  const id = String(app || "");
  if (!id) return [];
  const match = APP_PROCESSES.find(([pattern]) => pattern.test(id));
  if (match) return match[1];
  return [id.replace(/\.exe$/i, "").split(/[.!]/)[0].toLowerCase()].filter(Boolean);
}

let child = null;
let ready = false; // the PowerShell process answered {"ready":true}
let buffer = "";
let nextId = 1;
let idleTimer = null;
const pending = new Map(); // id -> { resolve, timer }
let target = null; // { app } of the track the Music HUD shows
const listeners = new Set();

/** The Music HUD reports which player it shows, so shortcuts control that same player. */
export function setMediaTarget(app) { target = app ? { app } : null; }

/** Receives { action, ok, volume?, muted?, error? } after every command (HUD feedback). */
export function subscribeMediaFeedback(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function settle(id, result) {
  const entry = pending.get(id);
  if (!entry) return;
  pending.delete(id);
  clearTimeout(entry.timer);
  entry.resolve(result);
}

function stop(error = "stopped") {
  const process = child;
  child = null;
  ready = false;
  buffer = "";
  clearTimeout(idleTimer);
  for (const id of [...pending.keys()]) settle(id, { ok: false, error });
  try { process?.stdin?.end(); process?.kill(); } catch { /* already gone */ }
}

// A new file for each version of the script (djb2 of its text).
function scriptHash() {
  let hash = 5381;
  for (let i = 0; i < SCRIPT.length; i++) hash = ((hash << 5) + hash + SCRIPT.charCodeAt(i)) >>> 0;
  return hash.toString(36);
}

// The script as a file in the temp folder, run with -File: antivirus programs often stop
// PowerShell started with -EncodedCommand. Without a writable temp folder, -EncodedCommand.
function scriptArgs(require) {
  try {
    const fs = require("fs");
    const path = require("path");
    const file = path.join(require("os").tmpdir(), `haxballcito-media-${scriptHash()}.ps1`);
    // UTF-8 with BOM: Windows PowerShell 5 reads a file without BOM as the ANSI code page.
    if (!fs.existsSync(file)) fs.writeFileSync(file, `\ufeff${SCRIPT}`, "utf8");
    return ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", file];
  } catch {
    const encoded = require("buffer").Buffer.from(SCRIPT, "utf16le").toString("base64");
    return ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded];
  }
}

function start() {
  const require = nodeRequire();
  if (!require) return false;
  try {
    child = require("child_process").spawn("powershell.exe", scriptArgs(require), { windowsHide: true, stdio: ["pipe", "pipe", "pipe"] });
  } catch {
    child = null;
    return false;
  }
  const process = child;
  ready = false;
  process.stderr.setEncoding("utf8");
  process.stderr.on("data", (text) => console.warn("[hud media]", String(text).trim().slice(0, 300)));
  process.stdout.setEncoding("utf8");
  process.stdout.on("data", (chunk) => {
    buffer += chunk;
    let newline;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (!line) continue;
      try {
        const result = JSON.parse(line);
        if (result.ready) {
          ready = true;
          // The commands sent while it started get their normal time from now.
          for (const [id, entry] of pending) {
            clearTimeout(entry.timer);
            entry.timer = setTimeout(() => settle(id, { ok: false, error: "timeout" }), COMMAND_TIMEOUT_MS);
          }
        } else if (result.id) settle(result.id, result);
      } catch { /* noisy line */ }
    }
  });
  // Ended before it was ready: something (often an antivirus) stopped PowerShell.
  const onExit = () => { if (child === process) stop(ready ? "stopped" : "blocked"); };
  process.on("exit", onExit);
  process.on("error", onExit);
  process.stdin.on("error", onExit);
  return true;
}

/**
 * Sends a command: "toggle" | "next" | "previous" | "volumeUp" | "volumeDown" | "mute" | "status".
 * app defaults to the player the Music HUD shows. Resolves { ok, volume?, muted?, error? }.
 */
export function sendMediaCommand(action, app = target?.app) {
  if (!child && !start()) return Promise.resolve({ ok: false, error: "unsupported" });
  clearTimeout(idleTimer);
  idleTimer = setTimeout(stop, IDLE_EXIT_MS);
  const id = nextId++;
  const cmd = action === "volumeUp" || action === "volumeDown" ? "volume" : action;
  const delta = action === "volumeUp" ? VOLUME_STEP : action === "volumeDown" ? -VOLUME_STEP : undefined;
  const result = new Promise((resolve) => {
    pending.set(id, { resolve, timer: setTimeout(() => settle(id, { ok: false, error: "timeout" }), ready ? COMMAND_TIMEOUT_MS : STARTUP_TIMEOUT_MS) });
  });
  try {
    child.stdin.write(`${JSON.stringify({ id, cmd, delta, app: app || "", processes: processesForApp(app) })}\n`);
  } catch {
    settle(id, { ok: false, error: "failed" });
  }
  return result.then((value) => {
    if (action !== "status") for (const listener of listeners) listener({ action, ...value });
    return value;
  });
}

if (typeof window !== "undefined") window.addEventListener("beforeunload", stop);

// The search box lives in the Music HUD; the shortcut only asks it to open.
const searchListeners = new Set();
export function subscribeSearchRequests(listener) {
  searchListeners.add(listener);
  return () => searchListeners.delete(listener);
}
export function requestMusicSearch() {
  searchListeners.forEach((listener) => listener());
  return searchListeners.size > 0;
}

// Each button group can be turned off on its own. Only the player buttons are on by default; hidden
// groups still work through their shortcuts.
export function musicButtonGroups(options = {}) {
  return { player: options.showPlayerButtons ?? options.showControls !== false, volume: options.showVolumeButtons ?? false, search: options.showSearchButton ?? false };
}

// ---- Keyboard shortcuts ----

export const MEDIA_ACTIONS = [
  ["toggle", "Play / pause"],
  ["previous", "Previous track"],
  ["next", "Next track"],
  ["volumeUp", "Music volume up"],
  ["volumeDown", "Music volume down"],
  ["mute", "Mute music"],
  ["search", "Search song"],
];

// Alt combos: the game binds no Alt keys, so they never clash with movement or kick, and arrows sit
// in the same place on every keyboard layout. (Alt+Space is avoided: Windows opens the window menu.)
export const DEFAULT_MEDIA_SHORTCUTS = {
  toggle: ["Alt+KeyP"],
  previous: ["Alt+ArrowLeft"],
  next: ["Alt+ArrowRight"],
  volumeUp: ["Alt+ArrowUp"],
  volumeDown: ["Alt+ArrowDown"],
  mute: ["Alt+KeyM"],
  search: ["Alt+KeyF"],
};

const MODIFIER_CODES = new Set(["ControlLeft", "ControlRight", "AltLeft", "AltRight", "ShiftLeft", "ShiftRight", "MetaLeft", "MetaRight"]);

/** "Ctrl+Alt+KeyP" for a keydown, or null while only modifiers are held. */
export function shortcutFromEvent(event) {
  if (MODIFIER_CODES.has(event.code)) return null;
  const parts = [];
  if (event.ctrlKey) parts.push("Ctrl");
  if (event.altKey) parts.push("Alt");
  if (event.shiftKey) parts.push("Shift");
  if (event.metaKey) parts.push("Meta");
  parts.push(event.code);
  return parts.join("+");
}

const KEY_LABELS = { Space: "Space", ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", NumpadAdd: "Num +", NumpadSubtract: "Num -", Escape: "Esc" };

// Labels follow the user's keyboard layout (event.code names US key positions).
let layoutMap = null;
try { navigator.keyboard?.getLayoutMap?.().then((map) => { layoutMap = map; }).catch(() => {}); } catch { /* unsupported */ }

function keyLabel(code) {
  if (KEY_LABELS[code]) return KEY_LABELS[code];
  const local = layoutMap?.get(code);
  if (local && local.trim()) return local.length === 1 ? local.toUpperCase() : local;
  return code.replace(/^Key/, "").replace(/^Digit/, "").replace(/^Numpad/, "Num ");
}

export function formatShortcut(shortcut) {
  return String(shortcut || "").split("+").map(keyLabel).join(" + ");
}

// Short-video widget actions (TikTok / Reels / Shorts) share the shortcut list and editor with the music ones.
export const SHORTS_ACTIONS = [
  ["shortsShow", "Show / hide short videos"],
  ["shortsNext", "Next video"],
  ["shortsPrevious", "Previous video"],
  ["shortsPause", "Pause video"],
  ["shortsMute", "Mute video"],
  ["shortsVolumeUp", "Video volume up"],
  ["shortsVolumeDown", "Video volume down"],
  ["shortsClean", "Clean screen / full site"],
];
export const SHORTCUT_ACTIONS = [...MEDIA_ACTIONS, ...SHORTS_ACTIONS];
DEFAULT_MEDIA_SHORTCUTS.shortsShow = ["Alt+KeyT"];
DEFAULT_MEDIA_SHORTCUTS.shortsNext = ["Alt+KeyJ"];
DEFAULT_MEDIA_SHORTCUTS.shortsPrevious = ["Alt+KeyK"];
DEFAULT_MEDIA_SHORTCUTS.shortsPause = ["Alt+KeyL"];
DEFAULT_MEDIA_SHORTCUTS.shortsMute = ["Alt+KeyU"];
DEFAULT_MEDIA_SHORTCUTS.shortsClean = ["Alt+KeyI"];
// Comma and period sit in the same place on Spanish and English keyboards (the arrows belong to music).
DEFAULT_MEDIA_SHORTCUTS.shortsVolumeUp = ["Alt+Period"];
DEFAULT_MEDIA_SHORTCUTS.shortsVolumeDown = ["Alt+Comma"];

export function mediaShortcuts(stored) {
  return Object.fromEntries(SHORTCUT_ACTIONS.map(([action]) => [action, Array.isArray(stored?.[action]) ? stored[action] : DEFAULT_MEDIA_SHORTCUTS[action]]));
}
