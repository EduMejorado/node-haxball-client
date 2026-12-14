// "Local" provider for the Music HUD: reads what is playing on this PC, with no account or API key.
//
// Windows exposes the current media session (the same one shown in the volume flyout) through
// GlobalSystemMediaTransportControlsSessionManager. It works with the free Spotify app, browsers
// (YouTube, SoundCloud...) and most players. If it is unavailable, the Spotify window title
// ("Artist - Title") is used instead. One idle-priority PowerShell process is shared by every
// subscriber and prints one JSON line per poll listing every session; artwork is only sent when
// a session changes track.

const POLL_SECONDS = 2;

const SCRIPT = String.raw`
$ErrorActionPreference='SilentlyContinue'
try{(Get-Process -Id $PID).PriorityClass='Idle'}catch{}
[Console]::OutputEncoding=[Text.Encoding]::UTF8
$mgr=$null
try{
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTask=[System.WindowsRuntimeSystemExtensions].GetMethods()|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation${"`"}1'}|select -First 1
function Wait-Op($op,[Type]$t){$task=$asTask.MakeGenericMethod($t).Invoke($null,@($op));[void]$task.Wait(3000);$task.Result}
$TM=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime]
$TP=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties,Windows.Media.Control,ContentType=WindowsRuntime]
$TS=[Windows.Storage.Streams.IRandomAccessStreamWithContentType,Windows.Storage.Streams,ContentType=WindowsRuntime]
$asRead=[System.IO.WindowsRuntimeStreamExtensions].GetMethod("AsStreamForRead",[Type[]]@([Windows.Storage.Streams.IInputStream,Windows.Storage.Streams,ContentType=WindowsRuntime]))
$mgr=Wait-Op ($TM::RequestAsync()) $TM
}catch{}
$lastKeys=@{}
while($true){
$list=New-Object System.Collections.ArrayList
if($mgr){try{
foreach($ses in @($mgr.GetSessions())){try{
$p=Wait-Op ($ses.TryGetMediaPropertiesAsync()) $TP
if(-not $p -or -not ($p.Title -or $p.Artist)){continue}
$app=[string]$ses.SourceAppUserModelId
$o=@{source='smtc';app=$app;artist=[string]$p.Artist;title=[string]$p.Title;album=[string]$p.AlbumTitle;playing=($ses.GetPlaybackInfo().PlaybackStatus -eq 4)}
$key="$($p.Artist)|$($p.Title)"
if($lastKeys[$app] -ne $key){$lastKeys[$app]=$key;$art=''
try{if($p.Thumbnail){$st=Wait-Op ($p.Thumbnail.OpenReadAsync()) $TS
if($st){$ns=$asRead.Invoke($null,@($st));$ms=New-Object IO.MemoryStream;$ns.CopyTo($ms);if($ms.Length -gt 0 -and $ms.Length -lt 1500000){$art="data:image/jpeg;base64,"+[Convert]::ToBase64String($ms.ToArray())};$ns.Dispose()}}}catch{}
$o.artwork=$art}
[void]$list.Add($o)
}catch{}}}catch{}}
if(-not ($list|?{$_.app -match 'spotify'})){
$w=Get-Process Spotify|?{$_.MainWindowTitle -match ' - '}|select -First 1
if($w){$parts=$w.MainWindowTitle -split ' - ',2;[void]$list.Add(@{source='window';app='Spotify.exe';artist=$parts[0];title=$parts[1];album='';playing=$true})}
}
try{[Console]::Out.WriteLine((ConvertTo-Json -InputObject @{sessions=@($list)} -Compress -Depth 4));[Console]::Out.Flush()}catch{exit}
Start-Sleep -Seconds ${POLL_SECONDS}
}
`;

function nodeRequire() {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try { if (typeof scope?.require === "function") return scope.require; } catch { /* cross-origin */ }
  }
  return null;
}

export function isLocalMediaSupported() {
  const require = nodeRequire();
  if (!require) return false;
  try { return require("process").platform === "win32"; } catch { return false; }
}

const listeners = new Set();
let child = null;
let latest = undefined; // undefined = no reading yet
const artworkByApp = new Map(); // app -> { key, url }; the reader only sends artwork on track change

function trackFromSession(session) {
  if (!session || (!session.title && !session.artist)) return null;
  const app = String(session.app || "");
  const key = `${session.artist}|${session.title}`;
  if (typeof session.artwork === "string") artworkByApp.set(app, { key, url: session.artwork });
  const art = artworkByApp.get(app);
  return {
    app,
    artist: session.artist || "Unknown artist",
    title: session.title || "Unknown track",
    album: session.album || "",
    artwork: art?.key === key ? art.url : "",
    url: "",
    nowPlaying: Boolean(session.playing),
    paused: !session.playing,
    playedAt: null,
  };
}

const BROWSER_APP = /chrome|msedge|firefox|opera|brave|vivaldi|arc/i;
const YOUTUBE_MUSIC_APP = /youtube|ytmusic|pear|music\.youtube/i;

/**
 * Picks the track to show from every media session Windows reports.
 * filter "youtube" keeps YouTube Music desktop apps (th-ch / Pear) and browser sessions, where
 * music.youtube.com plays; dedicated YouTube Music apps win over browsers.
 */
export function pickLocalTrack(tracks, filter = "any") {
  let candidates = tracks;
  if (filter === "youtube") {
    const dedicated = tracks.filter((track) => YOUTUBE_MUSIC_APP.test(track.app));
    candidates = dedicated.length ? dedicated : tracks.filter((track) => BROWSER_APP.test(track.app));
  }
  return candidates.find((track) => track.nowPlaying) || candidates[0] || null;
}

function emit(value) {
  latest = value;
  for (const listener of listeners) listener(value);
}

function start() {
  const require = nodeRequire();
  if (!require) { emit({ error: "Local music needs the desktop app" }); return; }
  let buffer = "";
  try {
    const encoded = require("buffer").Buffer.from(SCRIPT, "utf16le").toString("base64");
    child = require("child_process").spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded], { windowsHide: true, stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    child = null;
    emit({ error: "Could not read local music" });
    return;
  }
  const process = child;
  process.stdout.setEncoding("utf8");
  process.stdout.on("data", (chunk) => {
    buffer += chunk;
    let newline;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (!line) continue;
      try { emit({ tracks: (JSON.parse(line).sessions || []).map(trackFromSession).filter(Boolean) }); } catch { /* partial or noisy line */ }
    }
  });
  const onExit = () => {
    if (child !== process) return;
    child = null;
    if (listeners.size) emit({ error: "Local music reader stopped" });
  };
  process.on("exit", onExit);
  process.on("error", onExit);
}

function stop() {
  const process = child;
  child = null;
  latest = undefined;
  artworkByApp.clear();
  try { process?.kill(); } catch { /* already gone */ }
}

/** Subscribes to local playback; listener receives { tracks } or { error }. Returns unsubscribe. */
export function subscribeLocalMedia(listener) {
  listeners.add(listener);
  if (!child) start();
  else if (latest !== undefined) listener(latest);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) stop();
  };
}

// Do not leave the PowerShell process behind on reload.
if (typeof window !== "undefined") window.addEventListener("beforeunload", stop);
