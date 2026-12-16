// HUD: a customizable heads-up display over the game (score, timer, keystrokes, ping, FPS, system
// usage, match stats, radar, weather, music controls, short videos...), with a drag-and-drop editor,
// profiles and media shortcuts. It was part of the 1.3 client; here it is a plugin of the 2.0 one.
//
// Settings are kept in the plugin's data (app.data): { hud, hudProfiles, mediaShortcuts }. The first
// time, they are taken from the 1.3 settings of the account, if it had them.
//
// The room part only counts match stats (shots on target, goals and their scorers, win streaks,
// ball speed); the client part draws everything.

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import css from "./hud.css";
import { addStyle } from "../_shared/style.js";
import HudOverlay from "./HudOverlay.jsx";
import HudContent from "./HudContent.jsx";
import MediaShortcutsEditor from "./MediaShortcutsEditor.jsx";
import { cloneDefaultHud, importHud } from "./hudConfig.js";
import { useHudProfiles } from "./hudProfiles.js";
import useMediaShortcuts from "./useMediaShortcuts.js";
import HudPlugins from "./HudPlugins.jsx";
import { withCompat } from "../_shared/compat.js";
import { LAG_PING, pingText } from "./pingQuality.js";

// ---- Stores shared by the room part and the client part (one copy per game tab) ----

function createStore(initial) {
  let value = initial;
  const listeners = new Set();
  return {
    get: () => value,
    set(next) {
      value = typeof next === "function" ? next(value) : next;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
const useStore = (store) => useSyncExternalStore(store.subscribe, store.get, store.get);

const EMPTY_STATS = { shots: { red: 0, blue: 0 }, streak: { teamId: 0, count: 0 }, goals: [], ballSpeed: 0 };
const matchStats = createStore(EMPTY_STATS);
const handicap = createStore(0);
const editor = createStore(false); // the layout editor is open

// ---- Room part: match stats ----

function Hud(API) {
  const { AllowFlags, Plugin } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "hud", false, {
    version: "2.0",
    author: "EduMejorado",
    description: `A HUD over the game you lay out yourself: score, timer, keystrokes, ping, FPS, system usage, match stats, radar, weather, music and more.
Set it up in Settings > HUD; edit the layout with the HUD button in a game or /hud.`,
    allowFlags: AllowFlags.CreateRoom | AllowFlags.JoinRoom,
  });

  const that = this;
  let lastKicker = null; // who touched the ball last: the scorer of the next goal

  const playerInfo = (id) => {
    const player = that.room?.getPlayer?.(id);
    return { id, name: player?.name || `Player ${id}`, teamId: player?.team?.id };
  };

  this.onGameStart = () => {
    lastKicker = null;
    matchStats.set((current) => ({ ...current, shots: { red: 0, blue: 0 }, goals: [], ballSpeed: 0 }));
  };

  this.onGameEnd = (winningTeamId) => {
    matchStats.set((current) => ({
      ...current,
      streak: current.streak.teamId === winningTeamId
        ? { teamId: winningTeamId, count: current.streak.count + 1 }
        : { teamId: winningTeamId, count: 1 },
    }));
  };

  this.onTeamGoal = (teamId) => {
    const scorer = lastKicker;
    matchStats.set((current) => ({
      ...current,
      goals: [...current.goals, {
        id: `${Date.now()}-${current.goals.length}`,
        teamId,
        name: scorer?.name || "Unknown",
        ownGoal: Boolean(scorer?.teamId && scorer.teamId !== teamId),
      }].slice(-8),
    }));
  };

  this.onPlayerBallKick = (playerId) => {
    const room = that.room;
    const kicker = room?.getPlayer?.(playerId);
    const ball = room?.gameState?.physicsState?.discs?.[0];
    const speed = ball?.speed ? Math.hypot(ball.speed.x, ball.speed.y) * 60 : 0;
    lastKicker = playerInfo(playerId);
    let onTarget = false;
    if (ball?.speed && kicker?.team?.id) {
      const projected = { x: ball.pos.x + ball.speed.x * 240, y: ball.pos.y + ball.speed.y * 240 };
      // A goal object belongs to the team that defends it, so a shot aims at the other team's goal.
      const targetGoal = room.gameState?.stadium?.goals?.find((goal) => goal.team?.id && goal.team.id !== kicker.team.id);
      try { onTarget = Boolean(targetGoal?.check?.(ball.pos, projected)); } catch { onTarget = false; }
    }
    const side = kicker?.team?.id === 1 ? "red" : "blue";
    matchStats.set((current) => ({
      ...current,
      ballSpeed: speed,
      shots: onTarget ? { ...current.shots, [side]: current.shots[side] + 1 } : current.shots,
    }));
  };

  // Dribbled goals have no kick, so the last player who touched the ball (disc 0) counts too.
  this.onCollisionDiscVsDisc = (discId1, discPlayerId1, discId2, discPlayerId2) => {
    const playerId = discId1 === 0 ? discPlayerId2 : discId2 === 0 ? discPlayerId1 : null;
    if (playerId == null || lastKicker?.id === playerId) return;
    lastKicker = playerInfo(playerId);
  };

  this.onHandicapChange = (value) => handicap.set(Number(value) || 0);
}

// ---- Client part ----

const DATA_FIELDS = ["hud", "hudProfiles", "mediaShortcuts"];

// The plugin's settings, with what the 1.3 client kept in the account's settings as a start.
function readData(app) {
  const stored = app.data && typeof app.data === "object" ? app.data : null;
  const legacy = stored ? null : app.player ?? {};
  const source = stored ?? legacy;
  let hud;
  try {
    hud = source.hud ? importHud({ hud: source.hud }) : cloneDefaultHud();
  } catch {
    hud = cloneDefaultHud();
  }
  return { hud, hudProfiles: source.hudProfiles ?? null, mediaShortcuts: source.mediaShortcuts ?? null };
}

// The parts of the 1.3 client this plugin came from read and wrote player.hud, player.hudProfiles
// and player.mediaShortcuts with setPlayerField: give them the same shape over the plugin's data.
function createSettings(app) {
  const store = createStore(readData(app));
  const setField = (field, value) => {
    if (!DATA_FIELDS.includes(field)) return;
    store.set((current) => ({ ...current, [field]: value }));
    app.setData(store.get());
  };
  return { store, setField, reload: () => store.set(readData(app)) };
}

function useSettings(settings) {
  return useStore(settings.store);
}

// The player's settings that some widgets show (keys, extrapolation, location for the weather).
function usePlayer(app, playerStore) {
  return useStore(playerStore) ?? app.player ?? {};
}

function MediaShortcuts({ settings }) {
  const { mediaShortcuts } = useSettings(settings);
  useMediaShortcuts(mediaShortcuts);
  return null;
}

// Values of the room the overlay shows that change without an event of their own.
function useRoomName(app) {
  const [name, setName] = useState(() => app.room?.name ?? "");
  useEffect(() => {
    const timer = setInterval(() => setName(app.room?.name ?? ""), 1000);
    return () => clearInterval(timer);
  }, [app]);
  return name;
}

function GameHud({ app, settings, playerStore, latencyStore, languageStore }) {
  const data = useSettings(settings);
  const player = usePlayer(app, playerStore);
  const editing = useStore(editor);
  const stats = useStore(matchStats);
  const handicapValue = useStore(handicap);
  const latency = useStore(latencyStore);
  const language = useStore(languageStore);
  const roomName = useRoomName(app);
  const roomRef = useRef(app.room);
  roomRef.current = app.room;
  const profiles = useHudProfiles(data, settings.setField);
  if (!data.hud.enabled && !editing) return null;
  return (
    <HudOverlay
      profiles={profiles}
      mediaShortcuts={data.mediaShortcuts}
      hud={data.hud}
      onHudChange={(hud) => settings.setField("hud", hud)}
      editMode={editing}
      onCloseEditor={() => editor.set(false)}
      pluginsApi={app.plugins ?? null}
      roomRef={roomRef}
      roomName={roomName}
      latency={latency}
      language={language}
      handicap={handicapValue}
      extrapolation={player.extrapolation}
      keys={player.keys}
      geo={player.geo}
      matchStats={stats}
    />
  );
}

// A room to show in the editor while not in a game (from the room list).
function previewRoom(player) {
  const currentPlayer = {
    id: 1,
    name: player.name || "Player preview",
    avatar: player.avatar,
    avatarNumber: player.avatar || 1,
    ping: null,
    team: { id: 1 },
    disc: { pos: { x: -12, y: 0 } },
  };
  const players = [currentPlayer];
  return {
    currentPlayer,
    players,
    renderer: { fps: () => null, inputLag: () => null, renderTime: () => null },
    stadium: { name: "Map preview" },
    state: {
      teamColors: [
        null,
        { angle: 0, text: 0xFFFFFF, inner: [0xE56E56, 0xFFFFFF] },
        { angle: 64, text: 0xFFFFFF, inner: [0x5689E5, 0x1D3F78, 0xFFFFFF] },
      ],
    },
    gameState: {
      redScore: 2,
      blueScore: 1,
      timeElapsed: 95,
      stadium: { name: "Map preview" },
      players,
      physicsState: { discs: [{ pos: { x: 0, y: 0 }, radius: 10 }] },
    },
  };
}

const PREVIEW_STATS = { shots: { red: 4, blue: 2 }, streak: { teamId: 1, count: 2 }, goals: [], ballSpeed: 720 };

function StandaloneEditor({ app, settings, playerStore, languageStore }) {
  const data = useSettings(settings);
  const player = usePlayer(app, playerStore);
  const editing = useStore(editor);
  const roomRef = useRef(null);
  roomRef.current = previewRoom(player);
  const language = useStore(languageStore);
  const profiles = useHudProfiles(data, settings.setField);
  if (!editing) return null;
  return (
    <div className="hud-standalone-editor">
      <div className="hud-standalone-editor__field" aria-hidden="true" />
      <div className="hud-standalone-editor__note">Preview data · changes are saved to the active profile</div>
      <HudOverlay
        profiles={profiles}
        mediaShortcuts={data.mediaShortcuts}
        hud={data.hud}
        onHudChange={(hud) => settings.setField("hud", hud)}
        editMode
        onCloseEditor={() => editor.set(false)}
        pluginsApi={app.plugins ?? null}
        roomRef={roomRef}
        roomName="Room name preview"
        latency={null}
        language={language}
        handicap={0}
        extrapolation={player.extrapolation}
        keys={player.keys}
        geo={player.geo}
        matchStats={PREVIEW_STATS}
      />
    </div>
  );
}

function SettingsTab({ app, settings, close }) {
  const data = useSettings(settings);
  const canEdit = app.screen === "game" || app.screen === "roomList";
  return (
    <>
      <HudContent
        player={data}
        setPlayerField={settings.setField}
        onOpenEditor={canEdit ? () => { close(); editor.set(true); } : null}
      />
      <div className="hud-settings hud-settings--shortcuts">
        <MediaShortcutsEditor stored={data.mediaShortcuts} setPlayerField={settings.setField} />
      </div>
      {app.plugins && (
        // Every plugin, also those with no HUD element, with the HUD editor's controls.
        <div className="hud-settings hud-settings--plugins hud-editor-panel hud-editor-panel--inline">
          <HudPlugins api={app.plugins} detailed />
        </div>
      )}
    </>
  );
}

// Mounts a React tree in a plugin view's container; returns what unmounts it.
const mount = (container, element) => {
  const root = createRoot(container);
  root.render(element);
  // The client removes the container while it renders: unmount right after, not during it.
  return () => setTimeout(() => root.unmount(), 0);
};

Hud.client = function (app) {
  app = withCompat(app, "hud"); // the official client: panels, data and React of its own
  const removeStyle = addStyle("hud", css);
  const settings = createSettings(app);
  const playerStore = createStore(app.player);
  const latencyStore = createStore(null);
  const languageStore = createStore(app.language);
  let restoreScoreboard = null;
  let restoreClientHud = null;

  // While the HUD is on, it replaces the client's FPS/ping corner, and the default scoreboard
  // unless "Default scoreboard" is on (as in 1.3).
  const syncHiding = () => {
    const { hud } = settings.store.get();
    const hideScoreboard = hud.enabled && !hud.showDefaultScoreboard;
    if (hideScoreboard && !restoreScoreboard) restoreScoreboard = app.hideScoreboard();
    if (!hideScoreboard && restoreScoreboard) { restoreScoreboard(); restoreScoreboard = null; }
    if (hud.enabled && !restoreClientHud) restoreClientHud = app.hideHud();
    if (!hud.enabled && restoreClientHud) { restoreClientHud(); restoreClientHud = null; }
  };
  const unsubscribe = settings.store.subscribe(syncHiding);
  syncHiding();

  app.on("dataChanged", () => {
    playerStore.set(app.player);
    // Another account, or the plugin's data changed elsewhere.
    const stored = app.data;
    if (stored && JSON.stringify(stored) !== JSON.stringify(settings.store.get())) settings.reload();
  });
  // A negative ping is a lost packet: keep the last real value.
  app.on("ping", ({ ping }) => { if (Number.isFinite(ping) && ping >= 0) latencyStore.set(Math.round(ping)); });
  app.on("languageChanged", ({ language }) => languageStore.set(language));
  let isHost = false;
  app.on("roomJoined", ({ isHost: host }) => {
    // The host (and the sandbox) has no ping to anyone: 0, as in 1.3.
    isHost = !!host;
    latencyStore.set(isHost ? 0 : null);
    matchStats.set(EMPTY_STATS);
    handicap.set(0);
  });
  app.on("roomLeft", () => { isHost = false; latencyStore.set(null); });

  // Lag notice (an option of the Ping element): a chat line only you see once the ping has been
  // red for 2 s; it can fire again after 10 s out of the red.
  let redSince = null, warned = false, calmSince = null;
  const lagTimer = setInterval(() => {
    const { hud } = settings.store.get();
    const widget = hud?.widgets?.latency;
    const ping = latencyStore.get();
    const watching = app.room && !isHost && hud?.enabled && widget?.visible && widget.options?.lagNotice !== false;
    if (!watching || !Number.isFinite(ping)) { redSince = null; return; }
    const now = Date.now();
    if (ping > LAG_PING) {
      calmSince = null;
      redSince ??= now;
      if (!warned && now - redSince >= 2000) {
        warned = true;
        app.notice(pingText(languageStore.get()).lag(ping));
      }
    } else {
      redSince = null;
      if (warned && now - (calmSince ??= now) >= 10000) { warned = false; calmSince = null; }
    }
  }, 500);
  app.on("screenChanged", ({ screen }) => {
    if (screen !== "game" && screen !== "roomList") editor.set(false);
  });

  // Keep 1.3 settings: saved as the plugin's data the first time it runs.
  if (!app.data) app.setData(settings.store.get());

  app.addPanel({ id: "overlay", place: "game", render: (container) => mount(container, <GameHud app={app} settings={settings} playerStore={playerStore} latencyStore={latencyStore} languageStore={languageStore} />) });
  app.addPanel({ id: "editor", place: "roomList", render: (container) => mount(container, <StandaloneEditor app={app} settings={settings} playerStore={playerStore} languageStore={languageStore} />) });
  app.addPanel({ id: "shortcuts", place: "app", render: (container) => mount(container, <MediaShortcuts settings={settings} />) });
  app.addSettingsTab({ id: "hud", label: "HUD", render: (container, { close }) => mount(container, <SettingsTab app={app} settings={settings} close={close} />) });
  app.addButton({ place: "game", label: "HUD", icon: "popup", iconOnly: true, title: "HUD: edit the layout [/hud]", onClick: () => editor.set(true) });
  app.addButton({ place: "roomList", label: "HUD", icon: "popup", title: "Edit the HUD layout", onClick: () => editor.set(true) });
  app.addChatCommand("hud", () => editor.set(true), { description: "Edit the HUD layout" });

  return () => {
    clearInterval(lagTimer);
    unsubscribe();
    editor.set(false);
    restoreScoreboard?.();
    restoreClientHud?.();
    removeStyle();
    app.disposeCompat?.();
  };
};

export default Hud;
