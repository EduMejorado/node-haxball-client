import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import SensitiveInput from "../../../components/SensitiveInput.jsx";
import { cloneDefaultHud, HUD_WIDGET_DEFINITIONS, updateHudWidgets } from "./hudConfig.js";
import useHudTelemetry from "./useHudTelemetry.js";
import useMusicNowPlaying from "./useMusicNowPlaying.js";

const WEATHER_REFRESH_MS = 15 * 60 * 1000;
const SNAP_POINTS = [0, 25, 50, 75, 96];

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

function usePressedInputs(keys, enabled) {
  const [pressed, setPressed] = useState(() => new Set());
  useEffect(() => {
    if (!enabled) return undefined;
    const change = (code, active) => setPressed((current) => { const next = new Set(current); active ? next.add(code) : next.delete(code); return next; });
    const down = (event) => change(event.code, true);
    const up = (event) => change(event.code, false);
    const mouseDown = (event) => change(`Mouse${event.button}`, true);
    const mouseUp = (event) => change(`Mouse${event.button}`, false);
    const reset = () => setPressed(new Set());
    window.addEventListener("keydown", down); window.addEventListener("keyup", up);
    window.addEventListener("mousedown", mouseDown); window.addEventListener("mouseup", mouseUp); window.addEventListener("blur", reset);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("mousedown", mouseDown); window.removeEventListener("mouseup", mouseUp); window.removeEventListener("blur", reset); };
  }, [enabled]);
  return useMemo(() => Object.fromEntries(Object.entries(keys || {}).map(([action, codes]) => [action, codes.some((code) => pressed.has(code))])), [keys, pressed]);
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

function KeystrokesWidget({ keys, active, options = {} }) {
  const layout = options.layout || "classic";
  const showKick = options.showKick !== false;
  const configuredKickKeys = keys?.kick || [];
  const displayedKickKey = configuredKickKeys.includes(options.kickKey) ? options.kickKey : configuredKickKeys[0];
  const key = (action, fallback, wide = false, displayedCode) => <span className={`hud-key ${active[action] ? "active" : ""}${wide ? " hud-key--wide" : ""}`}>{formatKey(displayedCode || keys?.[action]?.[0], fallback)}</span>;
  const style = { "--hud-key-size": `${options.keySize || 25}px`, "--hud-key-active": options.pressedColor || "#8ed2ab" };
  if (layout === "horizontal") return <div className="hud-keystrokes hud-keystrokes--horizontal" style={style}>{key("up", "W")}{key("left", "A")}{key("down", "S")}{key("right", "D")}{showKick && key("kick", "X", true, displayedKickKey)}</div>;
  return <div className="hud-keystrokes" style={style}><div>{key("up", "W")}</div><div>{key("left", "A")}{key("down", "S")}{key("right", "D")}</div>{showKick && <div>{key("kick", "X", true, displayedKickKey)}</div>}</div>;
}

function TeamShirtCanvas({ palette, team }) {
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
}

function TeamColorsWidget({ teamColors }) {
  return <div className="hud-team-colors">{["red", "blue"].map((team) => <div key={team} className="hud-team-palette"><TeamShirtCanvas team={team} palette={teamColors[team]} /><span><strong>{team.toUpperCase()}</strong><small>{teamColors[team].colors.join(" / ")}</small></span></div>)}</div>;
}

function formatMatchTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

function Metric({ label, value, suffix = "" }) { return <span><small>{label}</small><strong>{value == null ? "N/D" : `${value}${suffix}`}</strong></span>; }

function RangeNumber({ label, value, min, max, step, suffix = "", onChange }) {
  const update = (event) => onChange(Math.min(max, Math.max(min, Number(event.target.value))));
  return <label className="hud-editor-control"><span>{label}</span><input type="range" min={min} max={max} step={step} value={value} onChange={update} /><span className="hud-number"><input type="number" min={min} max={max} step={step} value={value} onChange={update} />{suffix}</span></label>;
}

function OptionToggle({ label, checked, onChange }) {
  return <label className="hud-editor-option"><span>{label}</span><button type="button" className={checked ? "active" : ""} aria-pressed={checked} onClick={() => onChange(!checked)}>{checked ? "ON" : "OFF"}</button></label>;
}

function MusicWidget({ music, options = {} }) {
  const track = music.track;
  const showTrack = track && (track.nowPlaying || options.showLastPlayed !== false);
  if (!showTrack) return <div className="hud-music hud-music--empty"><span className="hud-music__note">♫</span><span><small>MUSIC</small><strong>{music.message}</strong></span></div>;
  return <div className="hud-music">
    {options.showArtwork !== false && (track.artwork ? <img className="hud-music__artwork" src={track.artwork} alt="" /> : <span className="hud-music__artwork hud-music__artwork--placeholder">♫</span>)}
    <span className="hud-music__copy">
      <small>{track.nowPlaying ? "NOW PLAYING" : "LAST PLAYED"}</small>
      <strong title={track.title}>{track.title}</strong>
      <span title={track.artist}>{track.artist}</span>
      {options.showAlbum !== false && track.album && <em title={track.album}>{track.album}</em>}
    </span>
  </div>;
}

function HudElementList({ hud, onToggle }) {
  const activeCount = Object.values(hud.widgets).filter((widget) => widget.visible).length;
  return <details className="hud-editor-elements" open>
    <summary>Elements <span>{activeCount}/{Object.keys(HUD_WIDGET_DEFINITIONS).length} active</span></summary>
    <div className="hud-editor-elements__list">{Object.entries(HUD_WIDGET_DEFINITIONS).map(([id, definition]) => {
      const active = hud.widgets[id]?.visible ?? false;
      return <button key={id} type="button" className={`hud-editor-element${active ? " active" : ""}`} data-hud-toggle={id} aria-pressed={active} onClick={() => onToggle(id, !active)}><span className="hud-editor-element__copy"><strong>{definition.label}</strong><small>{definition.description}</small></span><span className="hud-editor-element__state" aria-hidden="true">{active ? "ON" : "OFF"}</span></button>;
    })}</div>
  </details>;
}

function HudInspector({ hud, selectedIds, onChange, onToggle, onClose, keys }) {
  const [minimized, setMinimized] = useState(false);
  const primaryId = selectedIds[0];
  const widget = hud.widgets[primaryId];
  const kickKeys = [...new Set(keys?.kick?.length ? keys.kick : ["KeyX"])];
  const displayedKickKey = kickKeys.includes(widget?.options?.kickKey) ? widget.options.kickKey : kickKeys[0] || "KeyX";
  if (minimized) return <button className="hud-editor-panel--minimized" onPointerDown={(e) => e.stopPropagation()} onClick={() => setMinimized(false)}>HUD editor ▣</button>;
  const change = (patch) => onChange(updateHudWidgets(hud, selectedIds, patch));
  const changeOptions = (patch) => change({ options: { ...widget.options, ...patch } });
  const changeSystemMetric = (id, enabled) => onChange({ ...hud, systemMetrics: { ...hud.systemMetrics, [id]: enabled } });
  const group = () => change({ groupId: `group-${Date.now()}` });
  const ungroup = () => change({ groupId: null });
  return <aside className="hud-editor-panel" onPointerDown={(event) => event.stopPropagation()}>
    <div className="hud-editor-panel__title"><strong>{selectedIds.length > 1 ? `${selectedIds.length} elements` : HUD_WIDGET_DEFINITIONS[primaryId]?.label || "HUD editor"}</strong><span><button className="hud-editor-panel__minimize" title="Minimize editor" onClick={() => setMinimized(true)}>—</button><button onClick={onClose}>Done</button></span></div>
    <HudElementList hud={hud} onToggle={onToggle} />
    {widget && <>
    <RangeNumber label="X" value={Math.round(widget.x * 10) / 10} min={0} max={96} step={0.1} suffix="%" onChange={(x) => change({ x })} />
    <RangeNumber label="Y" value={Math.round(widget.y * 10) / 10} min={0} max={92} step={0.1} suffix="%" onChange={(y) => change({ y })} />
    <RangeNumber label="Size" value={Math.round((widget.scale || 1) * 100)} min={40} max={300} step={1} suffix="%" onChange={(value) => change({ scale: value / 100 })} />
    <RangeNumber label="Content" value={Math.round((widget.contentOpacity ?? 1) * 100)} min={0} max={100} step={1} suffix="%" onChange={(value) => change({ contentOpacity: value / 100 })} />
    <label className="hud-editor-checkbox"><span>Background</span><input type="checkbox" checked={selectedIds.every((id) => hud.widgets[id]?.backgroundEnabled !== false)} onChange={(event) => change({ backgroundEnabled: event.target.checked })} /></label>
    <RangeNumber label="BG opacity" value={Math.round((widget.backgroundOpacity ?? widget.opacity ?? .82) * 100)} min={0} max={100} step={1} suffix="%" onChange={(value) => change({ backgroundOpacity: value / 100 })} />
    <RangeNumber label="Layer" value={widget.zIndex ?? 10} min={1} max={100} step={1} onChange={(zIndex) => change({ zIndex })} />
    <label><span>Text color</span><input type="color" value={widget.textColor} onChange={(e) => change({ textColor: e.target.value })} /></label>
    <label><span>Background color</span><input type="color" value={widget.backgroundColor} onChange={(e) => change({ backgroundColor: e.target.value })} /></label>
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
      <label><span>Provider</span><select value="lastfm" disabled><option value="lastfm">Last.fm</option></select></label>
      <label><span>Username</span><SensitiveInput value={widget.options?.lastFmUsername || ""} placeholder="Last.fm username" autoComplete="off" onChange={(event) => changeOptions({ lastFmUsername: event.target.value })} /></label>
      <label><span>API key</span><SensitiveInput value={widget.options?.lastFmApiKey || ""} placeholder="Last.fm API key" autoComplete="off" onChange={(event) => changeOptions({ lastFmApiKey: event.target.value })} /></label>
      <RangeNumber label="Refresh" value={widget.options?.refreshSeconds || 15} min={10} max={120} step={5} suffix="s" onChange={(refreshSeconds) => changeOptions({ refreshSeconds })} />
      <OptionToggle label="Album artwork" checked={widget.options?.showArtwork !== false} onChange={(showArtwork) => changeOptions({ showArtwork })} />
      <OptionToggle label="Album name" checked={widget.options?.showAlbum !== false} onChange={(showAlbum) => changeOptions({ showAlbum })} />
      <OptionToggle label="Last played" checked={widget.options?.showLastPlayed !== false} onChange={(showLastPlayed) => changeOptions({ showLastPlayed })} />
      <p>Connect Spotify, YouTube Music, or another player to Last.fm, then enter your Last.fm username and API key here.</p>
      <a href="https://www.last.fm/api/account/create" target="_blank" rel="noreferrer">Create a Last.fm API key</a>
    </fieldset>}
    <div className="hud-editor-panel__actions"><button disabled={selectedIds.length < 2} onClick={group}>Group</button><button onClick={ungroup}>Ungroup</button></div>
    </>}
    <button className="hud-editor-panel__reset" onClick={() => onChange(cloneDefaultHud())}>Reset all HUD</button>
    <p>Shift/Ctrl + click selects several elements. Use arrow keys to move them (Shift = faster). Drag the corner to resize.</p>
  </aside>;
}

function SystemWidget({ values, enabled, options = {} }) {
  const labels = { cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "APP", vram: "VRAM", temperature: "TEMP", battery: "BAT" };
  const suffix = { cpu: "%", gpu: "%", memory: "%", processMemory: " MB", vram: " MB", temperature: "°C", battery: "%" };
  const metrics = Object.keys(labels).filter((id) => enabled?.[id] && (options.showUnavailable !== false || values[id] != null));
  return <div className={`hud-system${options.layout === "grid" ? " hud-system--grid" : ""}`}>{options.showTitle !== false && <strong className="hud-system__title">SYSTEM</strong>}{metrics.map((id) => <Metric key={id} label={labels[id]} value={values[id] == null ? null : Math.round(values[id])} suffix={suffix[id]} />)}</div>;
}

export default function HudOverlay({ hud, onHudChange, editMode, onCloseEditor, roomRef, roomName, latency, handicap, extrapolation, keys, geo, matchStats }) {
  const overlayRef = useRef(null); const actionRef = useRef(null); const widgetRefs = useRef({});
  const [groupBounds, setGroupBounds] = useState([]);
  const [selectedIds, setSelectedIds] = useState(["keystrokes"]); const [preview, setPreview] = useState({}); const [guides, setGuides] = useState({ x: null, y: null }); const [clock, setClock] = useState(() => new Date());
  const activeWidgetIds = Object.keys(HUD_WIDGET_DEFINITIONS).filter((id) => hud.widgets[id]?.visible);
  const activeWidgetKey = activeWidgetIds.join("|");
  const telemetry = useHudTelemetry(roomRef, latency, hud.enabled || editMode, hud.widgets.system?.visible);
  const pressed = usePressedInputs(keys, hud.widgets.keystrokes?.visible);
  const weather = useWeather(geo, hud.widgets.weather?.visible);
  const music = useMusicNowPlaying(hud.widgets.music?.options, (hud.enabled || editMode) && hud.widgets.music?.visible);
  useEffect(() => { const interval = setInterval(() => setClock(new Date()), 1000); return () => clearInterval(interval); }, []);
  useEffect(() => { if (!editMode) { setPreview({}); setGuides({ x: null, y: null }); } }, [editMode]);
  useEffect(() => {
    if (!editMode) return;
    setSelectedIds((current) => {
      const stillActive = current.filter((id) => hud.widgets[id]?.visible);
      return stillActive.length ? stillActive : activeWidgetIds.slice(0, 1);
    });
  // activeWidgetKey intentionally represents the visibility set.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeWidgetKey, editMode]);
  useLayoutEffect(() => {
    const updateGroupBounds = () => {
      const overlayBounds = overlayRef.current?.getBoundingClientRect();
      if (!overlayBounds) return;
      const groups = {};
      Object.keys(HUD_WIDGET_DEFINITIONS).forEach((id) => {
        const widget = preview[id] || hud.widgets[id];
        const element = widgetRefs.current[id];
        if (!widget?.visible || !widget.groupId || !element) return;
        (groups[widget.groupId] ||= []).push({ id, widget, bounds: element.getBoundingClientRect() });
      });
      setGroupBounds(Object.entries(groups).filter(([, items]) => items.length > 1).map(([groupId, items]) => {
        const left = Math.min(...items.map((item) => item.bounds.left)) - overlayBounds.left - 4;
        const top = Math.min(...items.map((item) => item.bounds.top)) - overlayBounds.top - 4;
        const right = Math.max(...items.map((item) => item.bounds.right)) - overlayBounds.left + 4;
        const bottom = Math.max(...items.map((item) => item.bounds.bottom)) - overlayBounds.top + 4;
        const backgroundWidget = items.find((item) => item.widget.backgroundEnabled !== false)?.widget || items[0].widget;
        return { groupId, left, top, width: right - left, height: bottom - top, backgroundEnabled: items.some((item) => item.widget.backgroundEnabled !== false), color: backgroundWidget.backgroundColor, opacity: backgroundWidget.backgroundOpacity ?? backgroundWidget.opacity ?? .82, zIndex: Math.max(0, Math.min(...items.map((item) => item.widget.zIndex ?? 10)) - 1) };
      }));
    };
    updateGroupBounds();
    const observer = new ResizeObserver(updateGroupBounds);
    Object.values(widgetRefs.current).forEach((element) => element && observer.observe(element));
    window.addEventListener("resize", updateGroupBounds);
    return () => { observer.disconnect(); window.removeEventListener("resize", updateGroupBounds); };
  }, [hud.widgets, preview]);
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

  const select = (event, id) => {
    const groupId = hud.widgets[id]?.groupId;
    const ids = groupId ? Object.keys(hud.widgets).filter((key) => hud.widgets[key].visible && hud.widgets[key].groupId === groupId) : [id];
    setSelectedIds((current) => event.shiftKey || event.ctrlKey || event.metaKey ? [...new Set([...current, ...ids])] : ids);
  };

  const startAction = (event, id, mode = "move") => {
    if (!editMode || !overlayRef.current) return;
    event.preventDefault(); event.stopPropagation(); select(event, id);
    if (mode === "move") event.currentTarget.focus({ preventScroll: true });
    const groupId = hud.widgets[id]?.groupId;
    const ids = groupId ? Object.keys(hud.widgets).filter((key) => hud.widgets[key].visible && hud.widgets[key].groupId === groupId) : (selectedIds.includes(id) ? selectedIds : [id]);
    const initial = Object.fromEntries(ids.map((key) => [key, { ...hud.widgets[key] }]));
    actionRef.current = { mode, id, ids, initial, startX: event.clientX, startY: event.clientY };
    const move = (moveEvent) => {
      const action = actionRef.current; const bounds = overlayRef.current?.getBoundingClientRect(); if (!action || !bounds) return;
      if (action.mode === "resize") {
        const delta = (moveEvent.clientX - action.startX) / 140;
        const scale = Math.min(3, Math.max(.4, action.initial[action.id].scale + delta));
        action.latest = Object.fromEntries(action.ids.map((key) => [key, { ...action.initial[key], scale }]));
        setPreview(action.latest); return;
      }
      let dx = (moveEvent.clientX - action.startX) / bounds.width * 100; let dy = (moveEvent.clientY - action.startY) / bounds.height * 100;
      let x = Math.min(96, Math.max(0, action.initial[action.id].x + dx)); let y = Math.min(92, Math.max(0, action.initial[action.id].y + dy));
      let guideX = null; let guideY = null;
      if (hud.snapping !== false) {
        const others = Object.entries(hud.widgets).filter(([key, item]) => item.visible && !action.ids.includes(key));
        const xs = [...SNAP_POINTS, ...others.map(([, item]) => item.x)]; const ys = [...SNAP_POINTS, ...others.map(([, item]) => item.y)];
        const nearX = xs.find((point) => Math.abs(point - x) < .8); const nearY = ys.find((point) => Math.abs(point - y) < .8);
        if (nearX != null) { dx += nearX - x; x = nearX; guideX = nearX; } if (nearY != null) { dy += nearY - y; y = nearY; guideY = nearY; }
      }
      setGuides({ x: guideX, y: guideY });
      action.latest = Object.fromEntries(action.ids.map((key) => [key, { ...action.initial[key], x: Math.min(96, Math.max(0, action.initial[key].x + dx)), y: Math.min(92, Math.max(0, action.initial[key].y + dy)) }]));
      setPreview(action.latest);
    };
    const end = () => { const action = actionRef.current; if (action?.latest) onHudChange(updateHudWidgets(hud, action.ids, (_, key) => action.latest[key])); actionRef.current = null; setPreview({}); setGuides({ x: null, y: null }); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", end); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", end, { once: true });
  };

  const ms = (value, digits = 0) => Number.isFinite(value) ? value.toFixed(digits) : "N/D";
  const stats = matchStats || { shots: { red: 0, blue: 0 }, streak: { teamId: 0, count: 0 }, goals: [], ballSpeed: 0 };
  const content = {
    keystrokes: <KeystrokesWidget keys={keys} active={pressed} options={hud.widgets.keystrokes?.options} />,
    nick: <><span className="hud-widget__label">NICK</span><strong>{telemetry.player?.name || "--"}</strong></>,
    avatar: <><span className="hud-avatar">{telemetry.player?.avatar || telemetry.player?.avatarNumber || "?"}</span><strong>Avatar</strong></>,
    room: <><span className="hud-widget__label">ROOM</span><strong>{roomName || "--"}</strong></>,
    map: <><span className="hud-widget__label">MAP</span><strong>{telemetry.map}</strong></>,
    teamColors: <TeamColorsWidget teamColors={telemetry.teamColors} />,
    latency: <><Metric label="TRANSPORT" value={ms(telemetry.transportPing)} suffix=" ms" /><Metric label="PLAYER" value={latency ?? telemetry.player?.ping} suffix=" ms" /><Metric label="HOST" value={telemetry.hostPing} suffix=" ms" /></>,
    network: <><Metric label="LOSS" value={ms(telemetry.packetLoss, 1)} suffix="%" /><Metric label="CHOKE" value={ms(telemetry.choke, 1)} suffix="%" /><Metric label="JITTER" value={ms(telemetry.jitter, 1)} suffix=" ms" /></>,
    extrapolation: <Metric label="EXTRAP" value={extrapolation ?? 0} suffix=" ms" />, handicap: <Metric label="HANDICAP" value={handicap ?? 0} suffix=" ms" />,
    fps: <Metric label="FPS" value={telemetry.fps} />, inputLag: <Metric label="INPUT" value={ms(telemetry.inputLag, 1)} suffix=" ms" />, render: <Metric label="RENDER" value={ms(telemetry.renderTime, 2)} suffix=" ms" />,
    system: <SystemWidget values={telemetry.system} enabled={hud.systemMetrics} options={hud.widgets.system?.options} />,
    match: <><strong className="hud-match-red">{telemetry.match.red}</strong><span>—</span><strong className="hud-match-blue">{telemetry.match.blue}</strong><span>{formatMatchTime(telemetry.match.time)}</span></>,
    possession: <><Metric label="RED POS" value={Math.round(telemetry.possession.red)} suffix="%" /><Metric label="BLUE POS" value={Math.round(telemetry.possession.blue)} suffix="%" /></>,
    shots: <><Metric label="RED SHOTS" value={stats.shots.red} /><Metric label="BLUE SHOTS" value={stats.shots.blue} /></>,
    streak: <><span className="hud-widget__label">STREAK</span><strong className={stats.streak.teamId === 1 ? "hud-match-red" : "hud-match-blue"}>{stats.streak.count ? `${stats.streak.teamId === 1 ? "RED" : "BLUE"} ×${stats.streak.count}` : "--"}</strong></>,
    goalFeed: <div className="hud-goal-feed"><strong>GOALS</strong>{stats.goals.length ? stats.goals.slice(-4).reverse().map((goal) => <span key={goal.id} className={goal.teamId === 1 ? "hud-match-red" : "hud-match-blue"}>{goal.name}{goal.ownGoal ? " (OG)" : ""}</span>) : <span>--</span>}</div>,
    ballSpeed: <Metric label="BALL SPEED" value={Math.round(stats.ballSpeed || 0)} suffix=" px/s" />,
    clock: <><span className="hud-widget__icon">◷</span><strong>{clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</strong></>,
    weather: weather?.temperature_2m != null ? <><span>{weatherIcons[weather.weather_code] || "🌡"}</span><strong>{Math.round(weather.temperature_2m)}°C</strong></> : <><span>🌡</span><strong>{weather?.error || "Loading"}</strong></>,
    music: <MusicWidget music={music} options={hud.widgets.music?.options} />,
  };

  if (!hud.enabled && !editMode) return null;
  return <div ref={overlayRef} className={`hud-overlay${editMode ? " hud-overlay--editing" : ""}`} onPointerDown={() => editMode && setSelectedIds([selectedIds[0]])}>
    {guides.x != null && <i className="hud-snap-guide hud-snap-guide--vertical" style={{ left: `${guides.x}%` }} />}{guides.y != null && <i className="hud-snap-guide hud-snap-guide--horizontal" style={{ top: `${guides.y}%` }} />}
    {groupBounds.filter((group) => group.backgroundEnabled).map((group) => <div key={group.groupId} className="hud-widget-group-background" style={{ left: group.left, top: group.top, width: group.width, height: group.height, backgroundColor: colorWithOpacity(group.color, group.opacity), zIndex: group.zIndex }} />)}
    {Object.entries(HUD_WIDGET_DEFINITIONS).map(([id, definition]) => { const widget = preview[id] || hud.widgets[id]; if (!widget?.visible) return null; const selected = selectedIds.includes(id) && editMode; const grouped = groupBounds.some((group) => group.groupId === widget.groupId); const backgroundEnabled = widget.backgroundEnabled !== false; return <div ref={(element) => { widgetRefs.current[id] = element; }} key={id} tabIndex={editMode ? 0 : undefined} aria-label={editMode ? `${definition.label} HUD widget` : undefined} data-hud-widget={id} title={editMode ? definition.description : undefined} className={`hud-widget hud-widget--${id}${selected ? " selected" : ""}${grouped ? " hud-widget--grouped" : ""}${backgroundEnabled ? "" : " hud-widget--no-background"}`} onPointerDown={(event) => startAction(event, id)} style={{ left: `${widget.x}%`, top: `${widget.y}%`, color: widget.textColor, backgroundColor: grouped || !backgroundEnabled ? "transparent" : colorWithOpacity(widget.backgroundColor, widget.backgroundOpacity ?? widget.opacity ?? .82), transform: `scale(${widget.scale})`, zIndex: widget.zIndex ?? 10 }}><div className="hud-widget__content" style={{ opacity: widget.contentOpacity ?? 1 }}>{content[id]}</div>{selected && <button aria-label="Resize widget" className="hud-resize-handle" onPointerDown={(event) => startAction(event, id, "resize")} />}</div>; })}
    {editMode && <><div className="hud-editor-banner">HUD editor · drag, arrows, multi-select and resize</div><HudInspector hud={hud} selectedIds={selectedIds} onChange={onHudChange} onToggle={(id, visible) => onHudChange(updateHudWidgets(hud, [id], { visible }))} onClose={onCloseEditor} keys={keys} /></>}
  </div>;
}
