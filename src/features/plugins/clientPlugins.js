// Client plugins: the optional client part of a plugin file, which extends the client itself
// (room list, joining, buttons, chat commands, drawing over the field) instead of a single room.
//
//   module.exports = function (API) { ... };      // the room plugin, as always
//   module.exports.client = function (app) {      // runs while the plugin is enabled
//     const off = app.on("joinFailed", (e) => { if (e.reason === "full") setTimeout(e.retry, 3000); });
//     return off;                                  // optional: called when the plugin stops
//   };
//
// `app` is the stable API (see public/addons/README.md). Everything a plugin registers through it is
// removed when the plugin stops, and an error thrown by a plugin never breaks the client.

import { normalizeKeys } from "./keyNames.js";
import { isPluginEnabled, liveInstance, setAddonVariable, setPluginEnabled, variableValue } from "./pluginControls.js";

export const CLIENT_API_VERSION = 3;

export const EVENTS = [
  "roomListLoaded", "beforeJoin", "joinFailed", "roomJoined", "roomLeft", "languageChanged",
  "screenChanged", "ping", "avatarChanged",
  // v3 (this fork)
  "instanceChanged", "dataChanged",
];
export const SCREENS = { roomList: "/RoomList", createRoom: "/CreateRoom", sandbox: "/CreateSandbox", nickname: "/" };
export const BUTTON_PLACES = ["roomList", "game"];
// app.addPanel places: over the game field ("game"), over the room list ("roomList") or over
// every screen ("app").
export const PANEL_PLACES = ["game", "roomList", "app"];

// Route of each screen the player can be on (app.screen); "game" while in a room.
const ROUTE_SCREENS = [
  ["/RoomList", "roomList"],
  ["/CreateRoom", "createRoom"],
  ["/JoinRoom/", "joining"],
  ["/CreateSandbox", "sandbox"],
  ["/Replay", "replay"],
  ["/", "nickname"],
];
const TOAST_LIMIT = 3;
const TOAST_MAX_LENGTH = 300;

const handlers = new Map(EVENTS.map((event) => [event, new Set()]));
const buttons = new Set();
const commands = new Map(); // name -> { name, description, run, plugin }
const overlays = new Set();
const hotkeys = new Set(); // { plugin, codes(), run, block, repeat }
const hudHiders = new Set();
const scoreboardHiders = new Set();
const panels = new Set(); // { id, plugin, place, render, order }
const settingsTabs = new Set(); // { id, plugin, label, render }
const running = new Map(); // plugin name -> { stop }
const uiListeners = new Set();
let buttonsSnapshot = [];
let panelsSnapshot = [];
let settingsTabsSnapshot = [];
let scoreboardHidden = false;
let toasts = []; // { id, plugin, text }, oldest first
let toastId = 0;

// What the client provides; set by ClientPluginsHost (navigation needs the router).
const host = {
  navigate: () => {},
  getLanguage: () => "english",
  // v3: the player's data (active account) and a way to save a plugin's own data in it.
  getPlayer: () => ({}),
  setPluginData: () => {},
  // v3: an input dialog; resolves to the text, or null when cancelled.
  prompt: async () => null,
  // v3 (app.plugins): saves a field of the player's settings, as Settings does.
  setPlayerField: () => {},
  getMyAvatar: async () => null, // Blob of the player's avatar picture or GIF, or null
};
let lastRoomList = [];
let currentRoom = null;
let gameCanvas = null;
let gameAudio = null;
let selectedRoom = null;
// This window's game tab (instance.html): its id and whether it is the tab on screen.
const instance = { id: null, active: true };
let routeScreen = "nickname";
// Pictures plugins give to players of the current room (app.setPlayerAvatar): playerId -> entry.
// { url, plugin, objectUrl }: objectUrl is set when the plugin gave bytes and must be revoked.
const playerAvatars = new Map();
let screen = "nickname";

// Measured while in a room (app.stats); null when not known yet.
const emptyStats = () => ({ fps: null, inputLag: null, ping: null, maxPing: null });
let stats = emptyStats();
const statsCounters = { frames: 0, since: null, lagSum: 0, lagCount: 0, lastInput: null };

function updateScreen() {
  const next = currentRoom ? "game" : routeScreen;
  if (next === screen) return;
  const previous = screen;
  screen = next;
  emit("screenChanged", { screen, previous });
}

// The room the player is in (set by the game screen), or null. `canvas` is the game's canvas.
export function setCurrentRoom(room, canvas = null, audio = null) {
  // Player ids belong to a room: the pictures given in the previous one do not apply anymore.
  if ((room ?? null) !== currentRoom) clearPlayerAvatars();
  currentRoom = room ?? null;
  gameCanvas = currentRoom ? canvas : null;
  gameAudio = currentRoom ? audio : null;
  if (!currentRoom) {
    stats = emptyStats();
    Object.assign(statsCounters, { frames: 0, since: null, lagSum: 0, lagCount: 0, lastInput: null });
  }
  updateScreen();
  pluginsChanged(); // in a room, app.plugins shows what the room runs
}

// ── app.plugins (v3): every plugin, to turn on and off and set up from a plugin ───────────────

let pluginEntries = []; // the registry's plugins, as syncClientPlugins last got them
const pluginListeners = new Set();
function pluginsChanged() {
  pluginListeners.forEach((listener) => {
    try {
      listener();
    } catch (error) {
      console.error("app.plugins listener failed", error);
    }
  });
}

// "Boolean", "Integer"... from node-haxball's VariableType number.
function variableTypeName(type) {
  const types = globalThis.window?.API?.VariableType ?? {};
  return Object.keys(types).find((key) => types[key] === type) ?? "Unknown";
}

function describePlugins() {
  const addons = host.getPlayer()?.addons;
  return pluginEntries.map((entry) => {
    const { version, author, description } = entry.metadata ?? {};
    const live = liveInstance(currentRoom, entry);
    return {
      name: entry.name,
      version: version ?? null,
      author: author ?? null,
      description: description ? String(description).trim() : "",
      enabled: isPluginEnabled(entry, addons, currentRoom),
      client: !!entry.client,
      error: entry.error ?? null,
      inRoom: !!live,
      variables: (entry.variables ?? []).filter((def) => def.name !== "active").map((def) => ({
        name: def.name,
        type: variableTypeName(def.type),
        description: def.description ?? "",
        range: def.range ?? null,
        value: variableValue(entry, def, addons, currentRoom),
        // A Void variable is an action of the plugin running in the room.
        runnable: !!live && typeof live[def.name] === "function",
      })),
    };
  });
}

function findEntry(name) {
  const entry = pluginEntries.find((e) => e.name === name);
  if (!entry) throw new Error(`No plugin named "${name}"`);
  return entry;
}

const saveAddons = (next) => host.setPlayerField("addons", next);

const pluginsApi = {
  list: describePlugins,
  setEnabled(name, enabled) {
    const entry = findEntry(name);
    if (entry.error) throw new Error(`${name} could not be loaded: ${entry.error}`);
    setPluginEnabled({ entry, active: !!enabled, addons: host.getPlayer()?.addons, saveAddons, room: currentRoom });
    pluginsChanged();
  },
  setVariable(name, variable, value) {
    const entry = findEntry(name);
    const def = (entry.variables ?? []).find((v) => v.name === variable);
    if (!def) throw new Error(`${name} has no variable "${variable}"`);
    setAddonVariable({ entry, def, value, addons: host.getPlayer()?.addons, saveAddons, room: currentRoom });
    pluginsChanged();
  },
  run(name, variable) {
    const live = liveInstance(currentRoom, findEntry(name));
    if (typeof live?.[variable] !== "function") throw new Error(`${name}.${variable} runs only in a room with the plugin on`);
    live[variable]();
    pluginsChanged();
  },
  // listener() after any change (on/off, a variable, another account, the room): call list() again.
  subscribe(listener) {
    pluginListeners.add(listener);
    return () => pluginListeners.delete(listener);
  },
};

// The router's path (set by ClientPluginsHost).
export function setRoute(pathname) {
  const path = String(pathname ?? "/");
  const found = ROUTE_SCREENS.find(([prefix]) => (prefix.endsWith("/") && prefix !== "/" ? path.startsWith(prefix) : path === prefix));
  routeScreen = found ? found[1] : "other";
  updateScreen();
}

export function getScreen() {
  return screen;
}

// Called by the game screen after every rendered frame: FPS, and input lag as the HUD measures it
// (average time from a key or mouse press to the next frame, over 10 presses).
export function frameRendered(now, lastInputTime) {
  const c = statsCounters;
  if (c.since === null) c.since = now; // frames are counted after this one
  else c.frames++;
  if (now - c.since >= 1000) {
    stats.fps = Math.round((c.frames * 1000) / (now - c.since));
    c.frames = 0;
    c.since = now;
  }
  if (lastInputTime && lastInputTime !== c.lastInput) {
    c.lastInput = lastInputTime;
    c.lagSum += now - lastInputTime;
    c.lagCount++;
    if (c.lagCount >= 10) {
      stats.inputLag = c.lagSum / c.lagCount;
      c.lagSum = 0;
      c.lagCount = 0;
    }
  }
}

// Called by the renderer on every ping measure. `ping` is negative for a lost packet.
export function pingChanged(ping, median, max) {
  stats.ping = median;
  stats.maxPing = max;
  emit("ping", { ping, median, max });
}

// ── Player avatars given by plugins ─────────────────────────────────────────────

function releaseAvatar(entry) {
  if (entry?.objectUrl) URL.revokeObjectURL(entry.objectUrl);
}

function clearPlayerAvatars(plugin = null) {
  for (const [id, entry] of [...playerAvatars]) {
    if (plugin !== null && entry.plugin !== plugin) continue;
    playerAvatars.delete(id);
    releaseAvatar(entry);
  }
}

// Called by the game screen when a player leaves the current room.
export function playerLeftRoom(playerId) {
  const entry = playerAvatars.get(playerId);
  if (!entry) return;
  playerAvatars.delete(playerId);
  releaseAvatar(entry);
}

// The picture a plugin gave to a player of the current room (a URL the renderer loads), or null.
export function getPlayerAvatarUrl(playerId) {
  return playerAvatars.get(playerId)?.url ?? null;
}

export function isHudHidden() {
  return hudHiders.size > 0;
}

export function isScoreboardHidden() {
  return scoreboardHidden;
}

// The room selected in the room list (or null), for app.selectedRoom and roomList buttons.
export function setSelectedRoom(room) {
  selectedRoom = room ?? null;
}

// Called by the tab window's messages (see InstanceTabs.jsx) and once at start.
export function setInstance({ id = instance.id, active = instance.active } = {}) {
  const changed = id !== instance.id || active !== instance.active;
  instance.id = id;
  instance.active = !!active;
  if (changed) emit("instanceChanged", { ...instance });
}

// The player's saved data changed (account switch, settings): plugins reading app.data get told.
export function playerDataChanged() {
  emit("dataChanged", {});
  pluginsChanged();
}

// ── Hotkeys ────────────────────────────────────────────────────────────────────

const isTyping = (target) =>
  !!target && (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) || !!target.isContentEditable);

// keydown/keyup on the document, capture phase: before the game (it listens on window, bubbling),
// and after the settings' key pickers (window, capture), which stop the keys they take.
export function handleKeyEvent(e) {
  if (!hotkeys.size || isTyping(e.target)) return;
  for (const hotkey of [...hotkeys]) {
    let codes;
    try {
      codes = hotkey.codes();
    } catch (error) {
      report(hotkey.plugin, "hotkey keys failed", error);
      continue;
    }
    if (!codes.includes(e.code)) continue;
    if (hotkey.block) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (e.type !== "keydown" || !hotkey.run) continue;
    if ((e.repeat && !hotkey.repeat) || e.ctrlKey || e.altKey || e.metaKey) continue;
    try {
      hotkey.run(e);
    } catch (error) {
      report(hotkey.plugin, `hotkey ${e.code} failed`, error);
    }
  }
}

let keyListening = false;
function listenToKeys() {
  if (keyListening || typeof document === "undefined") return;
  keyListening = true;
  document.addEventListener("keydown", handleKeyEvent, true);
  document.addEventListener("keyup", handleKeyEvent, true);
}

export function setHost(partial) {
  Object.assign(host, partial);
}

function report(plugin, what, error) {
  console.error(`[plugin ${plugin}] ${what}`, error);
}

function notifyUI() {
  uiListeners.forEach((listener) => listener());
}

function changedUI() {
  buttonsSnapshot = [...buttons];
  panelsSnapshot = [...panels].sort((a, b) => a.order - b.order);
  settingsTabsSnapshot = [...settingsTabs];
  scoreboardHidden = scoreboardHiders.size > 0;
  notifyUI();
}

export function getPanelsSnapshot() {
  return panelsSnapshot;
}

export function getSettingsTabsSnapshot() {
  return settingsTabsSnapshot;
}

// Mounts a panel or settings tab in `container`; returns what unmounts it. Errors are logged.
export function mountPluginView(view, container, context = {}) {
  let cleanup = null;
  try {
    cleanup = view.render(container, context);
  } catch (error) {
    report(view.plugin, `"${view.id}" failed to render`, error);
  }
  return () => {
    try {
      if (typeof cleanup === "function") cleanup();
    } catch (error) {
      report(view.plugin, `"${view.id}" failed to unmount`, error);
    }
  };
}

export function getToastsSnapshot() {
  return toasts;
}

// ── Used by the client ─────────────────────────────────────────────────────────

// Calls every handler of `event`; handlers run one by one and a failing one does not stop the rest.
export function emit(event, payload = {}) {
  if (event === "roomListLoaded") lastRoomList = payload.rooms ?? [];
  for (const { plugin, fn } of handlers.get(event) ?? []) {
    try {
      fn(payload);
    } catch (error) {
      report(plugin, `"${event}" handler failed`, error);
    }
  }
}

// Runs a plugin chat command. Returns false when no plugin registered `name`.
export function runChatCommand(name, args, context) {
  const command = commands.get(String(name).toLowerCase());
  if (!command) return false;
  try {
    command.run(args, context);
  } catch (error) {
    report(command.plugin, `command /${name} failed`, error);
  }
  return true;
}

export function getChatCommands() {
  return [...commands.values()].map(({ name, description }) => ({ name, description }));
}

export function hasOverlays() {
  return overlays.size > 0;
}

// Draws every overlay; `frame` is { ctx, width, height, room, state, toScreen }.
export function drawOverlays(frame) {
  for (const overlay of overlays) {
    frame.ctx.save();
    try {
      overlay.draw(frame);
    } catch (error) {
      report(overlay.plugin, "overlay failed, removing it", error);
      overlays.delete(overlay);
    }
    frame.ctx.restore();
  }
}

export function getButtons(place) {
  return buttonsSnapshot.filter((button) => button.place === place);
}

export function subscribeUI(listener) {
  uiListeners.add(listener);
  return () => uiListeners.delete(listener);
}

export function getButtonsSnapshot() {
  return buttonsSnapshot;
}

export function isRunning(name) {
  return running.has(name);
}

// Shared with plugins built with React (app.ui): they must use the client's own copy.
const ui = { React: null, ReactDOM: null, jsxRuntime: null, split: null };
export function setUiLibraries(libraries) {
  Object.assign(ui, libraries);
  // Bundled plugins (plugins-src) read it from here when they run, see plugins-src/_shared.
  globalThis.__nodeHaxballClientUi = ui;
}

// ── The API a plugin gets ──────────────────────────────────────────────────────

function createApp(name, getVariables) {
  const cleanups = new Set();
  const track = (remove) => {
    let removed = false;
    const once = () => {
      if (removed) return;
      removed = true;
      cleanups.delete(once);
      remove();
    };
    cleanups.add(once);
    return once;
  };

  const app = {
    version: CLIENT_API_VERSION,
    name,

    on(event, fn) {
      if (!handlers.has(event)) throw new Error(`Unknown event "${event}". Events: ${EVENTS.join(", ")}`);
      if (typeof fn !== "function") throw new Error("on(event, fn): fn must be a function");
      const entry = { plugin: name, fn };
      handlers.get(event).add(entry);
      return track(() => handlers.get(event).delete(entry));
    },

    // The plugin's variables (Settings → Plugins), with the values the user saved.
    get variables() {
      return getVariables();
    },
    get room() {
      return currentRoom;
    },
    get language() {
      return host.getLanguage();
    },
    // "nickname", "roomList", "createRoom", "joining", "sandbox", "replay" or "game" (in a room).
    get screen() {
      return screen;
    },
    // { fps, inputLag, ping, maxPing } of the current room; each is null until it is measured.
    get stats() {
      return { ...stats };
    },
    // The canvas the game is drawn on, while in a room (for plugins that place their own canvas).
    get gameCanvas() {
      return gameCanvas;
    },

    getRoomList() {
      return lastRoomList;
    },

    // { password, roomName }: roomName (v3) is shown on the connecting screen.
    joinRoom(roomId, { password = null, roomName = null } = {}) {
      if (!roomId) throw new Error("joinRoom(roomId): roomId is required");
      host.navigate(`/JoinRoom/${roomId}`, { state: { password, roomName } });
    },

    navigate(screen) {
      const path = SCREENS[screen];
      if (!path) throw new Error(`Unknown screen "${screen}". Screens: ${Object.keys(SCREENS).join(", ")}`);
      host.navigate(path);
    },

    // A message in the chat of the current room (nothing happens outside a room).
    notice(text) {
      globalThis.dispatchEvent?.(new CustomEvent("hbclient:notice", { detail: { text: String(text) } }));
    },

    // A short message at the top of the screen, on any screen. Returns a function that hides it.
    toast(text, { duration = 2500 } = {}) {
      const toast = { id: ++toastId, plugin: name, text: String(text ?? "").slice(0, TOAST_MAX_LENGTH) };
      toasts = [...toasts, toast].slice(-TOAST_LIMIT);
      notifyUI();
      let timer = null;
      const hide = track(() => {
        clearTimeout(timer);
        if (!toasts.includes(toast)) return;
        toasts = toasts.filter((t) => t !== toast);
        notifyUI();
      });
      const ms = Number(duration);
      if (Number.isFinite(ms) && ms > 0) timer = setTimeout(hide, ms);
      return hide;
    },

    // run(event) when one of `keys` is pressed, except while typing (chat, text fields) or with
    // Ctrl/Alt/Meta held. `keys`: the name of one of the plugin's variables (a Keys or String
    // variable, read on every press), a KeyboardEvent.code such as "F8", or an array of codes.
    // { block: true } also keeps those keys from the game; { repeat: true } runs on auto-repeat too.
    addHotkey(keys, run, { block = false, repeat = false } = {}) {
      if (run != null && typeof run !== "function") throw new Error("addHotkey: run must be a function");
      let codes;
      if (Array.isArray(keys)) {
        const list = normalizeKeys(keys);
        codes = () => list;
      } else if (typeof keys === "string" && keys) {
        codes = () => {
          const variables = getVariables();
          return keys in variables ? normalizeKeys(variables[keys]) : [keys];
        };
      } else {
        throw new Error("addHotkey: keys must be a variable name, a key code or an array of key codes");
      }
      const hotkey = { plugin: name, codes, run: run ?? null, block: !!block, repeat: !!repeat };
      hotkeys.add(hotkey);
      listenToKeys();
      return track(() => hotkeys.delete(hotkey));
    },

    // Keeps `keys` (as in addHotkey) from reaching the game, except while typing.
    blockKey(keys) {
      return app.addHotkey(keys, null, { block: true });
    },

    // Hides the client's FPS, input lag and network HUD while the plugin wants it hidden (the
    // player's settings are not changed). Returns a function that shows it again.
    hideHud() {
      const token = {};
      hudHiders.add(token);
      return track(() => hudHiders.delete(token));
    },

    addButton({ place, label, title = "", icon, iconOnly = false, onClick }) {
      if (!BUTTON_PLACES.includes(place)) throw new Error(`addButton: place must be one of ${BUTTON_PLACES.join(", ")}`);
      if (typeof onClick !== "function") throw new Error("addButton: onClick must be a function");
      const button = {
        id: `${name}:${Math.random().toString(36).slice(2)}`,
        plugin: name,
        place,
        label: String(label ?? name),
        title: String(title),
        icon: icon ? String(icon) : null,
        iconOnly: Boolean(icon && iconOnly), // the label stays as its tooltip and accessible name
        onClick: () => {
          try {
            onClick({ selectedRoom });
          } catch (error) {
            report(name, `button "${label}" failed`, error);
          }
        },
      };
      buttons.add(button);
      changedUI();
      return track(() => {
        buttons.delete(button);
        changedUI();
      });
    },

    // /name args... in the chat of any room. run(args, { room }) gets the words after the command.
    addChatCommand(commandName, run, { description = "" } = {}) {
      const key = String(commandName ?? "").replace(/^\//, "").toLowerCase();
      if (!/^[a-z0-9_-]+$/.test(key)) throw new Error("addChatCommand: use letters, digits, _ or - for the name");
      if (typeof run !== "function") throw new Error("addChatCommand: run must be a function");
      // Taken by another plugin: the first one keeps it, and this plugin goes on without it (the
      // official client throws here, which stopped the rest of a plugin's client part).
      if (commands.has(key)) {
        console.warn(`[plugin ${name}] /${key} is already registered by ${commands.get(key).plugin}: not added`);
        return () => {};
      }
      const command = { name: key, description: String(description), run, plugin: name };
      commands.set(key, command);
      return track(() => {
        if (commands.get(key) === command) commands.delete(key);
      });
    },

    // Blob of the avatar the player picked in Settings → Misc (a picture or a GIF), or null.
    getMyAvatar() {
      return Promise.resolve(host.getMyAvatar()).catch(() => null);
    },

    // Draws `source` on a player's disc in the current room, as the player's own avatar is drawn
    // (GIFs animate). source: a URL (https:, data:, blob:), a Blob or bytes; null removes it.
    // It is removed when the player leaves the room, when you leave the room or when the plugin
    // stops. The player's own disc always shows the avatar picked in Settings.
    setPlayerAvatar(playerId, source) {
      const id = Number(playerId);
      if (!Number.isInteger(id)) throw new Error("setPlayerAvatar: playerId must be a player id");
      const old = playerAvatars.get(id);
      if (old && old.plugin !== name) throw new Error(`setPlayerAvatar: player ${id} already has a picture from ${old.plugin}`);
      if (source == null) {
        playerAvatars.delete(id);
        releaseAvatar(old);
        return;
      }
      let entry;
      if (typeof source === "string") {
        if (!/^(https?:|data:image\/|blob:)/i.test(source)) throw new Error("setPlayerAvatar: the URL must be https:, http:, data:image/ or blob:");
        entry = { url: source, plugin: name, objectUrl: null };
      } else if (source instanceof Blob || source instanceof Uint8Array || source instanceof ArrayBuffer) {
        const objectUrl = URL.createObjectURL(source instanceof Blob ? source : new Blob([source]));
        entry = { url: objectUrl, plugin: name, objectUrl };
      } else {
        throw new Error("setPlayerAvatar: source must be a URL, a Blob, bytes or null");
      }
      if (old?.url === entry.url) {
        releaseAvatar(entry);
        return;
      }
      playerAvatars.set(id, entry);
      releaseAvatar(old);
    },

    // draw({ ctx, width, height, room, state, toScreen }) runs on every rendered game frame, on a
    // transparent canvas over the field. toScreen(x, y) turns map coordinates into canvas pixels.
    // ── v3 (this fork) ──

    // Hides the client's scoreboard (score and timer bar) while the plugin wants it hidden, e.g. to
    // draw its own. Returns a function that shows it again.
    hideScoreboard() {
      const token = {};
      scoreboardHiders.add(token);
      changedUI();
      return track(() => {
        scoreboardHiders.delete(token);
        changedUI();
      });
    },

    // A layer the plugin draws into with the DOM (or React, see app.ui): render(container) is called
    // when the place is shown and may return a cleanup function. place: "game" (over the field, while
    // in a room), "roomList" or "app" (every screen). The container lets clicks through to what is
    // below it; give pointer-events: auto to the elements that take clicks. Returns a function that
    // removes it.
    addPanel({ id = "panel", place, render, order = 0 }) {
      if (!PANEL_PLACES.includes(place)) throw new Error(`addPanel: place must be one of ${PANEL_PLACES.join(", ")}`);
      if (typeof render !== "function") throw new Error("addPanel: render must be a function");
      const panel = { id: `${name}:${id}`, plugin: name, place, render, order: Number(order) || 0 };
      panels.add(panel);
      changedUI();
      return track(() => {
        panels.delete(panel);
        changedUI();
      });
    },

    // A tab in Settings. render(container, { close }) fills it while it is open and may return a
    // cleanup function; close() closes the settings. Returns a function that removes the tab.
    addSettingsTab({ id = "settings", label, render }) {
      if (typeof render !== "function") throw new Error("addSettingsTab: render must be a function");
      const tab = { id: `${name}:${id}`, plugin: name, label: String(label ?? name), render };
      settingsTabs.add(tab);
      changedUI();
      return track(() => {
        settingsTabs.delete(tab);
        changedUI();
      });
    },

    // The plugin's own saved data (any JSON), kept with the player's settings of the active account.
    // set(value) replaces it; the "dataChanged" event tells when it may have changed (account switch).
    get data() {
      return host.getPlayer()?.addons?.plugins?.[name]?.data ?? null;
    },
    setData(value) {
      host.setPluginData(name, value === undefined ? null : JSON.parse(JSON.stringify(value)));
    },

    // A read-only copy of the player's settings (name, keys, extrapolation, geo...).
    get player() {
      return structuredCloneSafe(host.getPlayer());
    },

    // Asks for a text, as the client does for room passwords. Resolves to the text or null.
    // { title, message, placeholder, inputType ("text" or "password"), submitText }
    prompt(options = {}) {
      return host.prompt(options);
    },

    // The room selected in the room list ({ id, data: { name, players, maxPlayers, password... } }).
    get selectedRoom() {
      return selectedRoom;
    },

    // A MediaStream with the game's sounds while in a room (for recording), or null.
    get gameAudio() {
      return (typeof gameAudio === "function" ? gameAudio() : gameAudio) ?? null;
    },

    // WebRTC transport stats of the current room: { transportRtt, packetLoss, choke } (null when
    // unknown), or null outside the desktop app.
    async getNetworkStats() {
      return typeof window !== "undefined" && typeof window.getHaxNetworkStats === "function"
        ? window.getHaxNetworkStats()
        : null;
    },

    // This window's game tab: { id, active }. Each tab runs its own copy of every plugin; use
    // "instanceChanged" to know when this one comes to the front (e.g. to show its state only once).
    get instance() {
      return { ...instance };
    },

    // The client's React (React, ReactDOM with createRoot, jsxRuntime) and split-screen helpers
    // (split: claimSplit, releaseSplit, useActiveSplit...), for plugins that draw panels with them.
    get ui() {
      return ui;
    },

    // Every plugin: list(), setEnabled(name, on), setVariable(name, variable, value),
    // run(name, variable) and subscribe(listener). See docs/plugins.md.
    get plugins() {
      return pluginsApi;
    },

    addOverlay(draw) {
      if (typeof draw !== "function") throw new Error("addOverlay: draw must be a function");
      const overlay = { plugin: name, draw };
      overlays.add(overlay);
      return track(() => overlays.delete(overlay));
    },
  };

  const dispose = () => {
    [...cleanups].forEach((remove) => remove());
    clearPlayerAvatars(name);
  };
  return { app, dispose };
}

function structuredCloneSafe(value) {
  try {
    return JSON.parse(JSON.stringify(value ?? {}));
  } catch {
    return {};
  }
}

// Starts a plugin's client part. Returns false (and logs) if it throws while starting.
export function startClientPlugin(name, clientFn, getVariables = () => ({})) {
  stopClientPlugin(name);
  const { app, dispose } = createApp(name, getVariables);
  let cleanup = null;
  try {
    cleanup = clientFn(app);
  } catch (error) {
    report(name, "client part failed to start", error);
    dispose();
    return false;
  }
  running.set(name, {
    clientFn,
    stop: () => {
      try {
        if (typeof cleanup === "function") cleanup();
      } catch (error) {
        report(name, "client part failed to stop", error);
      }
      dispose();
    },
  });
  return true;
}

export function stopClientPlugin(name) {
  const plugin = running.get(name);
  if (!plugin) return;
  running.delete(name);
  plugin.stop();
}

// Makes the running client parts match the enabled plugins of the registry.
export function syncClientPlugins(entries, isEnabled, getVariables) {
  pluginEntries = entries.filter((e) => e.kind === "plugin");
  pluginsChanged();
  const wanted = new Map(entries.filter((e) => e.client && !e.error && isEnabled(e)).map((e) => [e.name, e]));
  for (const name of [...running.keys()]) {
    if (!wanted.has(name)) stopClientPlugin(name);
  }
  for (const [name, entry] of wanted) {
    // A reloaded file brings a new client function: restart it so the new code runs.
    if (running.get(name)?.clientFn !== entry.client) startClientPlugin(name, entry.client, () => getVariables(entry));
  }
}
