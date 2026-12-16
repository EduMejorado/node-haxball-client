import React, { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { PING_LEVEL_COLORS, connectionLevel, pingLevel, pingText } from "./pingQuality.js";
import SensitiveInput from "../_shared/SensitiveInput.jsx";
import { HUD_WIDGET_DEFINITIONS, updateHudWidgets } from "./hudConfig.js";
import { useHudValue } from "./hudStore.js";
import useHudTelemetry from "./useHudTelemetry.js";
import useMusicNowPlaying, { isLocalMusicProvider, musicProvider } from "./useMusicNowPlaying.js";
import HudElementPicker from "./HudElementPicker.jsx";
import { OptionToggle, RangeNumber } from "./HudControls.jsx";
import HudPlugins from "./HudPlugins.jsx";
import HudAllStyle from "./HudAllStyle.jsx";
import RadarWidget from "./HudRadar.jsx";
import ShortVideosWidget from "./HudShortVideos.jsx";
import { SHORT_VIDEO_PROVIDERS } from "./shortVideos.js";
import HudProfileBar from "./HudProfileBar.jsx";
import { hudFromSnapshot } from "./hudProfiles.js";
import { connectSpotify, SPOTIFY_REDIRECT_URI } from "./spotify.js";
import { formatShortcut, isMediaControlSupported, MEDIA_ACTIONS, SHORTS_ACTIONS, mediaShortcuts, musicButtonGroups, sendMediaCommand, setMediaTarget, subscribeMediaFeedback, subscribeSearchRequests } from "./mediaControl.js";
import { openSpotifySearch, pickSearchService, playYouTubeMusic, searchYouTubeMusic } from "./musicSearch.js";

/*
 * Performance notes
 * -----------------
 * The HUD sits on top of the game canvas, so every React commit here competes with the render
 * loop for the main thread. To keep it cheap:
 *  - live values come from an external store (useHudTelemetry) and each widget subscribes only to
 *    the keys it shows; nothing re-renders the whole overlay on a telemetry tick;
 *  - keystrokes toggle CSS classes on the key elements directly (no React state, auto-repeat ignored);
 *  - widget frames are memoized and only re-render when their own config changes;
 *  - group backgrounds are measured only for grouped widgets and only committed when they move;
 *  - drag previews are throttled to one update per animation frame.
 */

const WEATHER_REFRESH_MS = 15 * 60 * 1000;
const SNAP_POINTS = [0, 25, 50, 75, 96];
const WIDGET_IDS = Object.keys(HUD_WIDGET_DEFINITIONS);

const weatherIcons = { 0: "☀", 1: "🌤", 2: "⛅", 3: "☁", 45: "🌫", 48: "🌫", 51: "🌦", 53: "🌦", 55: "🌧", 61: "🌧", 63: "🌧", 65: "🌧", 71: "🌨", 73: "🌨", 75: "❄", 80: "🌦", 81: "🌧", 82: "⛈", 95: "⛈", 96: "⛈", 99: "⛈" };

function colorWithOpacity(hex, opacity) {
  const value = String(hex || "#111619").replace("#", "");
  const full = value.length === 3 ? value.split("").map((item) => item + item).join("") : value.padEnd(6, "0");
  const number = Number.parseInt(full, 16);
  return `rgba(${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}, ${opacity})`;
}

function formatKey(code, fallback) {
  if (!code) return fallback;
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  return ({ ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", Space: "SPACE" })[code] || (code.startsWith("Mouse") ? `M${Number(code.slice(5)) + 1}` : code.replace("Left", "").replace("Right", "").toUpperCase());
}

const fixed = (value, digits = 0) => Number.isFinite(value) ? value.toFixed(digits) : "N/D";

function formatMatchTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

function Metric({ label, value, suffix = "" }) { return <span><small>{label}</small><strong>{value == null ? "N/D" : `${value}${suffix}`}</strong></span>; }

/* ------------------------------------------------------------------ widgets */

const KEY_ACTIONS = ["up", "left", "down", "right", "kick"];

const KeystrokesWidget = memo(function KeystrokesWidget({ keys, options = {} }) {
  const keyRefs = useRef({});
  const layout = options.layout || "classic";
  const showKick = options.showKick !== false;
  const configuredKickKeys = keys?.kick || [];
  const displayedKickKey = configuredKickKeys.includes(options.kickKey) ? options.kickKey : configuredKickKeys[0];

  useEffect(() => {
    // code -> actions it triggers; pressed codes per action. DOM classes are toggled directly so
    // a key press never goes through React.
    const actionsByCode = new Map();
    KEY_ACTIONS.forEach((action) => (keys?.[action] || []).forEach((code) => {
      if (!actionsByCode.has(code)) actionsByCode.set(code, []);
      actionsByCode.get(code).push(action);
    }));
    const pressed = Object.fromEntries(KEY_ACTIONS.map((action) => [action, new Set()]));
    const render = (action) => keyRefs.current[action]?.classList.toggle("active", pressed[action].size > 0);
    const change = (code, active) => {
      const actions = actionsByCode.get(code);
      if (!actions) return;
      actions.forEach((action) => {
        const set = pressed[action];
        const had = set.has(code);
        if (active === had) return;
        if (active) set.add(code); else set.delete(code);
        render(action);
      });
    };
    const down = (event) => { if (!event.repeat) change(event.code, true); };
    const up = (event) => change(event.code, false);
    const mouseDown = (event) => change(`Mouse${event.button}`, true);
    const mouseUp = (event) => change(`Mouse${event.button}`, false);
    const reset = () => KEY_ACTIONS.forEach((action) => { pressed[action].clear(); render(action); });
    reset();
    window.addEventListener("keydown", down); window.addEventListener("keyup", up);
    window.addEventListener("mousedown", mouseDown); window.addEventListener("mouseup", mouseUp); window.addEventListener("blur", reset);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("mousedown", mouseDown); window.removeEventListener("mouseup", mouseUp); window.removeEventListener("blur", reset); };
  }, [keys, layout, showKick]);

  const key = (action, fallback, wide = false, displayedCode) => <span ref={(element) => { keyRefs.current[action] = element; }} className={`hud-key${wide ? " hud-key--wide" : ""}`}>{formatKey(displayedCode || keys?.[action]?.[0], fallback)}</span>;
  const style = { "--hud-key-size": `${options.keySize || 25}px`, "--hud-key-active": options.pressedColor || "#8ed2ab" };
  if (layout === "horizontal") return <div className="hud-keystrokes hud-keystrokes--horizontal" style={style}>{key("up", "W")}{key("left", "A")}{key("down", "S")}{key("right", "D")}{showKick && key("kick", "X", true, displayedKickKey)}</div>;
  return <div className="hud-keystrokes" style={style}><div>{key("up", "W")}</div><div>{key("left", "A")}{key("down", "S")}{key("right", "D")}</div>{showKick && <div>{key("kick", "X", true, displayedKickKey)}</div>}</div>;
});

const TeamShirtCanvas = memo(function TeamShirtCanvas({ palette, team }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!context) return;
    const colors = palette?.colors?.length ? palette.colors : [team === "red" ? "#E56E56" : "#5689E5"];
    context.clearRect(0, 0, 36, 36);
    context.save();
    context.beginPath(); context.arc(18, 18, 15, 0, Math.PI * 2); context.clip();
    context.translate(18, 18); context.rotate((Math.PI * (palette?.angle || 0)) / 128); context.translate(-18, -18);
    const stripeWidth = 48 / colors.length;
    colors.forEach((color, index) => { context.fillStyle = color; context.fillRect(-6 + stripeWidth * index, -6, stripeWidth + 1, 48); });
    context.restore();
    context.beginPath(); context.arc(18, 18, 15, 0, Math.PI * 2); context.strokeStyle = "rgba(255,255,255,.7)"; context.lineWidth = 1.5; context.stroke();
    context.fillStyle = palette?.text || "#FFFFFF"; context.font = "800 10px Open Sans, sans-serif"; context.textAlign = "center"; context.textBaseline = "middle"; context.fillText(team === "red" ? "R" : "B", 18, 18);
  }, [palette, team]);
  return <canvas ref={canvasRef} className="hud-shirt-canvas" width="36" height="36" aria-label={`${team} shirt preview`} />;
});

function TeamColorsWidget({ store }) {
  const teamColors = useHudValue(store, "teamColors");
  return <div className="hud-team-colors">{["red", "blue"].map((team) => <div key={team} className="hud-team-palette"><TeamShirtCanvas team={team} palette={teamColors[team]} /><span><strong>{team.toUpperCase()}</strong><small>{teamColors[team].colors.join(" / ")}</small></span></div>)}</div>;
}

function NickWidget({ store }) {
  const name = useHudValue(store, "playerName");
  return <><span className="hud-widget__label">NICK</span><strong>{name || "--"}</strong></>;
}

function AvatarWidget({ store }) {
  const avatar = useHudValue(store, "playerAvatar");
  return <><span className="hud-avatar">{avatar || "?"}</span><strong>Avatar</strong></>;
}

function MapWidget({ store }) {
  const map = useHudValue(store, "map");
  return <><span className="hud-widget__label">MAP</span><strong>{map}</strong></>;
}

// Your ping as the other metrics show values (small label + bold value). Optional, all off by
// default: value colored green / yellow / orange / red, status in words, signal bars in place of
// the number, overall connection quality, and the technical numbers on hover.
function LatencyWidget({ store, options = {}, language, detailsUp }) {
  const latency = useHudValue(store, "latency");
  const playerPing = useHudValue(store, "playerPing");
  const transportPing = useHudValue(store, "transportPing");
  const jitter = useHudValue(store, "jitter");
  const packetLoss = useHudValue(store, "packetLoss");
  const isHost = useHudValue(store, "isHost");
  const text = pingText(language);
  const ping = isHost ? 0 : latency ?? playerPing;
  const level = isHost ? 0 : pingLevel(ping);
  const colored = options.showColors === true;
  const color = !colored || level == null ? undefined : PING_LEVEL_COLORS[level];
  const quality = isHost ? 0 : connectionLevel({ ping, jitter, packetLoss });
  const ms = (value, digits = 0) => Number.isFinite(value) ? `${value.toFixed(digits)} ms` : text.na;
  const value = isHost ? text.host
    : options.showBars === true
      ? <span className="hud-ping__bars" aria-label={Number.isFinite(ping) ? `${ping} ms` : text.na}>{[0, 1, 2, 3].map((bar) => <i key={bar} style={level != null && bar < 4 - level ? { background: color || "currentColor" } : undefined} />)}</span>
      : Number.isFinite(ping) ? `${ping} ms` : "N/D";
  return <>
    <span><small>PING</small><strong style={{ color }}>{value}</strong></span>
    {options.showStatus === true && !isHost && level != null && <span><small>{text.status}</small><strong style={{ color }}>{text.levels[level]}</strong></span>}
    {options.showQuality === true && quality != null && <span><small>{text.connection}</small><strong style={{ color: colored ? PING_LEVEL_COLORS[quality] : undefined }}>{text.levels[quality]}</strong></span>}
    {options.showDetails === true && <div className={`hud-ping__details${detailsUp ? " hud-ping__details--up" : ""}`}>
      {isHost
        ? <span>{text.hostNote}</span>
        : <>
          <span><small>{text.ping}</small><b>{ms(latency)}</b></span>
          <span><small>{text.players}</small><b>{ms(playerPing)}</b></span>
          <span><small>{text.transport}</small><b>{ms(transportPing)}</b></span>
          <span><small>{text.jitter}</small><b>{ms(jitter, 1)}</b></span>
          <span><small>{text.loss}</small><b>{Number.isFinite(packetLoss) ? `${packetLoss.toFixed(1)}%` : text.na}</b></span>
        </>}
    </div>}
  </>;
}

function NetworkWidget({ store }) {
  const packetLoss = useHudValue(store, "packetLoss");
  const choke = useHudValue(store, "choke");
  const jitter = useHudValue(store, "jitter");
  return <><Metric label="LOSS" value={fixed(packetLoss, 1)} suffix="%" /><Metric label="CHOKE" value={fixed(choke, 1)} suffix="%" /><Metric label="JITTER" value={fixed(jitter, 1)} suffix=" ms" /></>;
}

function FpsWidget({ store }) { return <Metric label="FPS" value={useHudValue(store, "fps")} />; }
function InputLagWidget({ store }) { return <Metric label="INPUT" value={fixed(useHudValue(store, "inputLag"), 1)} suffix=" ms" />; }
function RenderWidget({ store }) { return <Metric label="RENDER" value={fixed(useHudValue(store, "renderTime"), 2)} suffix=" ms" />; }

const SYSTEM_LABELS = { cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "APP", vram: "VRAM", temperature: "TEMP", battery: "BAT" };
const SYSTEM_SUFFIX = { cpu: "%", gpu: "%", memory: "%", processMemory: " MB", vram: " MB", temperature: "°C", battery: "%" };

function SystemMetric({ store, id, showUnavailable }) {
  const value = useHudValue(store, id);
  if (!showUnavailable && value == null) return null;
  return <Metric label={SYSTEM_LABELS[id]} value={value == null ? null : Math.round(value)} suffix={SYSTEM_SUFFIX[id]} />;
}

function SystemWidget({ store, enabled, options = {} }) {
  const metrics = Object.keys(SYSTEM_LABELS).filter((id) => enabled?.[id]);
  return <div className={`hud-system${options.layout === "grid" ? " hud-system--grid" : ""}`}>{options.showTitle !== false && <strong className="hud-system__title">SYSTEM</strong>}{metrics.map((id) => <SystemMetric key={id} store={store} id={id} showUnavailable={options.showUnavailable !== false} />)}</div>;
}

function MatchWidget({ store }) {
  const red = useHudValue(store, "matchRed");
  const blue = useHudValue(store, "matchBlue");
  const time = useHudValue(store, "matchTime");
  return <><strong className="hud-match-red">{red}</strong><span>—</span><strong className="hud-match-blue">{blue}</strong><span>{formatMatchTime(time)}</span></>;
}

function PossessionWidget({ store }) {
  const red = useHudValue(store, "possessionRed");
  const blue = useHudValue(store, "possessionBlue");
  return <><Metric label="RED POS" value={red} suffix="%" /><Metric label="BLUE POS" value={blue} suffix="%" /></>;
}

function ClockWidget() {
  const format = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const [time, setTime] = useState(format);
  // Same string => React bails out, so this only commits once per minute.
  useEffect(() => { const interval = setInterval(() => setTime(format()), 1000); return () => clearInterval(interval); }, []);
  return <><span className="hud-widget__icon">◷</span><strong>{time}</strong></>;
}

function useWeather(geo, enabled) {
  const [weather, setWeather] = useState(null);
  useEffect(() => {
    if (!enabled) return undefined;
    const latitude = Number(geo?.lat); const longitude = Number(geo?.lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) { setWeather({ error: "No location" }); return undefined; }
    let cancelled = false;
    const load = async () => {
      try {
        const params = new URLSearchParams({ latitude: String(latitude), longitude: String(longitude), current: "temperature_2m,weather_code", timezone: "auto" });
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
        const result = await response.json();
        if (!cancelled) setWeather(result.current || { error: "Unavailable" });
      } catch { if (!cancelled) setWeather({ error: "Unavailable" }); }
    };
    load(); const interval = setInterval(load, WEATHER_REFRESH_MS);
    return () => { cancelled = true; clearInterval(interval); };
  }, [enabled, geo?.lat, geo?.lon]);
  return weather;
}

function WeatherWidget({ geo }) {
  const weather = useWeather(geo, true);
  return weather?.temperature_2m != null
    ? <><span>{weatherIcons[weather.weather_code] || "🌡"}</span><strong>{Math.round(weather.temperature_2m)}°C</strong></>
    : <><span>🌡</span><strong>{weather?.error || "Loading"}</strong></>;
}

const MEDIA_SUPPORTED = isMediaControlSupported();
const MEDIA_ERRORS = { "no-player": "No player open", "no-audio": "App is silent", timeout: "No answer", unsupported: "Windows only", blocked: "PowerShell blocked", failed: "Failed" };
const MEDIA_FEEDBACK_MS = 1600;

// Buttons must not take focus (Space would press them) or reach the game's mouse handlers.
const stopPointer = (event) => { event.preventDefault(); event.stopPropagation(); };

const SEARCH_SERVICES = { youtube: "YouTube Music", spotify: "Spotify" };

// Typing here must not move the player, open the chat or trigger shortcuts.
const keepKeysHere = (event) => event.stopPropagation();

function MusicSearch({ app, onClose }) {
  const [query, setQuery] = useState("");
  const [service, setService] = useState(null); // youtube | spotify | youtube-setup
  const [state, setState] = useState({ status: "idle", results: [], searched: "" });
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current?.focus();
    let cancelled = false;
    pickSearchService(app).then((picked) => { if (!cancelled) setService(picked); });
    return () => { cancelled = true; };
  }, [app]);
  const close = () => {
    onClose();
    document.querySelector("canvas")?.focus();
  };
  const play = async (result) => {
    setState((current) => ({ ...current, status: "playing" }));
    try { await playYouTubeMusic(result.videoId); close(); }
    catch (error) { setState((current) => ({ ...current, status: "error", error: error.message })); }
  };
  const run = async () => {
    const text = query.trim();
    if (!text || !service) return;
    if (service === "spotify") { openSpotifySearch(text); close(); return; }
    if (service === "youtube-setup") return;
    if (state.status === "done" && state.searched === text && state.results[index]) { play(state.results[index]); return; }
    setState({ status: "loading", results: [], searched: text });
    try {
      const results = await searchYouTubeMusic(text);
      setState({ status: results.length ? "done" : "empty", results, searched: text });
      setIndex(0);
    } catch (error) {
      setState({ status: "error", results: [], searched: text, error: error.code === "offline" ? "YouTube Music API is not running" : error.message });
    }
  };
  const onKeyDown = (event) => {
    event.stopPropagation();
    if (event.key === "Escape") { event.preventDefault(); close(); }
    else if (event.key === "Enter") { event.preventDefault(); run(); }
    else if (event.key === "ArrowDown" && state.results.length) { event.preventDefault(); setIndex((value) => (value + 1) % state.results.length); }
    else if (event.key === "ArrowUp" && state.results.length) { event.preventDefault(); setIndex((value) => (value - 1 + state.results.length) % state.results.length); }
  };
  const switchTo = (next) => { setService(next === "youtube" ? "youtube" : "spotify"); setState({ status: "idle", results: [], searched: "" }); inputRef.current?.focus(); };
  const youtube = service === "youtube" || service === "youtube-setup";
  return <div className="hud-music-search" onMouseDown={keepKeysHere} onMouseUp={keepKeysHere} onPointerDown={keepKeysHere}>
    <div className="hud-music-search__services">
      {Object.entries(SEARCH_SERVICES).map(([id, label]) => <button key={id} type="button" className={(id === "youtube" ? youtube : service === id) ? "active" : ""} onMouseDown={(event) => event.preventDefault()} onClick={() => switchTo(id)}>{label}</button>)}
      <button type="button" className="hud-music-search__close" title="Close (Esc)" onMouseDown={(event) => event.preventDefault()} onClick={close}>✕</button>
    </div>
    <input ref={inputRef} value={query} placeholder={service === "spotify" ? "Search in Spotify… (Enter)" : "Search a song… (Enter)"} spellCheck={false} autoComplete="off"
      onChange={(event) => setQuery(event.target.value)} onKeyDown={onKeyDown} onKeyUp={keepKeysHere} />
    {service === "youtube-setup" && <p>Turn on the API Server plugin in YouTube Music (Plugins → API Server), then search again. The first search asks you to allow this app there.</p>}
    {service === "spotify" && <p>Spotify Free has no search API: Enter opens the search in the Spotify app.</p>}
    {state.status === "loading" && <p>Searching…</p>}
    {state.status === "playing" && <p>Starting…</p>}
    {state.status === "empty" && <p>No songs found</p>}
    {state.status === "error" && <p className="hud-music-search__error">{state.error}</p>}
    {state.results.length > 0 && <div className="hud-music-search__results">
      {state.results.map((result, position) => <button key={result.videoId} type="button" className={position === index ? "active" : ""}
        onMouseDown={(event) => event.preventDefault()} onMouseEnter={() => setIndex(position)} onClick={() => play(result)}>
        {result.artwork ? <img src={result.artwork} alt="" /> : <span className="hud-music-search__art">♫</span>}
        <span><strong>{result.title}</strong><small>{[result.artist, result.detail].filter(Boolean).join(" • ")}</small></span>
      </button>)}
    </div>}
  </div>;
}

// Always mounted: hidden buttons only hide the clicks, the shortcuts (search included) keep working
// and their result shows briefly in the widget.
function MusicControls({ app, playing, shortcuts, groups }) {
  const [searching, setSearching] = useState(false);
  useEffect(() => subscribeSearchRequests(() => setSearching(true)), []);
  const [audio, setAudio] = useState(null); // { volume, muted }
  const [notice, setNotice] = useState("");
  const volumeShownRef = useRef(groups.volume); volumeShownRef.current = groups.volume;
  useEffect(() => {
    setAudio(null);
    if (!groups.volume) return undefined;
    let cancelled = false;
    sendMediaCommand("status", app).then((result) => { if (!cancelled && result.ok) setAudio({ volume: result.volume, muted: result.muted }); });
    return () => { cancelled = true; };
  }, [app, groups.volume]);
  useEffect(() => {
    let timer;
    const unsubscribe = subscribeMediaFeedback((result) => {
      clearTimeout(timer);
      if (result.ok && result.volume != null) setAudio({ volume: result.volume, muted: result.muted });
      const text = !result.ok ? MEDIA_ERRORS[result.error] || "Failed"
        : result.volume != null && !volumeShownRef.current ? (result.muted ? "Music muted" : `Music ${result.volume}%`) : "";
      setNotice(text);
      if (text) timer = setTimeout(() => setNotice(""), MEDIA_FEEDBACK_MS);
    });
    return () => { unsubscribe(); clearTimeout(timer); };
  }, []);
  const hint = (action) => { const keys = shortcuts?.[action]; return keys?.length ? ` (${formatShortcut(keys[0])})` : ""; };
  const button = (action, label, icon, extra = "") => <button type="button" className={`hud-music__control${extra}`} title={`${label}${hint(action)}`} aria-label={label}
    onMouseDown={stopPointer} onMouseUp={stopPointer} onPointerDown={stopPointer} onClick={(event) => { event.stopPropagation(); sendMediaCommand(action, app); }}>{icon}</button>;
  const muted = audio?.muted;
  const status = notice || (groups.volume && audio ? (muted ? "Muted" : `${audio.volume}%`) : "");
  const showRow = groups.player || groups.volume || groups.search || Boolean(status);
  return <>{showRow && <div className="hud-music__controls">
    {groups.player && <>
      {button("previous", "Previous track", "⏮")}
      {button("toggle", playing ? "Pause" : "Play", playing ? "⏸" : "▶", " hud-music__control--main")}
      {button("next", "Next track", "⏭")}
    </>}
    {groups.player && groups.volume && <span className="hud-music__divider" />}
    {groups.volume && <>
      {button("volumeDown", "Music volume down", "−")}
      {button("mute", muted ? "Unmute music" : "Mute music", muted ? "🔇" : "🔊", muted ? " active" : "")}
      {button("volumeUp", "Music volume up", "+")}
    </>}
    {status && <span className="hud-music__volume">{status}</span>}
    {groups.search && <>
      {(groups.player || groups.volume) && <span className="hud-music__divider" />}
      <button type="button" className={`hud-music__control hud-music__control--search${searching ? " active" : ""}`} title={`Search song${hint("search")}`} aria-label="Search song"
        onMouseDown={stopPointer} onMouseUp={stopPointer} onPointerDown={stopPointer} onClick={(event) => { event.stopPropagation(); setSearching((value) => !value); }}>⌕</button>
    </>}
  </div>}{searching && <MusicSearch app={app} onClose={() => setSearching(false)} />}</>;
}

// First one is the default: the look the widget always had.
const MUSIC_DESIGNS = [
  ["classic", "Classic"],
  ["compact", "Compact (one line)"],
  ["card", "Card (big cover)"],
  ["wide", "Wide (cover beside buttons)"],
  ["vinyl", "Vinyl (spinning cover)"],
  ["pill", "Pill (rounded)"],
  ["neon", "Neon (glow)"],
  ["equalizer", "Equalizer (moving bars)"],
  ["minimal", "Minimal (text only)"],
];
const MUSIC_COVER_BACKGROUNDS = [["off", "Off"], ["blur", "Blurred cover"], ["color", "Cover color"]];
const MUSIC_ARTWORK_SHAPES = [["auto", "Design default"], ["square", "Square"], ["rounded", "Rounded"], ["circle", "Circle"]];
const ARTWORK_RADIUS = { square: "0", rounded: "8px", circle: "50%" };
const musicDesign = (options) => (MUSIC_DESIGNS.some(([id]) => id === options.design) ? options.design : "classic");

// Average color of the cover, darkened so text stays readable. Covers from sites without CORS
// cannot be read by a canvas; those simply get no color.
const coverColorCache = new Map();
function useCoverColor(url, enabled) {
  const [color, setColor] = useState(() => (url && coverColorCache.get(url)) || "");
  useEffect(() => {
    if (!enabled || !url) { setColor(""); return undefined; }
    if (coverColorCache.has(url)) { setColor(coverColorCache.get(url)); return undefined; }
    let cancelled = false;
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      let result = "";
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 16;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        context.drawImage(image, 0, 0, 16, 16);
        const data = context.getImageData(0, 0, 16, 16).data;
        let r = 0, g = 0, b = 0, n = 0;
        for (let i = 0; i < data.length; i += 4) { if (data[i + 3] < 128) continue; r += data[i]; g += data[i + 1]; b += data[i + 2]; n++; }
        if (n) {
          const scale = Math.min(1, 150 / Math.max(1, r / n, g / n, b / n));
          result = `rgb(${Math.round((r / n) * scale)}, ${Math.round((g / n) * scale)}, ${Math.round((b / n) * scale)})`;
        }
      } catch { result = ""; }
      coverColorCache.set(url, result);
      if (!cancelled) setColor(result);
    };
    image.onerror = () => { coverColorCache.set(url, ""); if (!cancelled) setColor(""); };
    image.src = url;
    return () => { cancelled = true; };
  }, [url, enabled]);
  return enabled ? color : "";
}

// Text that scrolls when it does not fit, and is cut with "…" otherwise.
function MusicText({ as = "span", text, scroll }) {
  const ref = useRef(null);
  const [overflow, setOverflow] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!scroll || !element) { setOverflow(0); return undefined; }
    const measure = () => {
      const inner = element.firstElementChild;
      setOverflow(inner ? Math.max(0, Math.ceil(inner.getBoundingClientRect().width / (element.getBoundingClientRect().width / element.clientWidth || 1)) - element.clientWidth) : 0);
    };
    measure();
    if (typeof ResizeObserver !== "function") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [scroll, text]);
  const moving = scroll && overflow > 2;
  return React.createElement(as, {
    ref, title: text, className: moving ? "hud-music__marquee" : undefined,
    style: moving ? { "--hud-marquee-shift": `-${overflow}px`, "--hud-marquee-time": `${Math.max(4, overflow / 18 + 3)}s` } : undefined,
  }, <span>{text}</span>);
}

function MusicWidget({ options = {}, onOptionsChange, mediaShortcuts: shortcuts }) {
  const music = useMusicNowPlaying(options, true, onOptionsChange);
  const track = music.track;
  const local = isLocalMusicProvider(musicProvider(options));
  const app = local ? track?.app || "" : "";
  const groups = musicButtonGroups(options);
  const controls = MEDIA_SUPPORTED;
  // Shortcuts control the player this widget shows.
  useEffect(() => { setMediaTarget(app); }, [app]);
  useEffect(() => () => setMediaTarget(""), []);
  const showTrack = track && (track.nowPlaying || track.paused || options.showLastPlayed !== false);
  const controlBar = controls && <MusicControls app={app} playing={Boolean(track?.nowPlaying)} shortcuts={shortcuts} groups={groups} />;
  // Design picks the look; the accent (play/pause, ♫) follows the text color unless one is set.
  const design = musicDesign(options);
  const coverBackground = MUSIC_COVER_BACKGROUNDS.some(([id]) => id === options.coverBackground) ? options.coverBackground : "off";
  const artwork = showTrack ? track.artwork : "";
  const coverColor = useCoverColor(artwork, coverBackground === "color");
  const scroll = options.scrollText === true;
  const wrapClass = `hud-music-wrap hud-music-wrap--${design}${track?.nowPlaying ? " hud-music-wrap--playing" : ""}${coverBackground !== "off" && artwork ? ` hud-music-wrap--cover-${coverBackground}` : ""}${options.animateInGame === true ? " hud-music-wrap--animated" : ""}`;
  const wrapStyle = {};
  if (options.accentColor) wrapStyle["--hud-music-accent"] = options.accentColor;
  if (coverBackground === "blur" && artwork) wrapStyle["--hud-music-cover"] = `url("${String(artwork).replace(/["\\]/g, "\\$&")}")`;
  if (coverBackground === "color" && coverColor) wrapStyle["--hud-music-cover-color"] = coverColor;
  const artworkStyle = {};
  if (options.artworkSize && design !== "card") Object.assign(artworkStyle, { width: options.artworkSize, height: options.artworkSize, flexBasis: options.artworkSize, fontSize: Math.round(options.artworkSize * .45) });
  if (ARTWORK_RADIUS[options.artworkShape]) artworkStyle.borderRadius = ARTWORK_RADIUS[options.artworkShape];
  const label = options.showLabel !== false;
  const bars = design === "equalizer" && <span className="hud-music__eq" aria-hidden="true"><i /><i /><i /><i /></span>;
  if (!showTrack) return <div className={wrapClass} style={wrapStyle}><div className="hud-music hud-music--empty"><span className="hud-music__note">♫</span><span>{label && <small>MUSIC</small>}<strong>{music.message}</strong></span></div>{controlBar}</div>;
  return <div className={wrapClass} style={wrapStyle}><div className="hud-music">
    {options.showArtwork !== false && (track.artwork ? <img className="hud-music__artwork" src={track.artwork} alt="" style={artworkStyle} /> : <span className="hud-music__artwork hud-music__artwork--placeholder" style={artworkStyle}>♫</span>)}
    <span className="hud-music__copy">
      {(label || bars) && <small>{bars}{label && (track.nowPlaying ? "NOW PLAYING" : track.paused ? "PAUSED" : "LAST PLAYED")}</small>}
      <MusicText as="strong" text={track.title} scroll={scroll} />
      <MusicText text={track.artist} scroll={scroll} />
      {options.showAlbum !== false && track.album && <MusicText as="em" text={track.album} scroll={scroll} />}
    </span>
  </div>{controlBar}</div>;
}

function renderWidgetContent(id, widget, context) {
  const { store, stats } = context;
  switch (id) {
    case "keystrokes": return <KeystrokesWidget keys={context.keys} options={widget.options} />;
    case "nick": return <NickWidget store={store} />;
    case "avatar": return <AvatarWidget store={store} />;
    case "room": return <><span className="hud-widget__label">ROOM</span><strong>{context.roomName || "--"}</strong></>;
    case "map": return <MapWidget store={store} />;
    case "teamColors": return <TeamColorsWidget store={store} />;
    case "latency": return <LatencyWidget store={store} options={widget.options} language={context.language} detailsUp={widget.y > 60} />;
    case "network": return <NetworkWidget store={store} />;
    case "extrapolation": return <Metric label="EXTRAP" value={context.extrapolation ?? 0} suffix=" ms" />;
    case "handicap": return <Metric label="HANDICAP" value={context.handicap ?? 0} suffix=" ms" />;
    case "fps": return <FpsWidget store={store} />;
    case "inputLag": return <InputLagWidget store={store} />;
    case "render": return <RenderWidget store={store} />;
    case "system": return <SystemWidget store={store} enabled={context.systemMetrics} options={widget.options} />;
    case "match": return <MatchWidget store={store} />;
    case "possession": return <PossessionWidget store={store} />;
    case "shots": return <><Metric label="RED SHOTS" value={stats.shots.red} /><Metric label="BLUE SHOTS" value={stats.shots.blue} /></>;
    case "streak": return <><span className="hud-widget__label">STREAK</span><strong className={stats.streak.teamId === 1 ? "hud-match-red" : "hud-match-blue"}>{stats.streak.count ? `${stats.streak.teamId === 1 ? "RED" : "BLUE"} ×${stats.streak.count}` : "--"}</strong></>;
    case "goalFeed": return <div className="hud-goal-feed"><strong>GOALS</strong>{stats.goals.length ? stats.goals.slice(-4).reverse().map((goal) => <span key={goal.id} className={goal.teamId === 1 ? "hud-match-red" : "hud-match-blue"}>{goal.name}{goal.ownGoal ? " (OG)" : ""}</span>) : <span>--</span>}</div>;
    case "ballSpeed": return <Metric label="BALL SPEED" value={Math.round(stats.ballSpeed || 0)} suffix=" px/s" />;
    case "clock": return <ClockWidget />;
    case "weather": return <WeatherWidget geo={context.geo} />;
    case "shorts": return <ShortVideosWidget options={widget.options} onOptionsChange={context.updateShortsOptions} />;
    case "radar": return <RadarWidget store={store} roomRef={context.roomRef} options={widget.options} />;
    case "music": return <MusicWidget options={widget.options} onOptionsChange={context.updateMusicOptions} mediaShortcuts={context.mediaShortcuts} />;
    default: return null;
  }
}

// Which context fields each widget reads; a frame only re-renders when one of those changes.
const CONTEXT_DEPENDENCIES = {
  keystrokes: ["keys"], latency: ["language"], room: ["roomName"], extrapolation: ["extrapolation"], handicap: ["handicap"],
  system: ["systemMetrics"], shots: ["stats"], streak: ["stats"], goalFeed: ["stats"], ballSpeed: ["stats"], weather: ["geo"], music: ["updateMusicOptions", "mediaShortcuts"], radar: ["roomRef"], shorts: ["updateShortsOptions"],
};

const HudWidgetFrame = memo(function HudWidgetFrame({ id, widget, selected, grouped, editMode, context, onStartAction, registerElement }) {
  const definition = HUD_WIDGET_DEFINITIONS[id];
  const backgroundEnabled = widget.backgroundEnabled !== false;
  // The element's own size, kept as CSS variables so its position can be held inside the HUD area
  // (it shrinks in split screen; positions are percentages but elements have fixed pixel sizes).
  const sizeObserverRef = useRef(null);
  const setRef = useCallback((element) => {
    registerElement(id, element);
    sizeObserverRef.current?.disconnect();
    sizeObserverRef.current = null;
    if (!element || typeof ResizeObserver !== "function") return;
    const observer = new ResizeObserver(() => {
      element.style.setProperty("--hud-w", `${element.offsetWidth}px`);
      element.style.setProperty("--hud-h", `${element.offsetHeight}px`);
    });
    observer.observe(element);
    sizeObserverRef.current = observer;
  }, [id, registerElement]);
  const scale = widget.scale || 1;
  return <div ref={setRef} tabIndex={editMode ? 0 : undefined} aria-label={editMode ? `${definition.label} HUD widget` : undefined} data-hud-widget={id} title={editMode ? definition.description : undefined}
    className={`hud-widget hud-widget--${id}${selected ? " selected" : ""}${grouped ? " hud-widget--grouped" : ""}${backgroundEnabled ? "" : " hud-widget--no-background"}`}
    onPointerDown={editMode ? (event) => onStartAction(event, id) : undefined}
    style={{ left: `max(0px, min(${widget.x}%, calc(100% - var(--hud-w, 0px) * ${scale})))`, top: `max(0px, min(${widget.y}%, calc(100% - var(--hud-h, 0px) * ${scale})))`, color: widget.textColor, backgroundColor: grouped || !backgroundEnabled ? "transparent" : colorWithOpacity(widget.backgroundColor, widget.backgroundOpacity ?? widget.opacity ?? .82), transform: `scale(${widget.scale})`, zIndex: widget.zIndex ?? 10 }}>
    <div className="hud-widget__content" style={{ opacity: widget.contentOpacity ?? 1 }}>{renderWidgetContent(id, widget, context)}</div>
    {selected && <button aria-label="Resize widget" className="hud-resize-handle" onPointerDown={(event) => onStartAction(event, id, "resize")} />}
  </div>;
}, (previous, next) => {
  if (previous.id !== next.id || previous.widget !== next.widget || previous.selected !== next.selected || previous.grouped !== next.grouped
    || previous.editMode !== next.editMode || previous.onStartAction !== next.onStartAction || previous.registerElement !== next.registerElement) return false;
  if (previous.context.store !== next.context.store) return false;
  return (CONTEXT_DEPENDENCIES[next.id] || []).every((key) => previous.context[key] === next.context[key]);
});

/* ------------------------------------------------------------------- editor */


const MUSIC_PROVIDER_OPTIONS = [
  ["local", "This PC (free)"],
  ["youtube", "YouTube Music (free)"],
  ["listenbrainz", "ListenBrainz (free)"],
  ["librefm", "Libre.fm (free)"],
  ["spotify", "Spotify (Premium)"],
  ["lastfm", "Last.fm"],
];

const SCROBBLER_HELP = "Send your plays from YouTube Music, Spotify Free or any browser player with the Web Scrobbler extension (web-scrobbler.com)";

function MediaShortcutList({ shortcuts }) {
  return <div className="hud-media-shortcuts">
    <strong>Media shortcuts</strong>
    {MEDIA_ACTIONS.map(([action, label]) => <span key={action}><span>{label}</span><kbd>{shortcuts[action]?.length ? shortcuts[action].map(formatShortcut).join(" / ") : "—"}</kbd></span>)}
    <small>Change them in Settings → Input. They work while you play, without pausing, even when their buttons are hidden.</small>
  </div>;
}

// What each music feature needs, in plain words. Shown open: people should not have to guess.
function MusicGuide() {
  return <details className="hud-music-guide" open>
    <summary>How music works</summary>
    <h4>What is playing</h4>
    <ul>
      <li><b>This PC</b>: reads the Windows media controls. Works with the Spotify app (Free or Premium), the YouTube Music desktop app, YouTube or other sites in your browser, and most players. No account needed.</li>
      <li><b>YouTube Music</b>: the same, but only shows YouTube Music (desktop app or music.youtube.com).</li>
      <li><b>ListenBrainz / Libre.fm / Last.fm</b>: read your scrobbles online, so they can lag a few seconds behind. You need the Web Scrobbler extension or a player that scrobbles.</li>
      <li><b>Spotify (Premium)</b>: uses the Spotify Web API, which Spotify only allows for Premium accounts.</li>
    </ul>
    <h4>Player and volume buttons</h4>
    <ul>
      <li>Play/pause, previous and next control the player shown in the widget, through Windows. They work with Spotify Free and Premium, YouTube Music, browsers and most players.</li>
      <li>Volume changes only that app's volume, as in the Windows volume mixer. The game and the rest of your PC keep their volume. An app that is paused may have no volume to change until it plays.</li>
      <li>Windows only. With an online provider (ListenBrainz, Libre.fm, Last.fm, Spotify Premium) the buttons control whatever Windows is playing.</li>
    </ul>
    <h4>Search</h4>
    <ul>
      <li><b>YouTube Music</b>: search and play inside the HUD, without leaving the game. Only works with the YouTube Music desktop app <b>Pear Desktop</b> (pear-devs/pear-desktop, formerly th-ch/youtube-music) with its <b>API Server</b> plugin turned on (port 26538). The first search asks you to allow this app in Pear. YouTube Music in a browser cannot be searched from here. No YouTube Premium needed.</li>
      <li><b>Spotify</b> (Free or Premium): Enter opens the search in the Spotify app, which comes to the front; pick the song there. Searching and playing inside the HUD is not available for Spotify.</li>
      <li>The search picks the app the widget is showing; you can switch between YouTube Music and Spotify at the top of the search box.</li>
    </ul>
  </details>;
}

function MusicConnection({ options, onChange, onMusicOptionsChange, mediaShortcuts: mediaShortcutsForEditor }) {
  const provider = musicProvider(options);
  const local = isLocalMusicProvider(provider);
  const userField = (key, placeholder) => <label><span>Username</span><input value={options[key] || ""} placeholder={placeholder} autoComplete="off" spellCheck={false} onChange={(event) => onChange({ [key]: event.target.value })} /></label>;
  return <>
    <label><span>Provider</span><select value={provider} onChange={(event) => onChange({ provider: event.target.value })}>{MUSIC_PROVIDER_OPTIONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    {provider === "spotify" && <SpotifyConnection options={options} onOptionsChange={onMusicOptionsChange} />}
    {provider === "listenbrainz" && userField("listenBrainzUsername", "ListenBrainz username")}
    {provider === "librefm" && userField("libreFmUsername", "Libre.fm username")}
    {provider === "lastfm" && <>
      <label><span>Username</span><SensitiveInput value={options.lastFmUsername || ""} placeholder="Last.fm username" autoComplete="off" onChange={(event) => onChange({ lastFmUsername: event.target.value })} /></label>
      <label><span>API key</span><SensitiveInput value={options.lastFmApiKey || ""} placeholder="Last.fm API key" autoComplete="off" onChange={(event) => onChange({ lastFmApiKey: event.target.value })} /></label>
    </>}
    {!local && <RangeNumber label="Refresh" value={options.refreshSeconds || 15} min={10} max={120} step={5} suffix="s" onChange={(refreshSeconds) => onChange({ refreshSeconds })} />}
    <label><span>Design</span><select value={musicDesign(options)} onChange={(event) => onChange({ design: event.target.value })}>{MUSIC_DESIGNS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    <OptionToggle label="Own accent color" checked={Boolean(options.accentColor)} onChange={(enabled) => onChange({ accentColor: enabled ? "#8ed2ab" : "" })} />
    {options.accentColor && <label><span>Accent color</span><input type="color" value={options.accentColor} onChange={(event) => onChange({ accentColor: event.target.value })} /></label>}
    <label><span>Cover background</span><select value={options.coverBackground || "off"} onChange={(event) => onChange({ coverBackground: event.target.value })}>{MUSIC_COVER_BACKGROUNDS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    {options.coverBackground === "color" && <p>Some players' covers cannot be read for their color; then the widget keeps its own background.</p>}
    <OptionToggle label="Album artwork" checked={options.showArtwork !== false} onChange={(showArtwork) => onChange({ showArtwork })} />
    {options.showArtwork !== false && <>
      <label><span>Cover shape</span><select value={options.artworkShape || "auto"} onChange={(event) => onChange({ artworkShape: event.target.value })}>{MUSIC_ARTWORK_SHAPES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      {musicDesign(options) !== "card" && <>
        <OptionToggle label="Own cover size" checked={Boolean(options.artworkSize)} onChange={(enabled) => onChange({ artworkSize: enabled ? 42 : 0 })} />
        {Boolean(options.artworkSize) && <RangeNumber label="Cover size" value={options.artworkSize} min={20} max={96} step={1} suffix="px" onChange={(artworkSize) => onChange({ artworkSize })} />}
      </>}
    </>}
    <OptionToggle label="Status label" checked={options.showLabel !== false} onChange={(showLabel) => onChange({ showLabel })} />
    <OptionToggle label="Scroll long titles" checked={options.scrollText === true} onChange={(scrollText) => onChange({ scrollText })} />
    <OptionToggle label="Animate while playing" checked={options.animateInGame === true} onChange={(animateInGame) => onChange({ animateInGame })} />
    <p>Scrolling titles, the spinning vinyl and the equalizer bars always move in this editor. While you play the HUD keeps still to save FPS; turn on "Animate while playing" to let them move in the game too. It can cost FPS on slower PCs.</p>
    <OptionToggle label="Album name" checked={options.showAlbum !== false} onChange={(showAlbum) => onChange({ showAlbum })} />
    {MEDIA_SUPPORTED && (() => {
      const groups = musicButtonGroups(options);
      return <>
        <OptionToggle label="Player buttons" checked={groups.player} onChange={(showPlayerButtons) => onChange({ showPlayerButtons })} />
        <OptionToggle label="Volume buttons" checked={groups.volume} onChange={(showVolumeButtons) => onChange({ showVolumeButtons })} />
        <OptionToggle label="Search button" checked={groups.search} onChange={(showSearchButton) => onChange({ showSearchButton })} />
      </>;
    })()}
    {MEDIA_SUPPORTED && <MediaShortcutList shortcuts={mediaShortcutsForEditor} />}
    {MEDIA_SUPPORTED && <MusicGuide />}
    {!local && <OptionToggle label="Last played" checked={options.showLastPlayed !== false} onChange={(showLastPlayed) => onChange({ showLastPlayed })} />}
    {provider === "local" && <p>Shows what is playing on this PC: the Spotify app (free accounts work), YouTube in a browser and other players that appear in the Windows volume flyout. No account or key needed.</p>}
    {provider === "youtube" && <p>Shows YouTube Music playing on this PC, in the YouTube Music desktop app or in your browser (music.youtube.com). Google has no public API for what you are listening to, so this reads the Windows media controls. No account needed.</p>}
    {provider === "listenbrainz" && <>
      <p>Free and open. {SCROBBLER_HELP}, connected to ListenBrainz, then enter your username here. Your listens must be public.</p>
      <a href="https://listenbrainz.org/login/" target="_blank" rel="noreferrer">Create a ListenBrainz account</a>
    </>}
    {provider === "librefm" && <>
      <p>Free Last.fm alternative, no API key needed. {SCROBBLER_HELP}, connected to Libre.fm, then enter your username here.</p>
      <a href="https://libre.fm/register.php" target="_blank" rel="noreferrer">Create a Libre.fm account</a>
    </>}
    {provider === "spotify" && <p>Spotify only allows its Web API for accounts with Premium. Without Premium, use "This PC".</p>}
    {provider === "lastfm" && <>
      <p>Connect YouTube Music or another player to Last.fm, then enter your Last.fm username and API key here. Last.fm may require a Pro subscription for API access.</p>
      <a href="https://www.last.fm/api/account/create" target="_blank" rel="noreferrer">Create a Last.fm API key</a>
    </>}
  </>;
}

function SpotifyConnection({ options = {}, onOptionsChange }) {
  const [status, setStatus] = useState({ busy: false, message: "" });
  const connected = Boolean(options.spotifyRefreshToken);
  const connect = async () => {
    setStatus({ busy: true, message: "Waiting for Spotify in your browser…" });
    try {
      const tokens = await connectSpotify(options.spotifyClientId);
      onOptionsChange({ spotifyRefreshToken: tokens.refreshToken });
      setStatus({ busy: false, message: "Connected" });
    } catch (error) {
      if (error?.detail) console.warn("[Music HUD] Spotify sign-in:", error.detail);
      setStatus({ busy: false, message: error?.message || "Spotify sign-in failed" });
    }
  };
  const copyRedirect = () => navigator.clipboard?.writeText(SPOTIFY_REDIRECT_URI).then(() => setStatus((current) => ({ ...current, message: "Redirect URI copied" }))).catch(() => {});
  return <>
    <label><span>Client ID</span><SensitiveInput value={options.spotifyClientId || ""} placeholder="Spotify app Client ID" autoComplete="off" onChange={(event) => onOptionsChange({ spotifyClientId: event.target.value.trim(), spotifyRefreshToken: "" })} /></label>
    <div className="hud-editor-spotify">
      <span className={`hud-editor-spotify__state${connected ? " connected" : ""}`}>{connected ? "● Connected" : "○ Not connected"}</span>
      <span>
        <button type="button" disabled={status.busy || !options.spotifyClientId} onClick={connect}>{connected ? "Reconnect" : "Connect Spotify"}</button>
        {connected && <button type="button" disabled={status.busy} onClick={() => { onOptionsChange({ spotifyRefreshToken: "" }); setStatus({ busy: false, message: "Disconnected" }); }}>Disconnect</button>}
      </span>
    </div>
    {status.message && <p className="hud-editor-spotify__message">{status.message}</p>}
    <p>Create an app at developer.spotify.com (Web API), add this Redirect URI, paste its Client ID and press Connect:</p>
    <button type="button" className="hud-editor-spotify__redirect" title="Copy redirect URI" onClick={copyRedirect}>{SPOTIFY_REDIRECT_URI}</button>
    <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noreferrer">Open Spotify developer dashboard</a>
  </>;
}

function HudInspector({ hud, selectedIds, onChange, onToggle, onToggleMany, onEdit, editRequest, onClose, keys, onMusicOptionsChange, profiles, mediaShortcuts: shortcuts, pluginsApi }) {
  const [minimized, setMinimized] = useState(false);
  const [tab, setTab] = useState("elements");
  // Picking an element on screen (or its ✎ in the list) jumps to its settings.
  useEffect(() => { if (editRequest) setTab("edit"); }, [editRequest]);
  const primaryId = selectedIds[0];
  const widget = hud.widgets[primaryId];
  const kickKeys = [...new Set(keys?.kick?.length ? keys.kick : ["KeyX"])];
  const displayedKickKey = kickKeys.includes(widget?.options?.kickKey) ? widget.options.kickKey : kickKeys[0] || "KeyX";
  if (minimized) return <button className="hud-editor-panel--minimized" onPointerDown={(e) => e.stopPropagation()} onClick={() => setMinimized(false)}>HUD editor ▣</button>;
  const selectionLabel = selectedIds.length > 1 ? `${selectedIds.length} elements` : HUD_WIDGET_DEFINITIONS[primaryId]?.label || "Nothing selected";
  const change = (patch) => onChange(updateHudWidgets(hud, selectedIds, patch));
  const changeOptions = (patch) => change({ options: { ...widget.options, ...patch } });
  const changeSystemMetric = (id, enabled) => onChange({ ...hud, systemMetrics: { ...hud.systemMetrics, [id]: enabled } });
  const group = () => change({ groupId: `group-${Date.now()}` });
  const ungroup = () => change({ groupId: null });
  return <aside className="hud-editor-panel" onPointerDown={(event) => event.stopPropagation()}>
    <div className="hud-editor-panel__title"><strong>HUD editor</strong><span><button className="hud-editor-panel__minimize" title="Minimize editor" onClick={() => setMinimized(true)}>—</button><button onClick={onClose}>Done</button></span></div>
    {profiles && <HudProfileBar profiles={profiles} variant="compact" />}
    <div className="hud-editor-tabs" role="tablist">
      <button type="button" role="tab" aria-selected={tab === "elements"} className={tab === "elements" ? "active" : ""} onClick={() => setTab("elements")}>Elements<span>{Object.values(hud.widgets).filter((item) => item.visible).length}</span></button>
      <button type="button" role="tab" aria-selected={tab === "edit"} className={tab === "edit" ? "active" : ""} onClick={() => setTab("edit")}>Edit<span className="hud-editor-tabs__selection">{selectionLabel}</span></button>
      {pluginsApi && <button type="button" role="tab" aria-selected={tab === "plugins"} className={tab === "plugins" ? "active" : ""} onClick={() => setTab("plugins")}>Plugins</button>}
    </div>
    {tab === "plugins" && <HudPlugins api={pluginsApi} />}
    {tab === "elements" && <>
      <HudElementPicker hud={hud} onToggle={onToggle} onToggleMany={onToggleMany} selectedIds={selectedIds} onEdit={onEdit} />
      <p className="hud-editor-panel__hint">Click a tile to show or hide it. ✎ or clicking it on screen opens its settings.</p>
      <HudAllStyle hud={hud} onChange={onChange} />
    </>}
    {tab === "edit" && !widget && <p className="hud-editor-panel__hint">Turn on an element in the Elements tab, then click it on screen to edit it.</p>}
    {tab === "edit" && widget && <>
    <h5 className="hud-editor-section">Position</h5>
    <RangeNumber label="X" value={Math.round(widget.x * 10) / 10} min={0} max={96} step={0.1} suffix="%" onChange={(x) => change({ x })} />
    <RangeNumber label="Y" value={Math.round(widget.y * 10) / 10} min={0} max={92} step={0.1} suffix="%" onChange={(y) => change({ y })} />
    <RangeNumber label="Size" value={Math.round((widget.scale || 1) * 100)} min={40} max={300} step={1} suffix="%" onChange={(value) => change({ scale: value / 100 })} />
    <RangeNumber label="Layer" value={widget.zIndex ?? 10} min={1} max={100} step={1} onChange={(zIndex) => change({ zIndex })} />
    <h5 className="hud-editor-section">Look</h5>
    <RangeNumber label="Content" value={Math.round((widget.contentOpacity ?? 1) * 100)} min={0} max={100} step={1} suffix="%" onChange={(value) => change({ contentOpacity: value / 100 })} />
    <label className="hud-editor-checkbox"><span>Background</span><input type="checkbox" checked={selectedIds.every((id) => hud.widgets[id]?.backgroundEnabled !== false)} onChange={(event) => change({ backgroundEnabled: event.target.checked })} /></label>
    <RangeNumber label="BG opacity" value={Math.round((widget.backgroundOpacity ?? widget.opacity ?? .82) * 100)} min={0} max={100} step={1} suffix="%" onChange={(value) => change({ backgroundOpacity: value / 100 })} />
    <label><span>Text color</span><input type="color" value={widget.textColor} onChange={(e) => change({ textColor: e.target.value })} /></label>
    <label><span>Background color</span><input type="color" value={widget.backgroundColor} onChange={(e) => change({ backgroundColor: e.target.value })} /></label>
    {selectedIds.length === 1 && primaryId === "shorts" && <fieldset className="hud-editor-advanced">
      <legend>Short videos</legend>
      <label><span>Site</span><select value={widget.options?.provider || "tiktok"} onChange={(event) => changeOptions({ provider: event.target.value })}>
        {Object.entries(SHORT_VIDEO_PROVIDERS).map(([id, item]) => <option key={id} value={id}>{item.label}</option>)}
      </select></label>
      {(widget.options?.provider || "tiktok") === "tiktok" && <label><span>Feed</span><select value={widget.options?.feed || "foryou"} onChange={(event) => changeOptions({ feed: event.target.value })}>
        {Object.entries(SHORT_VIDEO_PROVIDERS.tiktok.feeds).map(([id, [label]]) => <option key={id} value={id}>{label}</option>)}
      </select></label>}
      <label><span>Show it</span><select value={widget.options?.placement || "overlay"} onChange={(event) => changeOptions({ placement: event.target.value })}>
        <option value="overlay">On the HUD</option><option value="split">Split screen</option>
      </select></label>
      {widget.options?.placement === "split"
        ? <label><span>Side</span><select value={widget.options?.splitSide || "right"} onChange={(event) => changeOptions({ splitSide: event.target.value })}><option value="right">Right</option><option value="left">Left</option></select></label>
        : <RangeNumber label="Width" value={widget.options?.width || 300} min={200} max={480} step={10} suffix="px" onChange={(width) => changeOptions({ width })} />}
      <OptionToggle label="Clean screen (videos only)" checked={widget.options?.cleanScreen !== false} onChange={(cleanScreen) => changeOptions({ cleanScreen })} />
      <OptionToggle label="Keys back to the game" checked={widget.options?.keysToGame !== false} onChange={(keysToGame) => changeOptions({ keysToGame })} />
      <details className="hud-music-guide" open>
        <summary>How it works</summary>
        <p><b>Login is required.</b> The first time, a login window opens; it closes by itself once you are in, and the session stays saved in the client. TikTok: fastest with "Use QR code" from the phone app. Reels: Instagram account. Shorts: Google account. Instagram and Google only allow their login in a separate window, so it opens next to the game.</p>
        <p>The session of your normal browser (Chrome, Edge, Brave…) cannot be reused: those browsers encrypt it so only they can read it.</p>
        <p><b>On the HUD</b>: a vertical window you move and resize like any element. <b>Split screen</b>: a full-height column on one side; the field, HUD and chat shrink to the rest.</p>
        <p><b>Clean screen</b>: only the videos. Off, the whole site shows: search, profiles, comments, the For You / Following tabs. The shortcut switches it while you play.</p>
        <p><b>Keys back to the game</b>: after a click on the video, the keys you press move your player instead of the site (its search and comment boxes still get them).</p>
        <p>If TikTok's For You feed fails ("Something went wrong"), it is retried and reloaded; if it still fails, Following opens instead.</p>
        <p>Hiding it with the shortcut pauses the video. Playing video costs some FPS on slower PCs.</p>
      </details>
      <div className="hud-media-shortcuts">
        <strong>Shortcuts</strong>
        {SHORTS_ACTIONS.map(([action, label]) => <span key={action}><span>{label}</span><kbd>{shortcuts[action]?.length ? shortcuts[action].map(formatShortcut).join(" / ") : "—"}</kbd></span>)}
        <small>Change them in Settings → Input.</small>
      </div>
    </fieldset>}
    {selectedIds.length === 1 && primaryId === "radar" && <fieldset className="hud-editor-advanced">
      <legend>Radar</legend>
      <RangeNumber label="Width" value={widget.options?.size || 220} min={120} max={420} step={10} suffix="px" onChange={(size) => changeOptions({ size })} />
      <label><span>Refresh</span><select value={widget.options?.fps || 30} onChange={(event) => changeOptions({ fps: Number(event.target.value) })}><option value={15}>15 fps (lightest)</option><option value={30}>30 fps</option><option value={60}>60 fps (smoothest)</option></select></label>
      <OptionToggle label="Show ball" checked={widget.options?.showBall !== false} onChange={(showBall) => changeOptions({ showBall })} />
      <OptionToggle label="Highlight me" checked={widget.options?.highlightMe !== false} onChange={(highlightMe) => changeOptions({ highlightMe })} />
      <p>Shows the whole pitch of the current map with every player in their team color, you with a white ring, and the ball. Works with any map.</p>
    </fieldset>}
    {selectedIds.length === 1 && primaryId === "latency" && <fieldset className="hud-editor-advanced">
      <legend>Ping</legend>
      <OptionToggle label="Colors by ping" checked={widget.options?.showColors === true} onChange={(showColors) => changeOptions({ showColors })} />
      <OptionToggle label="Status in words" checked={widget.options?.showStatus === true} onChange={(showStatus) => changeOptions({ showStatus })} />
      <OptionToggle label="Signal bars" checked={widget.options?.showBars === true} onChange={(showBars) => changeOptions({ showBars })} />
      <OptionToggle label="Connection quality" checked={widget.options?.showQuality === true} onChange={(showQuality) => changeOptions({ showQuality })} />
      <OptionToggle label="Details on hover" checked={widget.options?.showDetails === true} onChange={(showDetails) => changeOptions({ showDetails })} />
      <OptionToggle label="Lag notice in chat" checked={widget.options?.lagNotice !== false} onChange={(lagNotice) => changeOptions({ lagNotice })} />
      <p><b style={{ color: PING_LEVEL_COLORS[0] }}>Green</b> up to 50 ms, <b style={{ color: PING_LEVEL_COLORS[1] }}>yellow</b> up to 100, <b style={{ color: PING_LEVEL_COLORS[2] }}>orange</b> up to 150, <b style={{ color: PING_LEVEL_COLORS[3] }}>red</b> above. Connection quality also weighs jitter and packet loss. Details on hover: the technical numbers when the mouse is over the element.</p>
      <p>Lag notice: a chat message only you see when your ping stays red for 2 seconds.</p>
    </fieldset>}
    {selectedIds.length === 1 && primaryId === "keystrokes" && <fieldset className="hud-editor-advanced">
      <legend>Keystrokes settings</legend>
      <label><span>Layout</span><select value={widget.options?.layout || "classic"} onChange={(event) => changeOptions({ layout: event.target.value })}><option value="classic">Classic</option><option value="horizontal">Horizontal</option></select></label>
      <label><span>Displayed kick key</span><select value={displayedKickKey} onChange={(event) => changeOptions({ kickKey: event.target.value })}>{kickKeys.map((code) => <option key={code} value={code}>{formatKey(code, code)}</option>)}</select></label>
      <OptionToggle label="Show kick" checked={widget.options?.showKick !== false} onChange={(showKick) => changeOptions({ showKick })} />
      <RangeNumber label="Key size" value={widget.options?.keySize || 25} min={18} max={44} step={1} suffix="px" onChange={(keySize) => changeOptions({ keySize })} />
      <label><span>Pressed color</span><input type="color" value={widget.options?.pressedColor || "#8ed2ab"} onChange={(event) => changeOptions({ pressedColor: event.target.value })} /></label>
    </fieldset>}
    {selectedIds.length === 1 && primaryId === "system" && <fieldset className="hud-editor-advanced">
      <legend>System settings</legend>
      <label><span>Layout</span><select value={widget.options?.layout || "rows"} onChange={(event) => changeOptions({ layout: event.target.value })}><option value="rows">Rows</option><option value="grid">Grid</option></select></label>
      <OptionToggle label="Show title" checked={widget.options?.showTitle !== false} onChange={(showTitle) => changeOptions({ showTitle })} />
      <OptionToggle label="Show unavailable" checked={widget.options?.showUnavailable !== false} onChange={(showUnavailable) => changeOptions({ showUnavailable })} />
      <div className="hud-editor-metrics"><strong>Metrics</strong>{Object.entries({ cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "App memory", vram: "VRAM", temperature: "Temperature", battery: "Battery" }).map(([id, label]) => <OptionToggle key={id} label={label} checked={hud.systemMetrics?.[id] === true} onChange={(enabled) => changeSystemMetric(id, enabled)} />)}</div>
    </fieldset>}
    {selectedIds.length === 1 && primaryId === "music" && <fieldset className="hud-editor-advanced hud-editor-music">
      <legend>Music connection</legend>
      <MusicConnection options={widget.options || {}} onChange={changeOptions} onMusicOptionsChange={onMusicOptionsChange} mediaShortcuts={shortcuts} />
    </fieldset>}
    <h5 className="hud-editor-section">Group</h5>
    <div className="hud-editor-panel__actions"><button disabled={selectedIds.length < 2} onClick={group}>Group</button><button onClick={ungroup}>Ungroup</button></div>
    <p className="hud-editor-panel__hint">Shift/Ctrl + click selects several elements. Arrow keys move them (Shift = faster). Drag the corner to resize.</p>
    </>}
    {tab === "elements" && <button className="hud-editor-panel__reset" title="Reset this profile to the default layout" onClick={() => onChange(hudFromSnapshot(null, hud))}>Reset profile</button>}
  </aside>;
}

/* ------------------------------------------------------------------ overlay */

const EMPTY_STATS = { shots: { red: 0, blue: 0 }, streak: { teamId: 0, count: 0 }, goals: [], ballSpeed: 0 };
const EMPTY_PREVIEW = {};
const NO_GUIDES = { x: null, y: null };

const sameGroupBounds = (a, b) => a.length === b.length && a.every((group, index) => {
  const other = b[index];
  return group.groupId === other.groupId && Math.abs(group.left - other.left) < .5 && Math.abs(group.top - other.top) < .5
    && Math.abs(group.width - other.width) < .5 && Math.abs(group.height - other.height) < .5 && group.backgroundEnabled === other.backgroundEnabled
    && group.color === other.color && group.opacity === other.opacity && group.zIndex === other.zIndex;
});

function HudOverlay({ hud, onHudChange, editMode, onCloseEditor, roomRef, roomName, latency, handicap, extrapolation, keys, geo, matchStats, profiles, mediaShortcuts: storedMediaShortcuts, pluginsApi, language }) {
  const overlayRef = useRef(null); const actionRef = useRef(null); const widgetRefs = useRef({});
  const [groupBounds, setGroupBounds] = useState([]);
  const [selectedIds, setSelectedIds] = useState(["keystrokes"]);
  const [editRequest, setEditRequest] = useState(0);
  const [preview, setPreview] = useState(EMPTY_PREVIEW);
  const [guides, setGuides] = useState(NO_GUIDES);
  const active = hud.enabled || editMode;
  const activeWidgetIds = WIDGET_IDS.filter((id) => hud.widgets[id]?.visible);
  const activeWidgetKey = activeWidgetIds.join("|");
  const store = useHudTelemetry(roomRef, latency, active, active && hud.widgets.system?.visible);

  // Latest values for stable callbacks.
  const hudRef = useRef(hud); hudRef.current = hud;
  const selectedRef = useRef(selectedIds); selectedRef.current = selectedIds;
  const onHudChangeRef = useRef(onHudChange); onHudChangeRef.current = onHudChange;

  const stats = matchStats || EMPTY_STATS;
  // Always patches the latest HUD (async callers such as Spotify sign-in would otherwise use a stale copy).
  const updateMusicOptions = useCallback((patch) => {
    const latest = hudRef.current;
    const music = latest.widgets.music;
    if (!music || Object.entries(patch).every(([key, value]) => music.options?.[key] === value)) return;
    onHudChangeRef.current(updateHudWidgets(latest, ["music"], { options: { ...music.options, ...patch } }));
  }, []);
  const updateShortsOptions = useCallback((patch) => {
    const latest = hudRef.current;
    const shorts = latest.widgets.shorts;
    if (!shorts || Object.entries(patch).every(([key, value]) => shorts.options?.[key] === value)) return;
    onHudChangeRef.current(updateHudWidgets(latest, ["shorts"], { options: { ...shorts.options, ...patch } }));
  }, []);
  const shortcuts = useMemo(() => mediaShortcuts(storedMediaShortcuts), [storedMediaShortcuts]);
  const context = useMemo(() => ({ store, keys, roomName, extrapolation, handicap, systemMetrics: hud.systemMetrics, stats, geo, updateMusicOptions, updateShortsOptions, mediaShortcuts: shortcuts, roomRef, language }),
    [store, keys, roomName, extrapolation, handicap, hud.systemMetrics, stats, geo, updateMusicOptions, updateShortsOptions, shortcuts, roomRef, language]);

  // Stable picker callbacks (its tiles are memoized).
  const toggleWidgets = useCallback((ids, visible) => onHudChangeRef.current(updateHudWidgets(hudRef.current, ids, { visible })), []);
  const toggleWidget = useCallback((id, visible) => toggleWidgets([id], visible), [toggleWidgets]);
  const editWidget = useCallback((id) => { setSelectedIds([id]); setEditRequest((value) => value + 1); }, []);

  useEffect(() => { if (!editMode) { setPreview(EMPTY_PREVIEW); setGuides(NO_GUIDES); } }, [editMode]);
  useEffect(() => {
    if (!editMode) return;
    setSelectedIds((current) => {
      const stillActive = current.filter((id) => hud.widgets[id]?.visible);
      return stillActive.length ? stillActive : activeWidgetIds.slice(0, 1);
    });
  // activeWidgetKey intentionally represents the visibility set.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeWidgetKey, editMode]);

  const registerElement = useCallback((id, element) => {
    if (element) widgetRefs.current[id] = element; else delete widgetRefs.current[id];
  }, []);

  // Group backgrounds: only grouped widgets are observed, and state is committed only when a
  // rectangle actually moved (previously every text change in any widget re-rendered the HUD).
  const groupedIdsKey = WIDGET_IDS.filter((id) => { const widget = preview[id] || hud.widgets[id]; return widget?.visible && widget.groupId; }).join("|");
  useLayoutEffect(() => {
    const groupedIds = groupedIdsKey ? groupedIdsKey.split("|") : [];
    if (!groupedIds.length) { setGroupBounds((current) => current.length ? [] : current); return undefined; }
    let frame = 0;
    const measure = () => {
      frame = 0;
      const overlayBounds = overlayRef.current?.getBoundingClientRect();
      if (!overlayBounds) return;
      const currentHud = hudRef.current;
      const groups = {};
      groupedIds.forEach((id) => {
        const widget = preview[id] || currentHud.widgets[id];
        const element = widgetRefs.current[id];
        if (!widget || !element) return;
        (groups[widget.groupId] ||= []).push({ widget, bounds: element.getBoundingClientRect() });
      });
      const next = Object.entries(groups).filter(([, items]) => items.length > 1).map(([groupId, items]) => {
        const left = Math.min(...items.map((item) => item.bounds.left)) - overlayBounds.left - 4;
        const top = Math.min(...items.map((item) => item.bounds.top)) - overlayBounds.top - 4;
        const right = Math.max(...items.map((item) => item.bounds.right)) - overlayBounds.left + 4;
        const bottom = Math.max(...items.map((item) => item.bounds.bottom)) - overlayBounds.top + 4;
        const backgroundWidget = items.find((item) => item.widget.backgroundEnabled !== false)?.widget || items[0].widget;
        return { groupId, left, top, width: right - left, height: bottom - top, backgroundEnabled: items.some((item) => item.widget.backgroundEnabled !== false), color: backgroundWidget.backgroundColor, opacity: backgroundWidget.backgroundOpacity ?? backgroundWidget.opacity ?? .82, zIndex: Math.max(0, Math.min(...items.map((item) => item.widget.zIndex ?? 10)) - 1) };
      });
      setGroupBounds((current) => sameGroupBounds(current, next) ? current : next);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    const observer = new ResizeObserver(schedule);
    groupedIds.forEach((id) => widgetRefs.current[id] && observer.observe(widgetRefs.current[id]));
    window.addEventListener("resize", schedule);
    return () => { observer.disconnect(); window.removeEventListener("resize", schedule); if (frame) cancelAnimationFrame(frame); };
  }, [groupedIdsKey, hud.widgets, preview]);

  useEffect(() => {
    if (!editMode) return undefined;
    const moveSelection = (event) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      if (event.target instanceof Element && event.target.closest("input, select, textarea, button, [contenteditable=true]")) return;
      const ids = selectedIds.filter((id) => hud.widgets[id]?.visible);
      if (!ids.length) return;
      event.preventDefault();
      const step = event.shiftKey ? 2 : event.ctrlKey || event.metaKey ? .1 : .5;
      let dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
      let dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
      const selectedWidgets = ids.map((id) => hud.widgets[id]);
      dx = Math.max(-Math.min(...selectedWidgets.map((item) => item.x)), Math.min(96 - Math.max(...selectedWidgets.map((item) => item.x)), dx));
      dy = Math.max(-Math.min(...selectedWidgets.map((item) => item.y)), Math.min(92 - Math.max(...selectedWidgets.map((item) => item.y)), dy));
      onHudChange(updateHudWidgets(hud, ids, (item) => ({ x: Math.round((item.x + dx) * 10) / 10, y: Math.round((item.y + dy) * 10) / 10 })));
    };
    window.addEventListener("keydown", moveSelection);
    return () => window.removeEventListener("keydown", moveSelection);
  }, [editMode, hud, onHudChange, selectedIds]);

  const startAction = useCallback((event, id, mode = "move") => {
    const currentHud = hudRef.current;
    if (!overlayRef.current) return;
    event.preventDefault(); event.stopPropagation();
    const groupId = currentHud.widgets[id]?.groupId;
    const groupIds = groupId ? Object.keys(currentHud.widgets).filter((key) => currentHud.widgets[key].visible && currentHud.widgets[key].groupId === groupId) : null;
    const additive = event.shiftKey || event.ctrlKey || event.metaKey;
    setSelectedIds((current) => additive ? [...new Set([...current, ...(groupIds || [id])])] : (groupIds || [id]));
    setEditRequest((value) => value + 1);
    if (mode === "move") event.currentTarget.focus({ preventScroll: true });
    const ids = groupIds || (selectedRef.current.includes(id) ? selectedRef.current : [id]);
    const initial = Object.fromEntries(ids.map((key) => [key, { ...currentHud.widgets[key] }]));
    actionRef.current = { mode, id, ids, initial, startX: event.clientX, startY: event.clientY, frame: 0 };

    const flush = () => {
      const action = actionRef.current; if (!action) return;
      action.frame = 0;
      setPreview(action.latest);
      setGuides((current) => current.x === action.guides.x && current.y === action.guides.y ? current : action.guides);
    };
    const move = (moveEvent) => {
      const action = actionRef.current; const bounds = overlayRef.current?.getBoundingClientRect(); if (!action || !bounds) return;
      if (action.mode === "resize") {
        const delta = (moveEvent.clientX - action.startX) / 140;
        const scale = Math.min(3, Math.max(.4, action.initial[action.id].scale + delta));
        action.latest = Object.fromEntries(action.ids.map((key) => [key, { ...action.initial[key], scale }]));
        action.guides = NO_GUIDES;
      } else {
        let dx = (moveEvent.clientX - action.startX) / bounds.width * 100; let dy = (moveEvent.clientY - action.startY) / bounds.height * 100;
        const x = Math.min(96, Math.max(0, action.initial[action.id].x + dx)); const y = Math.min(92, Math.max(0, action.initial[action.id].y + dy));
        let guideX = null; let guideY = null;
        const latestHud = hudRef.current;
        if (latestHud.snapping !== false) {
          const others = Object.entries(latestHud.widgets).filter(([key, item]) => item.visible && !action.ids.includes(key));
          const xs = [...SNAP_POINTS, ...others.map(([, item]) => item.x)]; const ys = [...SNAP_POINTS, ...others.map(([, item]) => item.y)];
          const nearX = xs.find((point) => Math.abs(point - x) < .8); const nearY = ys.find((point) => Math.abs(point - y) < .8);
          if (nearX != null) { dx += nearX - x; guideX = nearX; } if (nearY != null) { dy += nearY - y; guideY = nearY; }
        }
        action.guides = guideX == null && guideY == null ? NO_GUIDES : { x: guideX, y: guideY };
        action.latest = Object.fromEntries(action.ids.map((key) => [key, { ...action.initial[key], x: Math.min(96, Math.max(0, action.initial[key].x + dx)), y: Math.min(92, Math.max(0, action.initial[key].y + dy)) }]));
      }
      if (!action.frame) action.frame = requestAnimationFrame(flush);
    };
    const end = () => {
      const action = actionRef.current;
      if (action?.frame) cancelAnimationFrame(action.frame);
      if (action?.latest) onHudChangeRef.current(updateHudWidgets(hudRef.current, action.ids, (_, key) => action.latest[key]));
      actionRef.current = null; setPreview(EMPTY_PREVIEW); setGuides(NO_GUIDES);
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", end);
    };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", end, { once: true });
  }, []);

  if (!active) return null;
  const groupedIds = new Set(groupBounds.map((group) => group.groupId));
  return <div ref={overlayRef} className={`hud-overlay${editMode ? " hud-overlay--editing" : ""}`} onPointerDown={editMode ? () => setSelectedIds((current) => [current[0]]) : undefined}>
    {guides.x != null && <i className="hud-snap-guide hud-snap-guide--vertical" style={{ left: `${guides.x}%` }} />}{guides.y != null && <i className="hud-snap-guide hud-snap-guide--horizontal" style={{ top: `${guides.y}%` }} />}
    {groupBounds.filter((group) => group.backgroundEnabled).map((group) => <div key={group.groupId} className="hud-widget-group-background" style={{ left: group.left, top: group.top, width: group.width, height: group.height, backgroundColor: colorWithOpacity(group.color, group.opacity), zIndex: group.zIndex }} />)}
    {WIDGET_IDS.map((id) => {
      const widget = preview[id] || hud.widgets[id];
      if (!widget?.visible) return null;
      return <HudWidgetFrame key={id} id={id} widget={widget} selected={editMode && selectedIds.includes(id)} grouped={Boolean(widget.groupId) && groupedIds.has(widget.groupId)}
        editMode={editMode} context={context} onStartAction={startAction} registerElement={registerElement} />;
    })}
    {editMode && <><div className="hud-editor-banner">HUD editor · drag, arrows, multi-select and resize</div><HudInspector hud={hud} selectedIds={selectedIds} onChange={onHudChange} onToggle={toggleWidget} onToggleMany={toggleWidgets} onEdit={editWidget} editRequest={editRequest} onClose={onCloseEditor} keys={keys} onMusicOptionsChange={updateMusicOptions} profiles={profiles} mediaShortcuts={shortcuts} pluginsApi={pluginsApi} /></>}
  </div>;
}

export default memo(HudOverlay);
