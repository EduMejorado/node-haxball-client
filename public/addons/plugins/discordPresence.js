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

// plugins-src/discordPresence/ipc.js
var OP = { HANDSHAKE: 0, FRAME: 1, CLOSE: 2, PING: 3, PONG: 4 };
function encode(Buffer2, op, data) {
  const body = Buffer2.from(JSON.stringify(data), "utf8");
  const header = Buffer2.alloc(8);
  header.writeInt32LE(op, 0);
  header.writeInt32LE(body.length, 4);
  return Buffer2.concat([header, body]);
}
function decode(buffer, onMessage) {
  let rest = buffer;
  while (rest.length >= 8) {
    const length = rest.readInt32LE(4);
    if (rest.length < 8 + length) break;
    const op = rest.readInt32LE(0);
    let data = null;
    try {
      data = JSON.parse(rest.subarray(8, 8 + length).toString("utf8"));
    } catch {
    }
    onMessage(op, data);
    rest = rest.subarray(8 + length);
  }
  return rest;
}
function ipcPaths(platform = process.platform, env = process.env) {
  const paths = [];
  if (platform === "win32") {
    for (let i = 0; i < 10; i++) paths.push(`\\\\?\\pipe\\discord-ipc-${i}`);
    return paths;
  }
  const base = (env.XDG_RUNTIME_DIR || env.TMPDIR || env.TMP || env.TEMP || "/tmp").replace(/\/+$/, "");
  for (const dir of ["", "/app/com.discordapp.Discord", "/snap.discord", "/.flatpak/dev.vencord.Vesktop/xdg-run"]) {
    for (let i = 0; i < 10; i++) paths.push(`${base}${dir}/discord-ipc-${i}`);
  }
  return paths;
}
function toRpcActivity(activity) {
  if (!activity) return void 0;
  const out = {};
  if (activity.details) out.details = String(activity.details).slice(0, 128);
  if (activity.state) out.state = String(activity.state).slice(0, 128);
  if (activity.startTimestamp) out.timestamps = { start: Math.floor(activity.startTimestamp) };
  const assets = {};
  if (activity.largeImageKey) assets.large_image = activity.largeImageKey;
  if (activity.largeImageText) assets.large_text = String(activity.largeImageText).slice(0, 128);
  if (Object.keys(assets).length) out.assets = assets;
  if (activity.partyId) {
    out.party = { id: activity.partyId };
    if (activity.partySize) out.party.size = [activity.partySize, Math.max(activity.partySize, activity.partyMax || 0)];
  }
  if (activity.buttons?.length) out.buttons = activity.buttons.slice(0, 2);
  if (activity.instance !== void 0) out.instance = !!activity.instance;
  return out;
}
var CONNECT_TIMEOUT_MS = 5e3;
function connect({ net, Buffer: Buffer2, clientId, onClose = () => {
}, paths = ipcPaths(), pid = process.pid }) {
  return new Promise((resolve, reject) => {
    let index = 0;
    let lastError = null;
    const tryNext = () => {
      if (index >= paths.length) {
        reject(lastError ?? new Error("Discord is not running"));
        return;
      }
      const socket = net.createConnection(paths[index++]);
      let settled = false;
      let buffer = Buffer2.alloc(0);
      let nonce = 0;
      const waiting = /* @__PURE__ */ new Map();
      const timer = setTimeout(() => fail(new Error("Discord did not answer")), CONNECT_TIMEOUT_MS);
      const fail = (error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        lastError = error;
        socket.destroy();
        tryNext();
      };
      const client = {
        request(cmd, args) {
          const id = String(++nonce);
          return new Promise((done, failed) => {
            waiting.set(id, { done, failed });
            socket.write(encode(Buffer2, OP.FRAME, { cmd, args, nonce: id }));
          });
        },
        setActivity(activity) {
          return client.request("SET_ACTIVITY", { pid, activity: toRpcActivity(activity) });
        },
        clearActivity() {
          return client.request("SET_ACTIVITY", { pid });
        },
        destroy() {
          settled = true;
          closed = true;
          try {
            socket.end(encode(Buffer2, OP.CLOSE, {}));
          } catch {
          }
          socket.destroy();
        }
      };
      let closed = false;
      socket.on("error", (error) => {
        if (!settled) fail(error);
      });
      socket.on("close", () => {
        for (const { failed } of waiting.values()) failed(new Error("Discord closed the connection"));
        waiting.clear();
        if (settled && !closed) {
          closed = true;
          onClose();
        }
        if (!settled) fail(lastError ?? new Error("Discord closed the connection"));
      });
      socket.on("connect", () => socket.write(encode(Buffer2, OP.HANDSHAKE, { v: 1, client_id: String(clientId) })));
      socket.on("data", (chunk) => {
        buffer = decode(Buffer2.concat([buffer, chunk]), (op, data) => {
          if (op === OP.PING) socket.write(encode(Buffer2, OP.PONG, data ?? {}));
          else if (op === OP.CLOSE) {
            if (!settled) fail(new Error(data?.message || "Discord refused the connection"));
            else socket.destroy();
          } else if (op === OP.FRAME) {
            if (!settled && data?.evt === "READY") {
              settled = true;
              clearTimeout(timer);
              resolve(client);
            } else if (!settled && data?.evt === "ERROR") {
              fail(new Error(data?.data?.message || "Discord refused the connection"));
            } else if (data?.nonce && waiting.has(data.nonce)) {
              const { done, failed } = waiting.get(data.nonce);
              waiting.delete(data.nonce);
              if (data.evt === "ERROR") failed(new Error(data?.data?.message || "Discord error"));
              else done(data.data);
            }
          }
        });
      });
    };
    tryNext();
  });
}

// plugins-src/discordPresence/plugin.js
var DEFAULT_APPLICATION_ID = "1546333305178169374";
var DEFAULT_IMAGE = "https://cdn.discordapp.com/avatars/332892690934923265/efa0f5eb63d09930f81ea19ba03f93e3.webp?size=1024";
var DOWNLOAD_BUTTON = { label: "Descargar", url: "https://github.com/EduMejorado/node-haxball-client" };
var APP_NAME = "node haxball client";
var UPDATE_MS = 5e3;
function DiscordPresence(API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "discordPresence", false, {
    version: "2.1",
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
  const net = require2("net");
  const { Buffer: Buffer2 } = require2("buffer");
  const nodeProcess = require2("process");
  const paths = ipcPaths(nodeProcess.platform, nodeProcess.env);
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
      await previous.clearActivity();
    } catch {
    }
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
        next = await connect({ net, Buffer: Buffer2, clientId, paths, pid: nodeProcess.pid, onClose });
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
    if (json === lastSent) return;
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
  const instance = () => app.instance ?? { id: "main", active: true };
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
  if (app.version >= 3) app.on("instanceChanged", update);
  const timer = setInterval(update, UPDATE_MS);
  update();
  return () => {
    clearInterval(timer);
    manager.remove(id);
  };
};
var plugin_default = DiscordPresence;
module.exports = module.exports.default;
