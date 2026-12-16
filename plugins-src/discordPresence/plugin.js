// Discord Rich Presence: shows in Discord what you are doing in the client (menu, room list,
// joining, playing or spectating, with the room name and player count if you want).
//
// Every game tab runs its own copy of this plugin; they share one connection to Discord (kept on
// Node's global object), which shows the tab that is on screen.
//
// It talks to Discord's local IPC itself (./ipc.js) and needs only Node's net. Clients with game
// tabs (app.instance) show the tab on screen; others have one.
//
// Discord shows only images on the web (or assets of the Discord application), so an image chosen
// from the computer is uploaded once to catbox.moe, a public file host, and its link is kept.

import { connect, ipcPaths } from "./ipc.js";

const DEFAULT_APPLICATION_ID = "1546333305178169374";
const DEFAULT_IMAGE = "https://cdn.discordapp.com/avatars/332892690934923265/efa0f5eb63d09930f81ea19ba03f93e3.webp?size=1024";
const DOWNLOAD_BUTTON = { label: "Download", url: "https://github.com/wxyz-abcd/node-haxball-client" };
const APP_NAME = "node-haxball-client";
const UPDATE_MS = 5000;
const UPLOAD_URL = "https://catbox.moe/user/api.php";
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
// The link of the uploaded image, and which file it came from (so the same file is not sent again).
const IMAGE_KEY = "discordPresence.imageFile";

function DiscordPresence(API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "discordPresence", false, {
    version: "2.4",
    author: "EduMejorado",
    description: "Shows your HaxBall activity in Discord (Rich Presence). Discord must be open on this PC. No token or password is used.",
    allowFlags: 0, // only the client part
  });
  this.defineVariable({ name: "showRoomName", description: "Show the room name.", type: VariableType.Boolean, value: true });
  this.defineVariable({ name: "showPlayerCount", description: "Show how many players the room has.", type: VariableType.Boolean, value: true });
  this.defineVariable({ name: "showElapsedTime", description: "Show the time since you entered the room or screen.", type: VariableType.Boolean, value: true });
  this.defineVariable({
    name: "largeImage",
    description: "Image: a public HTTPS URL or the key of an asset of your Discord application. Empty: the chosen image file, or the default one.",
    type: VariableType.String,
    value: "",
    range: { max: 512 },
  });
  this.defineVariable({
    name: "imageFile",
    description: "Image from your computer (PNG, JPG, GIF or WebP, up to 10 MB). It is uploaded to catbox.moe, where anyone with the link can see it, because Discord shows only images on the web.",
    type: VariableType.File,
    value: null,
  });
  this.defineVariable({ name: "useImageFile", description: "Show the image chosen from your computer (when Image is empty).", type: VariableType.Boolean, value: true });
  this.defineVariable({
    name: "applicationId",
    description: "Advanced: your own Discord application ID (17-20 digits). Empty: the client's.",
    type: VariableType.String,
    value: "",
    range: { max: 20 },
  });
}

// One connection to Discord for every tab of the app. Each tab reports its activity; the one on
// screen is shown. Ported from the 1.3 client's main.js.
function createPresenceManager(require) {
  const net = require("net");
  const { Buffer } = require("buffer");
  const nodeProcess = require("process");
  const paths = ipcPaths(nodeProcess.platform, nodeProcess.env);
  // Discord ties the activity to this process: it clears it when the process ends, and "Ask to
  // stream" (Go Live) streams that process's window. In NW.js this code runs in a page's renderer
  // process, which has no window; the window is its parent's (the browser process).
  const gamePid = typeof nw !== "undefined" && nodeProcess.ppid > 0 ? nodeProcess.ppid : nodeProcess.pid;
  const instances = new Map();
  let activeId = null;
  let client = null;
  let connectedClientId = null;
  let revision = 0;
  let pending = Promise.resolve();
  let retryTimer = null;
  let lastSent = null;

  const scheduleRetry = () => {
    clearTimeout(retryTimer);
    retryTimer = setTimeout(() => refresh(), 15_000);
  };

  const disconnect = async () => {
    const previous = client;
    client = null;
    connectedClientId = null;
    lastSent = null;
    if (!previous) return;
    try { await previous.clearActivity(); } catch { /* Discord may already be closed */ }
    previous.destroy();
  };

  const apply = async (expected) => {
    const presence = instances.get(activeId);
    const clientId = `${presence?.clientId || ""}`.trim();
    if (!presence || !/^\d{17,20}$/.test(clientId)) {
      await disconnect();
      return;
    }
    if (!client || connectedClientId !== clientId) {
      await disconnect();
      let next = null;
      const onClose = () => {
        if (!next || client !== next) return;
        client = null;
        connectedClientId = null;
        lastSent = null;
        scheduleRetry();
      };
      try {
        next = await connect({ net, Buffer, clientId, paths, pid: gamePid, onClose });
      } catch (error) {
        console.warn("Discord Rich Presence unavailable:", error?.message || error);
        if (expected === revision) scheduleRetry();
        return;
      }
      if (expected !== revision) {
        next.destroy();
        return;
      }
      client = next;
      connectedClientId = clientId;
    }
    if (expected !== revision || !client) return;
    const json = JSON.stringify(presence.activity);
    if (json === lastSent) return; // Discord rate-limits updates: send only changes
    try {
      await client.setActivity(presence.activity);
      lastSent = json;
    } catch (error) {
      console.warn("Could not update Discord Rich Presence:", error?.message || error);
    }
  };

  function refresh() {
    clearTimeout(retryTimer);
    retryTimer = null;
    const expected = ++revision;
    pending = pending.then(() => apply(expected), () => apply(expected));
  }

  return {
    update(id, presence, active) {
      instances.set(id, presence);
      if (active) activeId = id;
      if (id === activeId) refresh();
    },
    remove(id) {
      instances.delete(id);
      if (id === activeId) activeId = instances.keys().next().value ?? null;
      refresh();
    },
  };
}

function partyId(value) {
  let hash = 2166136261;
  for (const character of `${value || "haxball-room"}`) {
    hash ^= character.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return `haxball-${(hash >>> 0).toString(16)}`;
}

const SCREEN_DETAILS = {
  roomList: "Browsing public rooms",
  joining: "Joining a room",
  createRoom: "Creating a room",
  sandbox: "Playing in sandbox",
  replay: "Watching a replay",
};

function readImageFile() {
  try {
    return JSON.parse(localStorage.getItem(IMAGE_KEY) ?? "null");
  } catch {
    return null;
  }
}

const sameFile = (saved, file) => saved?.name === file.name && saved.size === file.size && saved.lastModified === file.lastModified;

// Uploads an image file and returns its public link.
async function uploadImage(file) {
  if (!/^image\/(png|jpeg|gif|webp)$/.test(file.type)) throw new Error("choose a PNG, JPG, GIF or WebP image");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("the image is over 10 MB");
  const form = new FormData();
  form.append("reqtype", "fileupload");
  form.append("fileToUpload", file, file.name);
  const response = await fetch(UPLOAD_URL, { method: "POST", body: form });
  const text = (await response.text()).trim();
  if (!response.ok || !/^https:\/\/files\.catbox\.moe\/\S+$/.test(text)) throw new Error(text.slice(0, 120) || `HTTP ${response.status}`);
  return text;
}

// roomMax: the room's player limit from the room list, for rooms of others (node-haxball gives
// room.maxPlayerCount to the host only).
function activityFor(app, startedAt, roomMax) {
  const settings = app.variables;
  const chosen = settings.useImageFile ? readImageFile()?.url : "";
  const image = `${settings.largeImage || chosen || DEFAULT_IMAGE}`.trim();
  const common = {
    name: APP_NAME,
    ...(settings.showElapsedTime ? { startTimestamp: startedAt } : {}),
    ...(image ? { largeImageKey: image } : {}),
    largeImageText: APP_NAME,
    buttons: [DOWNLOAD_BUTTON],
    instance: true,
  };
  const room = app.room;
  if (!room) return { ...common, details: SCREEN_DETAILS[app.screen] ?? "In the menu", state: APP_NAME };

  const players = room.players?.length ?? 0;
  const max = (room.isHost ? Number(room.maxPlayerCount) : Number(roomMax)) || 0;
  const me = room.currentPlayer;
  const details = me?.team?.id === 0 ? "Spectating" : room.gameState ? "Playing a match" : "In a room";
  return {
    ...common,
    details,
    state: settings.showRoomName && room.name ? room.name : "HaxBall room",
    ...(settings.showPlayerCount && players > 0 ? { partyId: partyId(room.name), partySize: players, ...(max ? { partyMax: max } : {}) } : {}),
  };
}

DiscordPresence.client = function (app) {
  // `require` is the app's (the plugin file gets it when it is loaded); global is Node's, shared by every tab.
  const nodeGlobal = typeof global !== "undefined" ? global : globalThis;
  let manager;
  try {
    manager = nodeGlobal.__hbDiscordPresence ??= createPresenceManager(require);
  } catch (error) {
    app.toast("Discord Rich Presence needs the desktop app");
    console.warn("Discord Rich Presence unavailable:", error);
    return undefined;
  }
  // Clients with game tabs say which one this is; others have one, always on screen.
  const instance = () => app.instance ?? { id: "main", active: true };
  const id = String(instance().id ?? "main");
  let startedAt = Date.now();
  let checkedFile = null;
  let uploading = false;
  let joiningRoomId = null;
  let roomMax = null;

  // A file just chosen in the settings: upload it once, then keep its link.
  const checkImageFile = () => {
    const file = app.variables.imageFile;
    if (!file || typeof file !== "object" || file === checkedFile || uploading) return;
    checkedFile = file;
    if (sameFile(readImageFile(), file)) return;
    uploading = true;
    app.toast("Uploading the image for Discord…");
    uploadImage(file)
      .then((url) => {
        localStorage.setItem(IMAGE_KEY, JSON.stringify({ url, name: file.name, size: file.size, lastModified: file.lastModified }));
        app.toast("Image ready: Discord shows it now");
        update();
      })
      .catch((error) => app.toast(`Could not upload the image: ${error?.message || error}`))
      .finally(() => { uploading = false; });
  };

  const update = () => {
    checkImageFile();
    const clientId = `${app.variables.applicationId || DEFAULT_APPLICATION_ID}`.replace(/\D/g, "");
    manager.update(id, { clientId, activity: activityFor(app, startedAt, roomMax) }, instance().active);
  };
  const restart = () => {
    startedAt = Date.now();
    update();
  };

  // The player limit of a room of others, from the room list, once joined.
  app.on("beforeJoin", ({ roomId } = {}) => {
    joiningRoomId = roomId ?? null;
  });
  app.on("roomJoined", async () => {
    roomMax = null;
    update();
    const roomId = joiningRoomId;
    if (!roomId) return;
    try {
      const rooms = (await globalThis.API?.Utils?.getRoomList?.()) ?? [];
      const max = Number(rooms.find((r) => r.id === roomId)?.data?.maxPlayers) || null;
      if (roomId === joiningRoomId) roomMax = max;
      update();
    } catch {
      // no limit shown
    }
  });
  app.on("roomLeft", () => {
    joiningRoomId = null;
    roomMax = null;
  });
  app.on("screenChanged", restart);
  if (app.instance !== undefined) app.on("instanceChanged", update);
  const timer = setInterval(update, UPDATE_MS); // room name, players, playing or spectating
  update();

  return () => {
    clearInterval(timer);
    manager.remove(id);
  };
};

export default DiscordPresence;
