import { cloneDefaultHud, HUD_CATEGORIES, HUD_WIDGET_DEFINITIONS, updateHudWidget } from "../../features/game/hud/hudConfig.js";

const systemLabels = { cpu: "CPU", gpu: "GPU", memory: "RAM / Memory", processMemory: "App memory", vram: "VRAM", temperature: "Temperature", battery: "Battery" };

export default function HudContent({ player, setPlayerField, onOpenEditor }) {
  const hud = player.hud;
  const setHud = (nextHud) => setPlayerField("hud", nextHud);
  const setWidget = (widgetId, patch) => setHud(updateHudWidget(hud, widgetId, patch));

  return (
    <div className="section selected hud-settings">
      <div className="hud-settings__actions">
        <button onClick={onOpenEditor} disabled={!onOpenEditor}>Edit layout</button>
        <button onClick={() => setHud(cloneDefaultHud())}>Reset HUD</button>
      </div>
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
        {HUD_CATEGORIES.map((category) => <section key={category} className="hud-settings__category"><h3>{category}</h3>{Object.entries(HUD_WIDGET_DEFINITIONS).filter(([, definition]) => definition.category === category).map(([widgetId, definition]) => (
          <label key={widgetId} className="hud-settings__widget"><span>{definition.label}</span><input type="checkbox" checked={hud.widgets[widgetId]?.visible ?? false} onChange={(event) => setWidget(widgetId, { visible: event.target.checked })} /></label>
        ))}</section>)}
        <section className="hud-settings__category"><h3>System metrics</h3>{Object.entries(systemLabels).map(([metric, label]) => <label key={metric} className="hud-settings__widget"><span>{label}</span><input type="checkbox" checked={hud.systemMetrics?.[metric] ?? false} onChange={(event) => setHud({ ...hud, systemMetrics: { ...hud.systemMetrics, [metric]: event.target.checked } })} /></label>)}</section>
      </div>
      <p className="hud-settings__hint">
        {!onOpenEditor && "Join a room to open the visual layout editor. "}
        The weather widget uses the approximate coordinates already stored in your player profile and only requests data from Open-Meteo while visible.
      </p>
    </div>
  );
}
