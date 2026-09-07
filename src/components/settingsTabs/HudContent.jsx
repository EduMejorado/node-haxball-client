import { useRef, useState } from "react";
import { cloneDefaultHud, exportHud, HUD_CATEGORIES, HUD_WIDGET_DEFINITIONS, importHud, updateHudWidget } from "../../features/game/hud/hudConfig.js";

const systemLabels = {
  cpu: ["CPU", "Total processor usage."],
  gpu: ["GPU", "Graphics processor usage when Windows exposes the counter."],
  memory: ["RAM / Memory", "Percentage of system memory currently in use."],
  processMemory: ["App memory", "Memory used by this client process."],
  vram: ["VRAM", "Dedicated graphics memory currently in use."],
  temperature: ["Temperature", "Hardware temperature when the system sensor is available."],
  battery: ["Battery", "Current battery charge percentage."],
};

export default function HudContent({ player, setPlayerField, onOpenEditor }) {
  const fileInputRef = useRef(null);
  const [importError, setImportError] = useState("");
  const [importNotice, setImportNotice] = useState("");
  const hud = player.hud;
  const setHud = (nextHud) => setPlayerField("hud", nextHud);
  const setWidget = (widgetId, patch) => setHud(updateHudWidget(hud, widgetId, patch));
  const handleExport = () => {
    const json = exportHud(hud);
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "node-haxball-hud.json";
    anchor.click();
    URL.revokeObjectURL(url);
    setImportError("");
    setImportNotice("HUD exported");
  };
  const handleImport = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        setHud(importHud(reader.result));
        setImportError("");
        setImportNotice("HUD imported");
      } catch {
        setImportNotice("");
        setImportError("Invalid HUD file");
      }
    };
    reader.onerror = () => { setImportNotice(""); setImportError("Could not read HUD file"); };
    reader.readAsText(file);
  };

  return (
    <div className="section selected hud-settings">
      <div className="hud-settings__actions">
        <button onClick={onOpenEditor} disabled={!onOpenEditor}>Edit layout</button>
        <button onClick={() => setHud(cloneDefaultHud())}>Reset HUD</button>
      </div>
      <div className="hud-settings__actions hud-settings__actions--presets">
        <button onClick={handleExport}>Export HUD</button>
        <button onClick={() => fileInputRef.current?.click()}>Import HUD</button>
        <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={handleImport} hidden />
      </div>
      {(importNotice || importError) && <p className={`hud-settings__status${importError ? " hud-settings__status--error" : ""}`}>{importError || importNotice}{importNotice === "HUD imported" && " · Last.fm credentials must be entered again if used."}</p>}
      <label className="hud-settings__master">
        <span>HUD enabled</span>
        <input type="checkbox" checked={hud.enabled} onChange={(event) => setHud({ ...hud, enabled: event.target.checked })} />
      </label>
      <label className="hud-settings__master hud-settings__master--secondary">
        <span>Default scoreboard</span>
        <input type="checkbox" checked={hud.showDefaultScoreboard} onChange={(event) => setHud({ ...hud, showDefaultScoreboard: event.target.checked })} />
      </label>
      <label className="hud-settings__master hud-settings__master--secondary"><span>Magnetic snapping</span><input type="checkbox" checked={hud.snapping !== false} onChange={(event) => setHud({ ...hud, snapping: event.target.checked })} /></label>
      <div className="hud-settings__scroll">
        <h2 className="hud-settings__list-title">HUD elements</h2>
        {HUD_CATEGORIES.map((category) => <section key={category} className="hud-settings__category"><h3>{category}</h3>{Object.entries(HUD_WIDGET_DEFINITIONS).filter(([, definition]) => definition.category === category).map(([widgetId, definition]) => (
          <label key={widgetId} className="hud-settings__widget"><span><strong>{definition.label}</strong><small>{definition.description}</small></span><input type="checkbox" checked={hud.widgets[widgetId]?.visible ?? false} onChange={(event) => setWidget(widgetId, { visible: event.target.checked })} /></label>
        ))}</section>)}
        <section className="hud-settings__category"><h3>System metrics</h3>{Object.entries(systemLabels).map(([metric, [label, description]]) => <label key={metric} className="hud-settings__widget"><span><strong>{label}</strong><small>{description}</small></span><input type="checkbox" checked={hud.systemMetrics?.[metric] ?? false} onChange={(event) => setHud({ ...hud, systemMetrics: { ...hud.systemMetrics, [metric]: event.target.checked } })} /></label>)}</section>
      </div>
      <p className="hud-settings__hint">
        {!onOpenEditor && "Join a room to open the visual layout editor. "}
        Weather only requests Open-Meteo while visible. Music HUD uses Last.fm as a bridge for Spotify, YouTube Music, and other scrobbling-compatible players; configure it in the layout editor.
      </p>
    </div>
  );
}
