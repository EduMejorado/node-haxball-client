// discordPresence: built from plugins-src/discordPresence of node-haxball-client-fork 2.0.1 (npm run build:plugins). Edit the sources, not this file.
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// plugins-src/discordPresence/plugin.js
var plugin_exports = {};
__export(plugin_exports, {
  default: () => plugin_default
});
module.exports = __toCommonJS(plugin_exports);
var DEFAULT_APPLICATION_ID = "1546333305178169374";
var DEFAULT_IMAGE = "https://cdn.discordapp.com/avatars/332892690934923265/efa0f5eb63d09930f81ea19ba03f93e3.webp?size=1024";
var DOWNLOAD_BUTTON = { label: "Descargar", url: "https://github.com/wxyz-abcd/node-haxball-client" };
var APP_NAME = "node haxball client";
var UPDATE_MS = 5e3;
function DiscordPresence(API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "discordPresence", false, {
    version: "2.0",
    author: "EduMejorado",
    description: "Shows your HaxBall activity in Discord (Rich Presence). Discord must be open on this PC. No token or password is used.",
    allowFlags: 0
    // only the client part
  });
  this.defineVariable({ name: "showRoomName", description: "Show the room name.", type: VariableType.Boolean, value: true });
  this.defineVariable({ name: "showPlayerCount", description: "Show how many players the room has.", type: VariableType.Boolean, value: true });
  this.defineVariable({ name: "showElapsedTime", description: "Show the time since you entered the room or screen.", type: VariableType.Boolean, value: true });
  this.defineVariable({
    name: "largeImage",
    description: "Image: a public HTTPS URL or the key of an asset of your Discord application. Empty: the default one.",
    type: VariableType.String,
    value: "",
    range: { max: 512 }
  });
  this.defineVariable({
    name: "applicationId",
    description: "Advanced: your own Discord application ID (17-20 digits). Empty: the client's.",
    type: VariableType.String,
    value: "",
    range: { max: 20 }
  });
}
function createPresenceManager(require2) {
  const { Client } = require2("@xhayper/discord-rpc");
  const instances = /* @__PURE__ */ new Map();
  let activeId = null;
  let client = null;
  let connectedClientId = null;
  let revision = 0;
  let pending = Promise.resolve();
  let retryTimer = null;
  let lastSent = null;
  const scheduleRetry = () => {
    clearTimeout(retryTimer);
    retryTimer = setTimeout(() => refresh(), 15e3);
  };
  const disconnect = async () => {
    const previous = client;
    client = null;
    connectedClientId = null;
    lastSent = null;
    if (!previous) return;
    try {
      await previous.user?.clearActivity();
    } catch {
    }
    try {
      await previous.destroy();
    } catch {
    }
  };
  const apply = async (expected) => {
    const presence = instances.get(activeId);
    const clientId = `${presence?.clientId || ""}`.trim();
    if (!presence || !/^\d{17,20}$/.test(clientId)) {
      await disconnect();
      return;
    }
    if (!client || connectedClientId !== clientId || !client.isConnected) {
      await disconnect();
      const next = new Client({ clientId });
      client = next;
      connectedClientId = clientId;
      next.on("disconnected", () => {
        if (client !== next) return;
        client = null;
        connectedClientId = null;
        lastSent = null;
        scheduleRetry();
      });
      try {
        await next.login();
      } catch (error) {
        if (client === next) {
          client = null;
          connectedClientId = null;
        }
        console.warn("Discord Rich Presence unavailable:", error?.message || error);
        if (expected === revision) scheduleRetry();
        return;
      }
    }
    if (expected !== revision || !client?.user) return;
    const json = JSON.stringify(presence.activity);
    if (json === lastSent) return;
    try {
      await client.user.setActivity(presence.activity);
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
    }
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
var SCREEN_DETAILS = {
  roomList: "Browsing public rooms",
  joining: "Joining a room",
  createRoom: "Creating a room",
  sandbox: "Playing in sandbox",
  replay: "Watching a replay"
};
function activityFor(app, startedAt) {
  const settings = app.variables;
  const image = `${settings.largeImage || DEFAULT_IMAGE}`.trim();
  const common = {
    name: APP_NAME,
    ...settings.showElapsedTime ? { startTimestamp: startedAt } : {},
    ...image ? { largeImageKey: image } : {},
    largeImageText: APP_NAME,
    buttons: [DOWNLOAD_BUTTON],
    instance: true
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
    ...settings.showPlayerCount && players > 0 ? { partyId: partyId(room.name), partySize: players, partyMax: max } : {}
  };
}
DiscordPresence.client = function(app) {
  const nodeGlobal = typeof global !== "undefined" ? global : globalThis;
  let manager;
  try {
    manager = nodeGlobal.__hbDiscordPresence ??= createPresenceManager(require);
  } catch (error) {
    app.toast("Discord Rich Presence needs the desktop app");
    console.warn("Discord Rich Presence unavailable:", error);
    return void 0;
  }
  const id = String(app.instance.id ?? "main");
  let startedAt = Date.now();
  const update = () => {
    const clientId = `${app.variables.applicationId || DEFAULT_APPLICATION_ID}`.replace(/\D/g, "");
    manager.update(id, { clientId, activity: activityFor(app, startedAt) }, app.instance.active);
  };
  const restart = () => {
    startedAt = Date.now();
    update();
  };
  app.on("screenChanged", restart);
  app.on("instanceChanged", update);
  const timer = setInterval(update, UPDATE_MS);
  update();
  return () => {
    clearInterval(timer);
    manager.remove(id);
  };
};
var plugin_default = DiscordPresence;
module.exports = module.exports.default;
