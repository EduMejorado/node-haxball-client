// Clips: always keeps the last N seconds of the room and saves them on demand, as a replay (.hbr2),
// a video (.webm, what was on screen with the game's sounds), a GIF, or several of them.
//
// Upstream's clips plugin (node-haxball-client 2.0), the 1.3 fork's instant video replay and
// GifClip 2.3 by PAPURRI y Claudio (GIFs with Haxball's scoreboard, folder picker, top bar buttons).
//
// How it works: the built-in replay recorder runs all the time, split into segments of N seconds.
// Each segment is a full replay (a room state at its start + the events after it), so there is
// always one complete segment and one in progress: together at least N seconds of history.
// A clip merges the kept segments and trims the result to its last N seconds with Replay.trim.
//
// node-haxball has a single recorder per room, so while this plugin is active it also serves the
// room's startRecording/stopRecording/isRecording (the Rec button) from the same segments.
import { isVideoSupported, startVideoBuffer } from "./videoBuffer.js";
import { createGifRecorder, isGifSupported } from "./gifRecorder.js";
import { clipsFolder, linkSavedFile, nodeModules, openPath, pickFolder, writePick } from "./clipFiles.js";
import { withCompat } from "../_shared/compat.js";

// Set by the client part while it records video: save(seconds, prefix) -> Promise<string | null>.
let video = null;
// Set by the client part while "saveGif" is on: { save() -> Promise<Uint8Array | null>, chat(text) }.
let gif = null;
// Set by the client part: opens the folder picker ("chooseFolder").
let chooseFolder = null;

function Clips(API){
  const { AllowFlags, Plugin, VariableType, Replay } = API;

  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "clips", true, {
    version: "0.3",
    author: "node-haxball-client, EduMejorado, PAPURRI y Claudio (GIF)",
    description: `Keeps the last seconds of the game and saves them as a replay (.hbr2), a video (.webm), a GIF, or several.
Press a hotkey (F8 by default) or use "saveClip" to save one. Clips are saved in the clips folder (Documents/Haxballcito Clips by default).
The Rec button keeps working while this plugin is active.`,
    allowFlags: AllowFlags.CreateRoom | AllowFlags.JoinRoom
  });

  this.defineVariable({
    name: "clipSeconds",
    description: "Length of each clip, in seconds.",
    type: VariableType.Integer,
    value: 15,
    range: { min: 5, max: 120, step: 5 }
  });
  this.defineVariable({
    name: "hotkey",
    description: "Keys that save a clip. Leave it empty to disable.",
    type: VariableType.Keys,
    value: ["F8"]
  });
  this.defineVariable({
    name: "saveReplay",
    description: "Save clips as replays (.hbr2), which open in Replays and can be watched from any angle.",
    type: VariableType.Boolean,
    value: true
  });
  this.defineVariable({
    name: "saveVideo",
    description: "Save clips as videos (.webm) of what was on screen, with the game's sounds. Keeps recording in memory while you play.",
    type: VariableType.Boolean,
    value: false
  });
  this.defineVariable({
    name: "saveGif",
    description: "Save clips as GIFs too, with Haxball's scoreboard. Keeps the last seconds in memory while you play.",
    type: VariableType.Boolean,
    value: false
  });
  this.defineVariable({
    name: "gifSeconds",
    description: "Length of the GIF, in seconds (GIFs grow fast: keep it short).",
    type: VariableType.Integer,
    value: 8,
    range: { min: 2, max: 30, step: 1 }
  });
  this.defineVariable({
    name: "gifFps",
    description: "Frames per second of the GIF. 25 and 20 move the smoothest; a GIF cannot go over 50.",
    type: VariableType.Integer,
    value: 25,
    range: { min: 5, max: 50, step: 1 }
  });
  this.defineVariable({
    name: "gifQuality",
    description: "Quality of the GIF, 1 (light) to 5 (best). More quality takes longer and makes bigger files.",
    type: VariableType.Integer,
    value: 4,
    range: { min: 1, max: 5, step: 1 }
  });
  this.defineVariable({
    name: "gifWidth",
    description: "Width of the GIF in pixels (the height follows).",
    type: VariableType.Integer,
    value: 640,
    range: { min: 320, max: 1280, step: 20 }
  });
  this.defineVariable({
    name: "gifZoom",
    description: "Zoom of the GIF, as the game's keys 1 to 7.",
    type: VariableType.Integer,
    value: 2,
    range: { min: 1, max: 7, step: 1 }
  });
  this.defineVariable({
    name: "gifBallCamera",
    description: "The GIF's camera follows the ball (else it stays on the center).",
    type: VariableType.Boolean,
    value: false
  });
  this.defineVariable({
    name: "gifScore",
    description: "Draw Haxball's scoreboard on the GIF.",
    type: VariableType.Boolean,
    value: true
  });
  this.defineVariable({
    name: "gifScoreScale",
    description: "Size of the scoreboard on the GIF.",
    type: VariableType.Number,
    value: 1,
    range: { min: 0.5, max: 2, step: 0.1 }
  });
  this.defineVariable({
    name: "gifChat",
    description: "Draw the chat on the GIF.",
    type: VariableType.Boolean,
    value: false
  });
  this.defineVariable({
    name: "gifMaxMemory",
    description: "Most memory (MB) for the GIF's frames. When it is not enough, the GIF keeps its length with fewer frames.",
    type: VariableType.Integer,
    value: 384,
    range: { min: 64, max: 2048, step: 32 }
  });
  this.defineVariable({
    name: "clipButton",
    description: "Show a \"Clip\" button in the game's top bar.",
    type: VariableType.Boolean,
    value: true
  });
  this.defineVariable({
    name: "clipButtonPinned",
    description: "Keep the \"Clip\" button always visible; off: it is inside the » button.",
    type: VariableType.Boolean,
    value: false
  });
  this.defineVariable({
    name: "folderButton",
    description: "Show a \"Clips folder\" button in the game's top bar.",
    type: VariableType.Boolean,
    value: true
  });
  this.defineVariable({
    name: "folderButtonPinned",
    description: "Keep the \"Clips folder\" button always visible; off: it is inside the » button.",
    type: VariableType.Boolean,
    value: false
  });
  this.defineVariable({
    name: "collapseAfterUse",
    description: "Close the » buttons after using one of them.",
    type: VariableType.Boolean,
    value: true
  });
  this.defineVariable({
    name: "autoClipGoals",
    description: "Save a clip automatically after every goal.",
    type: VariableType.Boolean,
    value: false
  });
  this.defineVariable({
    name: "goalDelaySeconds",
    description: "How long after a goal the automatic clip is saved, to include the celebration.",
    type: VariableType.Integer,
    value: 2,
    range: { min: 0, max: 10, step: 1 }
  });
  this.defineVariable({
    name: "folder",
    description: "Folder for clips. Empty: Documents/Haxballcito Clips. \"Choose folder\" picks it.",
    type: VariableType.String,
    value: "",
    range: { max: 300 }
  });
  this.defineVariable({
    name: "saveClip",
    description: "Save the last seconds now.",
    type: VariableType.Void,
    value: () => that.saveClip()
  });
  this.defineVariable({
    name: "chooseFolder",
    description: "Choose the folder for clips.",
    type: VariableType.Void,
    value: () => chooseFolder?.()
  });
  this.defineVariable({
    name: "openFolder",
    description: "Open the clips folder.",
    type: VariableType.Void,
    value: () => openFolder()
  });

  var that = this;
  const FPS = 60;
  const RECORDING_METHODS = ["startRecording", "stopRecording", "isRecording"];

  var recorder = null;   // the room's own recorder functions, while we own them
  var segments = [];     // completed segments: { bytes, startFrame, endFrame }
  var current = null;    // segment being recorded: { startFrame }
  var manualFrom = null; // frame where the Rec button started a recording
  var pendingGoalFrame = null;
  var keyListener = null;

  const now = () => that.room.currentFrameNo;
  const clipFrames = () => Math.max(1, that.clipSeconds | 0) * FPS;

  // ---- Segment buffer ----

  function startBuffer(){
    if (recorder) return;
    var room = that.room;
    recorder = {
      start: room.startRecording,
      stop: room.stopRecording,
      isRecording: room.isRecording,
      // own property descriptors to restore later (undefined: it came from the prototype)
      saved: Object.fromEntries(RECORDING_METHODS.map((k) => [k, Object.getOwnPropertyDescriptor(room, k)])),
    };
    segments = [];
    manualFrom = null;
    // Someone (the Rec button) was already recording: keep it as the start of a manual recording.
    if (recorder.isRecording.call(room)){
      var bytes = recorder.stop.call(room);
      if (bytes){
        var frames = Replay.readAll(bytes).totalFrames;
        segments.push({ bytes, startFrame: now() - frames, endFrame: now() });
        manualFrom = now() - frames;
      }
    }
    recorder.start.call(room);
    current = { startFrame: now() };
    // defineProperty also works if the prototype's methods are not writable.
    const define = (k, value) => Object.defineProperty(room, k, { value, configurable: true, writable: true });
    define("startRecording", () => {
      if (manualFrom != null) return false;
      manualFrom = now();
      return true;
    });
    define("stopRecording", () => {
      if (manualFrom == null) return null;
      var bytes = buildReplay(manualFrom);
      manualFrom = null;
      prune();
      return bytes;
    });
    define("isRecording", () => manualFrom != null);
  }

  function stopBuffer(){
    if (!recorder) return;
    var room = that.room;
    // A manual recording in progress would be lost: save what there is.
    if (manualFrom != null){
      try {
        save(buildReplay(manualFrom), "Recording");
      } catch (e) {
        console.error("clips: could not save the recording in progress", e);
      }
    }
    RECORDING_METHODS.forEach((k) => {
      if (recorder.saved[k]) Object.defineProperty(room, k, recorder.saved[k]);
      else delete room[k];
    });
    try {
      recorder.stop.call(room);
    } catch (e) {
      // ignore
    }
    recorder = null;
    segments = [];
    current = null;
    manualFrom = null;
    pendingGoalFrame = null;
  }

  // Closes the segment in progress and starts the next one in the same tick.
  function rotate(){
    var room = that.room;
    var bytes = recorder.stop.call(room);
    recorder.start.call(room);
    var frame = now();
    if (bytes) segments.push({ bytes, startFrame: current.startFrame, endFrame: frame });
    current = { startFrame: frame };
    prune();
  }

  // Keeps only what a clip (or the manual recording) can still need.
  function prune(){
    var keepFrom = now() - clipFrames();
    if (manualFrom != null) keepFrom = Math.min(keepFrom, manualFrom);
    segments = segments.filter((s) => s.endFrame > keepFrom);
  }

  // Appends consecutive replays: each one starts exactly where the previous one ended.
  function mergeReplays(list){
    var merged = Replay.readAll(list[0]);
    for (var i = 1; i < list.length; i++){
      var next = Replay.readAll(list[i]);
      var offset = merged.totalFrames;
      next.events.forEach((e) => {
        e.frameNo += offset;
        merged.events.push(e);
      });
      next.goalMarkers.forEach((g) => merged.goalMarkers.push({ teamId: g.teamId, frameNo: g.frameNo + offset }));
      merged.totalFrames += next.totalFrames;
    }
    return merged;
  }

  // Replay of everything from `fromFrame` until now.
  function buildReplay(fromFrame){
    rotate();
    var list = segments.filter((s) => s.endFrame > fromFrame);
    if (!list.length) return null;
    var merged = mergeReplays(list.map((s) => s.bytes));
    var wanted = now() - fromFrame;
    // Measured from the end, which is now. Keep at least one frame.
    var begin = wanted > 0 ? Math.min(Math.max(0, merged.totalFrames - wanted), merged.totalFrames - 1) : 0;
    if (begin > 0) Replay.trim(merged, { beginFrameNo: begin });
    return Replay.writeAll(merged);
  }

  // Exposed for other addons and tests: the last `seconds` (default clipSeconds) as .hbr2 bytes.
  this.buildClip = function(seconds){
    if (!recorder) return null;
    var frames = seconds ? Math.round(seconds * FPS) : clipFrames();
    return buildReplay(now() - frames);
  };

  this.saveClip = function(prefix = "Clip"){
    var wantVideo = that.saveVideo && video;
    var wantGif = that.saveGif && gif;
    if (that.saveReplay !== false || !(wantVideo || wantGif)){
      try {
        var bytes = that.buildClip();
        if (!bytes) notify("Nothing to clip yet.");
        else save(bytes, prefix);
      } catch (e) {
        console.error("clips: could not save clip", e);
        notify("Could not save the clip: " + (e?.message ?? e));
      }
    }
    if (that.saveVideo && !video) notify("The video is not being recorded (this screen or computer cannot record it).");
    if (wantVideo){
      var name = fileName(prefix, "webm");
      video.save(Math.max(1, that.clipSeconds | 0), (data) => writeFile(name, data, prefix + " video"))
        .catch((e) => notify("Could not save the video: " + (e?.message ?? e)));
    }
    if (that.saveGif && !gif) notify("The GIF is not being recorded (this screen or computer cannot record it).");
    if (wantGif){
      var gifName = fileName(prefix, "gif");
      gif.save()
        .then((data) => (data ? writeFile(gifName, data, prefix + " GIF") : notify("GIF: nothing recorded yet (a game has to be running).")))
        .catch((e) => notify("Could not save the GIF: " + (e?.message ?? e)));
    }
  };

  // ---- Saving ----

  const two = (n) => String(n).padStart(2, "0");
  function fileName(prefix, extension = "hbr2"){
    var d = new Date();
    return `${prefix}-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}h${two(d.getMinutes())}m${two(d.getSeconds())}s.${extension}`;
  }

  const folder = () => clipsFolder(that.folder);

  function save(bytes, prefix){
    writeFile(fileName(prefix), bytes, prefix);
  }

  // bytes: a Uint8Array (replays) or an ArrayBuffer (videos).
  function writeFile(name, bytes, label){
    var m = nodeModules();
    if (m){
      var dir = folder();
      var full = m.path.join(dir, name);
      m.fs.mkdirSync(dir, { recursive: true });
      m.fs.writeFileSync(full, Buffer.from(bytes.buffer ?? bytes, bytes.byteOffset ?? 0, bytes.byteLength));
      notify(`${label} saved: ${name}`);
      linkSavedFile(name, full); // a click on the name opens it
      return;
    }
    if (typeof document !== "undefined"){ // no file system: download it
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([bytes], { type: "application/octet-stream" }));
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      notify(`${label} downloaded: ${name}`);
    }
  }

  function openFolder(){
    var m = nodeModules();
    var dir = folder();
    if (!m || !dir) return;
    m.fs.mkdirSync(dir, { recursive: true });
    openPath(dir);
  }

  // The client shows these in the chat; elsewhere they go to the console.
  function notify(text){
    if (typeof window !== "undefined" && typeof CustomEvent !== "undefined"){
      window.dispatchEvent(new CustomEvent("hbclient:notice", { detail: { text } }));
    } else {
      console.log("[clips]", text);
    }
  }

  // ---- Lifecycle ----

  // KeyboardEvent.code values; older versions of this plugin saved a single code as a string.
  function hotkeys(){
    var keys = that.hotkey;
    if (typeof keys === "string") return keys ? [keys] : [];
    return Array.isArray(keys) ? keys : [];
  }

  this.initialize = function(){
    if (that.active) startBuffer();
    if (typeof window !== "undefined"){
      keyListener = (e) => {
        if (!that.active || e.repeat || !hotkeys().includes(e.code)) return;
        var el = document.activeElement;
        if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
        e.preventDefault();
        that.saveClip();
      };
      window.addEventListener("keydown", keyListener);
    }
  };

  this.finalize = function(){
    if (keyListener) window.removeEventListener("keydown", keyListener);
    keyListener = null;
    stopBuffer();
  };

  this.onPluginActiveChange = function(plugin){
    if (plugin !== that) return;
    if (that.active) startBuffer();
    else stopBuffer();
  };

  this.onGameTick = function(){
    if (!recorder) return;
    if (now() - current.startFrame >= clipFrames()) rotate();
    if (pendingGoalFrame != null && now() >= pendingGoalFrame){
      pendingGoalFrame = null;
      that.saveClip("Goal");
    }
  };

  // The chat drawn on GIFs.
  const nameOf = (id) => {
    try {
      return that.room.getPlayer(id)?.name ?? "?";
    } catch (e) {
      return "?";
    }
  };
  this.onPlayerChat = function(id, message){
    gif?.chat(nameOf(id) + ": " + message);
  };
  this.onAnnouncement = function(message){
    gif?.chat(String(message));
  };

  this.onTeamGoal = function(){
    if (recorder && that.autoClipGoals) pendingGoalFrame = now() + Math.max(0, that.goalDelaySeconds | 0) * FPS;
  };
};

// The client part records the video while you are in a room and "saveVideo" is on, the GIF while
// "saveGif" is on, and adds the top bar buttons, /clip, /clipfolder and the folder picker.
Clips.client = function(app){
  app = withCompat(app, "clips"); // the official client (API 2)
  var buffer = null;
  const seconds = () => Math.max(1, app.variables.clipSeconds | 0);

  const start = () => {
    if (buffer || !app.variables.saveVideo || !app.gameCanvas || !isVideoSupported()) return;
    try {
      buffer = startVideoBuffer(app.gameCanvas, app.gameAudio, seconds);
    } catch (e) {
      console.warn("clips: video recording unavailable", e);
      return;
    }
    video = {
      async save(wanted, write){
        var clip = await buffer?.save(wanted);
        if (!clip) throw new Error("the video buffer is not ready yet");
        write(await clip.blob.arrayBuffer());
      },
    };
  };
  const stop = () => {
    buffer?.stop();
    buffer = null;
    video = null;
  };
  // Follows "saveVideo" being switched on or off in Settings while in a room.
  const sync = () => (app.room && app.variables.saveVideo ? start() : stop());

  app.on("roomJoined", () => setTimeout(sync, 0));
  app.on("roomLeft", stop);
  var timer = setInterval(sync, 2000);
  sync();

  // ---- GIF ----
  var gifRecorder = isGifSupported() ? createGifRecorder(app) : null;
  gif = gifRecorder;

  // ---- Folder ----
  const clipsRoomPlugin = () => app.room?.pluginsMap?.clips ?? app.room?.plugins?.find?.((p) => p.name === "clips") ?? null;
  var picking = false;
  chooseFolder = async () => {
    if (picking) return app.notice("Clips: the folder picker is already open.");
    picking = true;
    app.notice("Clips: choose the folder in the window that opened...");
    try {
      var current = clipsFolder(app.variables.folder);
      var picked = await pickFolder(current);
      if (!picked) return app.notice("Clips: the folder did not change.");
      // Saved in the plugin's settings where the client allows it (Haxballcito), else in localStorage.
      if (app.plugins?.setVariable) {
        writePick(null);
        app.plugins.setVariable("clips", "folder", picked);
      } else {
        writePick({ path: picked, base: String(app.variables.folder || "").trim() });
        var roomPlugin = clipsRoomPlugin();
        if (roomPlugin) roomPlugin.folder = picked;
      }
      app.notice("Clips: folder → " + picked);
    } catch (e) {
      app.notice("Clips: " + (e?.message ?? e));
    } finally {
      picking = false;
    }
  };
  const saveNow = () => {
    var roomPlugin = clipsRoomPlugin();
    if (!roomPlugin?.saveClip) return app.notice("Clips: turn the plugin on and join a room first.");
    roomPlugin.saveClip();
  };

  // ---- Top bar: pinned buttons, then » with the others (from GifClip) ----
  // [Menu] [pinned] [»] [folded, while open] [settings]. app.addButton cannot change a button's
  // label, so they are all added again in order when something changes (» or a setting).
  const GAME_BUTTONS = {
    clip: { label: "Clip", title: "Save the last seconds [/clip]", run: saveNow },
    folder: { label: "Clips folder", title: "Choose the folder for clips [/clipfolder]", run: () => chooseFolder() },
  };
  var barRemovers = [];
  var barSig = "";
  var expanded = false;
  const clearBar = () => {
    barRemovers.forEach((off) => {
      try { off(); } catch (e) { /* already gone */ }
    });
    barRemovers = [];
  };
  const syncButtons = () => {
    var v = app.variables;
    var pinned = [];
    var folded = [];
    if (v.clipButton !== false) (v.clipButtonPinned ? pinned : folded).push("clip");
    if (v.folderButton !== false) (v.folderButtonPinned ? pinned : folded).push("folder");
    if (!folded.length) expanded = false;
    var sig = pinned.join(",") + "|" + folded.join(",") + "|" + expanded;
    if (sig === barSig) return;
    barSig = sig;
    clearBar();
    const add = (id, inFold) => {
      var b = GAME_BUTTONS[id];
      barRemovers.push(app.addButton({
        place: "game",
        label: b.label,
        title: b.title,
        onClick: () => {
          b.run();
          if (inFold && app.variables.collapseAfterUse !== false){
            expanded = false;
            syncButtons();
          }
        },
      }));
    };
    pinned.forEach((id) => add(id, false));
    if (folded.length){
      barRemovers.push(app.addButton({
        place: "game",
        label: expanded ? "«" : "»",
        title: expanded ? "Hide buttons" : "More buttons",
        onClick: () => {
          expanded = !expanded;
          syncButtons();
        },
      }));
      if (expanded) folded.forEach((id) => add(id, true));
    }
  };
  syncButtons();
  var buttonsTimer = setInterval(syncButtons, 1000); // follows the settings

  app.addButton({ place: "roomList", label: "Clips folder", title: "Choose the folder for clips", onClick: () => chooseFolder() });
  // Another plugin may own these names (GifClip has /clip): the rest of Clips works without them.
  const addCommand = (...args) => {
    try {
      app.addChatCommand(...args);
    } catch (e) {
      console.warn("clips:", e?.message ?? e);
    }
  };
  addCommand("clip", saveNow, { description: "Save the last seconds as a clip." });
  addCommand("clipfolder", (args) => {
    var a = String((Array.isArray(args) ? args[0] : args) || "").toLowerCase();
    if (a === "show") return app.notice("Clips: folder → " + (nodeModules() ? clipsFolder(app.variables.folder) : "(no folders here)"));
    if (a === "open") {
      var dir = clipsFolder(app.variables.folder);
      if (dir) {
        nodeModules()?.fs.mkdirSync(dir, { recursive: true });
        openPath(dir);
      }
      return;
    }
    if (a === "reset") {
      writePick(null);
      if (app.plugins?.setVariable) app.plugins.setVariable("clips", "folder", "");
      return app.notice("Clips: back to the default folder → " + clipsFolder(""));
    }
    chooseFolder();
  }, { description: "Choose the clips folder (\"show\": the current one, \"open\": open it, \"reset\": the default one)." });

  return () => {
    clearInterval(timer);
    clearInterval(buttonsTimer);
    clearBar();
    stop();
    gifRecorder?.dispose();
    if (gif === gifRecorder) gif = null;
    chooseFolder = null;
    app.disposeCompat?.();
  };
};

export default Clips;
