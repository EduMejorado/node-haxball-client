// Discord Rich Presence: shows in Discord what you are doing in the client (menu, room list,
// joining, playing or spectating, with the room name and player count if you want).
//
// Every game tab runs its own copy of this plugin; they share one connection to Discord (kept on
// Node's global object), which shows the tab that is on screen.
//
// It talks to Discord's local IPC itself (./ipc.js) and needs only Node's net, so it also runs in
// the official node-haxball-client, with one game tab there.

import { connect, ipcPaths } from "./ipc.js";
import { withCompat } from "../_shared/compat.js";

const DEFAULT_APPLICATION_ID = "1546333305178169374";
const DEFAULT_IMAGE = "https://cdn.discordapp.com/avatars/332892690934923265/efa0f5eb63d09930f81ea19ba03f93e3.webp?size=1024";
const DOWNLOAD_BUTTON = { label: "Descargar", url: "https://github.com/EduMejorado/node-haxball-client" };
const APP_NAME = "Haxballcito";
const UPDATE_MS = 5000;

function DiscordPresence(API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "discordPresence", false, {
    version: "2.1",
    author: "EduMejorado",
    description: "Shows your HaxBall activity in Discord (Rich Presence). Discord must be open on this PC. No token or password is used.",
    allowFlags: 0, // only the client part
  });
  this.defineVariable({ name: "showRoomName", description: "Show the room name.", type: VariableType.Boolean, value: true });
  this.defineVariable({ name: "showPlayerCount", description: "Show how many players the room has.", type: VariableType.Boolean, value: true });
  this.defineVariable({ name: "showElapsedTime", description: "Show the time since you entered the room or screen.", type: VariableType.Boolean, value: true });
  this.defineVariable({
    name: "largeImage",
    description: "Image: a public HTTPS URL or the key of an asset of your Discord application. Empty: the default one.",
    type: VariableType.String,
    value: "",
    range: { max: 512 },
  });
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
        next = await connect({ net, Buffer, clientId, paths, pid: nodeProcess.pid, onClose });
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

function activityFor(app, startedAt) {
  const settings = app.variables;
  const image = `${settings.largeImage || DEFAULT_IMAGE}`.trim();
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
  const max = Math.max(players, Number(room.maxPlayerCount) || 0);
  const me = room.currentPlayer;
  const details = me?.team?.id === 0 ? "Spectating" : room.gameState ? "Playing a match" : "In a room";
  return {
    ...common,
    details,
    state: settings.showRoomName && room.name ? room.name : "HaxBall room",
    ...(settings.showPlayerCount && players > 0 ? { partyId: partyId(room.name), partySize: players, partyMax: max } : {}),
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
  // Haxballcito has game tabs; in the official client the compat layer stands in one, always on
  // screen, and an "instanceChanged" that never fires.
  app = withCompat(app, "discordPresence");
  const instance = () => app.instance;
  const id = String(instance().id ?? "main");
  let startedAt = Date.now();

  const update = () => {
    const clientId = `${app.variables.applicationId || DEFAULT_APPLICATION_ID}`.replace(/\D/g, "");
    manager.update(id, { clientId, activity: activityFor(app, startedAt) }, instance().active);
  };
  const restart = () => {
    startedAt = Date.now();
    update();
  };

  app.on("screenChanged", restart);
  app.on("instanceChanged", update);
  const timer = setInterval(update, UPDATE_MS); // room name, players, playing or spectating
  update();

  return () => {
    clearInterval(timer);
    manager.remove(id);
    app.disposeCompat?.();
  };
};

export default DiscordPresence;
