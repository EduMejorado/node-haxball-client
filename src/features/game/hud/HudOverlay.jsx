import React, { useEffect, useMemo, useRef, useState } from "react";
import { cloneDefaultHud, HUD_WIDGET_DEFINITIONS, updateHudWidget } from "./hudConfig.js";

const WEATHER_REFRESH_MS = 15 * 60 * 1000;

const weatherIcons = {
  0: "☀",
  1: "🌤",
  2: "⛅",
  3: "☁",
  45: "🌫",
  48: "🌫",
  51: "🌦",
  53: "🌦",
  55: "🌧",
  61: "🌧",
  63: "🌧",
  65: "🌧",
  71: "🌨",
  73: "🌨",
  75: "❄",
  80: "🌦",
  81: "🌧",
  82: "⛈",
  95: "⛈",
  96: "⛈",
  99: "⛈",
};

function formatKey(code, fallback) {
  if (!code) return fallback;
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  if (code === "ArrowUp") return "↑";
  if (code === "ArrowDown") return "↓";
  if (code === "ArrowLeft") return "←";
  if (code === "ArrowRight") return "→";
  if (code === "Space") return "SPACE";
  if (code.startsWith("Mouse")) return `M${Number(code.slice(5)) + 1}`;
  return code.replace("Left", "").replace("Right", "").toUpperCase();
}

function usePressedInputs(keys, enabled) {
  const [pressed, setPressed] = useState(() => new Set());

  useEffect(() => {
    if (!enabled) return undefined;
    const down = (event) => setPressed((current) => {
      if (current.has(event.code)) return current;
      const next = new Set(current);
      next.add(event.code);
      return next;
    });
    const up = (event) => setPressed((current) => {
      const next = new Set(current);
      next.delete(event.code);
      return next;
    });
    const mouseDown = (event) => down({ code: `Mouse${event.button}` });
    const mouseUp = (event) => up({ code: `Mouse${event.button}` });
    const reset = () => setPressed(new Set());
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("mousedown", mouseDown);
    window.addEventListener("mouseup", mouseUp);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("mousedown", mouseDown);
      window.removeEventListener("mouseup", mouseUp);
      window.removeEventListener("blur", reset);
    };
  }, [enabled]);

  return useMemo(() => {
    const active = {};
    Object.entries(keys || {}).forEach(([action, codes]) => {
      active[action] = codes.some((code) => pressed.has(code));
    });
    return active;
  }, [keys, pressed]);
}

function useWeather(geo, enabled) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const latitude = Number(geo?.lat);
    const longitude = Number(geo?.lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      setWeather({ error: "No location" });
      return undefined;
    }

    let cancelled = false;
    const load = async () => {
      try {
        const params = new URLSearchParams({
          latitude: String(latitude),
          longitude: String(longitude),
          current: "temperature_2m,weather_code",
          timezone: "auto",
        });
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
        if (!response.ok) throw new Error("Weather unavailable");
        const data = await response.json();
        if (!cancelled) setWeather(data.current || { error: "Weather unavailable" });
      } catch {
        if (!cancelled) setWeather({ error: "Weather unavailable" });
      }
    };
    load();
    const interval = setInterval(load, WEATHER_REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [enabled, geo?.lat, geo?.lon]);

  return weather;
}

function KeystrokesWidget({ keys, active }) {
  const key = (action, fallback, className = "") => (
    <span className={`hud-key ${active[action] ? "active" : ""} ${className}`}>
      {formatKey(keys?.[action]?.[0], fallback)}
    </span>
  );
  return (
    <div className="hud-keystrokes">
      <div>{key("up", "W")}</div>
      <div>{key("left", "A")}{key("down", "S")}{key("right", "D")}</div>
      <div>{key("kick", "SPACE", "hud-key--wide")}</div>
    </div>
  );
}

function formatMatchTime(seconds) {
  const safeSeconds = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(safeSeconds / 60)}:${String(safeSeconds % 60).padStart(2, "0")}`;
}

function HudInspector({ hud, selectedId, onChange, onClose }) {
  const widget = hud.widgets[selectedId];
  const definition = HUD_WIDGET_DEFINITIONS[selectedId];
  const change = (patch) => onChange(updateHudWidget(hud, selectedId, patch));

  return (
    <aside className="hud-editor-panel" onPointerDown={(event) => event.stopPropagation()}>
      <div className="hud-editor-panel__title">
        <strong>{definition.label}</strong>
        <button onClick={onClose}>Done</button>
      </div>
      <label><span>Visible</span><input type="checkbox" checked={widget.visible} onChange={(event) => change({ visible: event.target.checked })} /></label>
      <label><span>Size</span><input type="range" min="0.5" max="2" step="0.05" value={widget.scale} onChange={(event) => change({ scale: Number(event.target.value) })} /><output>{Math.round(widget.scale * 100)}%</output></label>
      <label><span>Opacity</span><input type="range" min="0.1" max="1" step="0.05" value={widget.opacity} onChange={(event) => change({ opacity: Number(event.target.value) })} /><output>{Math.round(widget.opacity * 100)}%</output></label>
      <label><span>Text</span><input type="color" value={widget.textColor} onChange={(event) => change({ textColor: event.target.value })} /></label>
      <label><span>Background</span><input type="color" value={widget.backgroundColor} onChange={(event) => change({ backgroundColor: event.target.value })} /></label>
      <button className="hud-editor-panel__reset" onClick={() => onChange(cloneDefaultHud())}>Reset all HUD</button>
      <p>Drag any widget to reposition it. Hidden widgets remain translucent while editing.</p>
    </aside>
  );
}

export default function HudOverlay({
  hud,
  onHudChange,
  editMode,
  onCloseEditor,
  roomRef,
  roomName,
  latency,
  handicap,
  extrapolation,
  keys,
  geo,
}) {
  const overlayRef = useRef(null);
  const dragRef = useRef(null);
  const [selectedId, setSelectedId] = useState("keystrokes");
  const [previewPosition, setPreviewPosition] = useState(null);
  const [clock, setClock] = useState(() => new Date());
  const [fps, setFps] = useState(null);
  const [inputLag, setInputLag] = useState(null);
  const [match, setMatch] = useState({ red: 0, blue: 0, time: 0 });
  const pressedInputs = usePressedInputs(keys, hud.widgets.keystrokes.visible || editMode);
  const weather = useWeather(geo, hud.widgets.weather.visible);

  useEffect(() => {
    const interval = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const room = roomRef.current;
      const currentFps = room?.renderer?.fps?.();
      setFps(Number.isFinite(currentFps) ? Math.round(currentFps) : null);
      const currentInputLag = room?.renderer?.inputLag?.();
      setInputLag(Number.isFinite(currentInputLag) ? currentInputLag : null);
      const gameState = room?.gameState;
      if (gameState) {
        setMatch({ red: gameState.redScore, blue: gameState.blueScore, time: gameState.timeElapsed });
      }
    }, 500);
    return () => clearInterval(interval);
  }, [roomRef]);

  useEffect(() => {
    if (!editMode) setPreviewPosition(null);
  }, [editMode]);

  const startDrag = (event, widgetId) => {
    if (!editMode || !overlayRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    setSelectedId(widgetId);
    const widget = hud.widgets[widgetId];
    dragRef.current = { widgetId, startX: event.clientX, startY: event.clientY, x: widget.x, y: widget.y };

    const move = (moveEvent) => {
      const drag = dragRef.current;
      const bounds = overlayRef.current?.getBoundingClientRect();
      if (!drag || !bounds) return;
      const x = Math.min(96, Math.max(0, drag.x + ((moveEvent.clientX - drag.startX) / bounds.width) * 100));
      const y = Math.min(92, Math.max(0, drag.y + ((moveEvent.clientY - drag.startY) / bounds.height) * 100));
      setPreviewPosition({ widgetId, x, y });
    };
    const end = () => {
      const drag = dragRef.current;
      setPreviewPosition((preview) => {
        if (drag && preview?.widgetId === drag.widgetId) {
          onHudChange(updateHudWidget(hud, drag.widgetId, { x: preview.x, y: preview.y }));
        }
        return null;
      });
      dragRef.current = null;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end, { once: true });
  };

  const content = {
    keystrokes: <KeystrokesWidget keys={keys} active={pressedInputs} />,
    latency: <><span className="hud-widget__label">PING</span><strong>{latency == null ? "--" : latency} ms</strong></>,
    extrapolation: <><span className="hud-widget__label">EXTRAP</span><strong>{extrapolation ?? 0} ms</strong></>,
    handicap: <><span className="hud-widget__label">HANDICAP</span><strong>{handicap ?? 0} ms</strong></>,
    clock: <><span className="hud-widget__icon">◷</span><strong>{clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</strong></>,
    weather: weather?.temperature_2m != null
      ? <><span className="hud-widget__icon">{weatherIcons[weather.weather_code] || "🌡"}</span><strong>{Math.round(weather.temperature_2m)}°C</strong></>
      : <><span className="hud-widget__icon">🌡</span><strong>{weather?.error || "Loading"}</strong></>,
    fps: <><span className="hud-widget__label">FPS</span><strong>{fps ?? "--"}</strong></>,
    inputLag: <><span className="hud-widget__label">INPUT</span><strong>{inputLag == null ? "--" : inputLag.toFixed(1)} ms</strong></>,
    match: <><strong className="hud-match-red">{match.red}</strong><span>—</span><strong className="hud-match-blue">{match.blue}</strong><span>{formatMatchTime(match.time)}</span></>,
    room: <><span className="hud-widget__label">ROOM</span><strong className="hud-widget__truncate">{roomName || "--"}</strong></>,
  };

  if (!hud.enabled && !editMode) return null;

  return (
    <div ref={overlayRef} className={`hud-overlay${editMode ? " hud-overlay--editing" : ""}`}>
      {Object.entries(HUD_WIDGET_DEFINITIONS).map(([widgetId, definition]) => {
        const widget = hud.widgets[widgetId];
        if (!widget || (!widget.visible && !editMode)) return null;
        const preview = previewPosition?.widgetId === widgetId ? previewPosition : widget;
        return (
          <div
            key={widgetId}
            className={`hud-widget hud-widget--${widgetId}${widget.visible ? "" : " hud-widget--hidden"}${selectedId === widgetId && editMode ? " selected" : ""}`}
            data-hud-widget={widgetId}
            title={editMode ? definition.label : (widgetId === "weather" ? "Weather data by Open-Meteo" : undefined)}
            onPointerDown={(event) => startDrag(event, widgetId)}
            style={{
              left: `${preview.x}%`,
              top: `${preview.y}%`,
              color: widget.textColor,
              backgroundColor: widget.backgroundColor,
              opacity: widget.visible ? widget.opacity : 0.35,
              transform: `scale(${widget.scale})`,
            }}
          >
            {content[widgetId]}
          </div>
        );
      })}
      {editMode && (
        <>
          <div className="hud-editor-banner">HUD editor · drag widgets</div>
          <HudInspector hud={hud} selectedId={selectedId} onChange={onHudChange} onClose={onCloseEditor} />
        </>
      )}
    </div>
  );
}
