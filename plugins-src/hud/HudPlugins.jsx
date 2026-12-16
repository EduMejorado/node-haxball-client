import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { HudSwitch } from "./HudElementPicker.jsx";
import { OptionToggle, RangeNumber } from "./HudControls.jsx";

// Every plugin (app.plugins, API v3) with the HUD's own look: a tile per plugin to turn it on and
// off, and its settings with the editor's controls, as an element of the HUD is edited. Settings →
// Plugins keeps the client's plain list. Used by the editor's Plugins tab and by Settings → HUD.

// Names and marks of the plugins that come with the client; any other plugin (one of the official
// client, or anyone's) shows its own name and the default mark.
const KNOWN = {
  autoJoin: { label: "Auto Join", mark: "↻" },
  clips: { label: "Clips & replays", mark: "▶" },
  discordPresence: { label: "Discord Rich Presence", mark: "◉" },
  modifyPlayerPing: { label: "Modify ping", mark: "≋" },
};
const DEFAULT_MARK = "⚙";
const SELF = "hud"; // the HUD itself: its switch is the HUD on/off of its own settings

// "showRoomName" -> "Show room name"
const humanize = (name) => name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])(?=[a-z])/g, (m) => m.toLowerCase())
  .replace(/\b(gif|fps|url|id)\b/gi, (w) => w.toUpperCase());

const labelOf = (plugin) => KNOWN[plugin.name]?.label ?? humanize(plugin.name);
const markOf = (plugin) => KNOWN[plugin.name]?.mark ?? DEFAULT_MARK;

// list() builds a new array each time: keep one snapshot per change for React.
function usePlugins(api) {
  const store = useMemo(() => {
    let snapshot = api ? api.list() : [];
    return {
      subscribe: (listener) => (api ? api.subscribe(() => { snapshot = api.list(); listener(); }) : () => {}),
      get: () => snapshot,
    };
  }, [api]);
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}

function KeyField({ label, value, onChange }) {
  const [listening, setListening] = useState(false);
  useEffect(() => {
    if (!listening) return undefined;
    const onKey = (event) => {
      event.preventDefault();
      event.stopPropagation();
      setListening(false);
      if (event.key !== "Escape") onChange([event.code]);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [listening, onChange]);
  const keys = Array.isArray(value) && value.length ? value.join(" / ") : "None";
  return <label className="hud-editor-option hud-plugin-key"><span>{label}</span>
    <button type="button" className={listening ? "active" : ""} onClick={() => setListening((on) => !on)}>{listening ? "Press a key…" : keys}</button>
  </label>;
}

function VariableControl({ plugin, variable, api }) {
  const label = humanize(variable.name);
  const set = (value) => api.setVariable(plugin.name, variable.name, value);
  const { type, range, value } = variable;
  switch (type) {
    case "Boolean":
      return <OptionToggle label={label} checked={!!value} onChange={set} />;
    case "Integer":
    case "Number":
      if (range?.min != null && range?.max != null) {
        return <RangeNumber label={label} value={Number(value) || 0} min={range.min} max={range.max} step={range.step ?? (type === "Integer" ? 1 : 0.1)} onChange={set} />;
      }
      return <label className="hud-editor-control hud-plugin-field"><span>{label}</span>
        <input type="number" step={type === "Integer" ? 1 : "any"} value={value ?? ""} onChange={(event) => event.target.value !== "" && set(type === "Integer" ? Math.round(Number(event.target.value)) : Number(event.target.value))} />
      </label>;
    case "PlayerId":
    case "Team":
    case "TeamWithSpec":
      return <label className="hud-editor-control hud-plugin-field"><span>{label}</span>
        <input type="number" step={1} value={value ?? ""} onChange={(event) => event.target.value !== "" && set(Math.round(Number(event.target.value)))} />
      </label>;
    case "String":
      // range.options: the allowed values (or [value, label] pairs), shown as a dropdown.
      if (Array.isArray(range?.options) && range.options.length) {
        const options = range.options.map((option) => (Array.isArray(option) ? [String(option[0]), String(option[1] ?? option[0])] : [String(option), String(option)]));
        return <label className="hud-editor-control hud-plugin-field"><span>{label}</span>
          <select value={value ?? ""} onChange={(event) => set(event.target.value)}>
            {!options.some(([v]) => v === value) && <option value={value ?? ""}>{value == null || value === "" ? "-" : String(value)}</option>}
            {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
          </select>
        </label>;
      }
      return <label className="hud-editor-control hud-plugin-field hud-plugin-field--text"><span>{label}</span>
        <input type="text" value={value ?? ""} maxLength={range?.max} onChange={(event) => set(event.target.value)} />
      </label>;
    case "Color": {
      // Numbers (0xRRGGBB, -1 = none) as node-haxball and Settings → Plugins keep them; text colors as they are.
      if (typeof value === "string") {
        return <label className="hud-editor-control hud-plugin-field"><span>{label}</span>
          <input type="color" value={value} onChange={(event) => set(event.target.value)} />
        </label>;
      }
      const none = value == null || value < 0;
      const toHex = (n) => "#" + ((n >>> 0) & 0xffffff).toString(16).padStart(6, "0");
      return <label className="hud-editor-control hud-plugin-field"><span>{label}</span>
        <input type="color" value={toHex(none ? 0xffffff : value)} disabled={none} onChange={(event) => set(parseInt(event.target.value.slice(1), 16))} />
        <span className="hud-plugin-none"><input type="checkbox" checked={none} onChange={(event) => set(event.target.checked ? -1 : 0xffffff)} /> None</span>
      </label>;
    }
    case "Keys":
      return <KeyField label={label} value={value} onChange={set} />;
    case "File":
      // A file from the computer, for this session (like the settings' file fields).
      return <label className="hud-editor-option hud-plugin-action" title={variable.description}><span>{label}</span>
        <span className="hud-plugin-file">{value?.name && <small title={value.name}>{value.name}</small>}
          <button type="button" onClick={(event) => event.currentTarget.nextElementSibling.click()}>Choose…</button>
          <input type="file" hidden onChange={(event) => event.target.files?.[0] && set(event.target.files[0])} />
        </span>
      </label>;
    case "Void":
      return <div className="hud-editor-option hud-plugin-action"><span>{label}</span>
        <button type="button" disabled={!variable.runnable} title={variable.runnable ? variable.description : "In a room with the plugin on"} onClick={() => api.run(plugin.name, variable.name)}>Run</button>
      </div>;
    default:
      return <div className="hud-editor-option hud-plugin-action"><span>{label}</span><small>Settings → Plugins</small></div>;
  }
}

function PluginSettings({ plugin, api }) {
  // Actions (Void) last, after what is set up. range.showWhen ({ otherVariable: [values] }) hides a
  // setting while that other one has another value (a style's settings while that style is chosen).
  const valueOf = (name) => plugin.variables.find((v) => v.name === name)?.value;
  const shown = (variable) => {
    const when = variable.range?.showWhen;
    if (!when || typeof when !== "object") return true;
    return Object.entries(when).every(([name, values]) => (Array.isArray(values) ? values : [values]).some((v) => String(v) === String(valueOf(name))));
  };
  const variables = plugin.variables.filter(shown).sort((a, b) => (a.type === "Void") - (b.type === "Void"));
  return <div className="hud-plugin-settings">
    <h5 className="hud-editor-section" title={plugin.description}>{labelOf(plugin)}{plugin.version != null && <small> v{plugin.version}</small>}</h5>
    {!plugin.enabled && <p className="hud-editor-panel__hint">Off: turn it on above for these settings to take effect.</p>}
    {/* Only the controls: each description is the tooltip of its row. */}
    {variables.map((variable) => <div key={variable.name} className="hud-plugin-variable" title={variable.description}>
      <VariableControl plugin={plugin} variable={variable} api={api} />
    </div>)}
    {!variables.length && <p className="hud-editor-panel__hint">This plugin has no settings.</p>}
  </div>;
}

function PluginTile({ plugin, selected, onToggle, onSelect }) {
  const broken = !!plugin.error;
  return <div className={`hud-picker-tile${plugin.enabled ? " hud-picker-tile--on" : ""}${selected ? " hud-picker-tile--selected" : ""}`}>
    <button type="button" className="hud-picker-tile__toggle" aria-pressed={plugin.enabled} disabled={broken} title={broken ? plugin.error : plugin.description} onClick={() => onToggle(plugin, !plugin.enabled)}>
      <span className="hud-picker-tile__preview"><span className="hud-picker-sample hud-plugin-mark">{markOf(plugin)}</span></span>
      <span className="hud-picker-tile__copy">
        <strong>{labelOf(plugin)}</strong>
        {broken && <small>Could not be loaded</small>}
      </span>
      <HudSwitch on={plugin.enabled} />
    </button>
    {!broken && <button type="button" className="hud-picker-tile__edit" title={`Settings of ${labelOf(plugin)}`} aria-label={`Settings of ${labelOf(plugin)}`} onClick={() => onSelect(selected ? null : plugin.name)}>✎</button>}
  </div>;
}

/**
 * props:
 *  api: app.plugins (null without API 3: shows nothing)
 *  detailed: the wider layout of Settings → HUD; compact in the editor
 */
export default function HudPlugins({ api, detailed = false }) {
  const plugins = usePlugins(api).filter((plugin) => plugin.name !== SELF);
  const [selectedName, setSelectedName] = useState(null);
  const [error, setError] = useState("");
  if (!api) return null;
  const selected = plugins.find((plugin) => plugin.name === selectedName) ?? null;
  const toggle = (plugin, on) => {
    setError("");
    try {
      api.setEnabled(plugin.name, on);
    } catch (e) {
      setError(e?.message ?? String(e));
    }
  };
  const onCount = plugins.filter((plugin) => plugin.enabled).length;
  return <div className={`hud-picker hud-plugins${detailed ? " hud-picker--detailed" : ""}`}>
    <section className="hud-picker__group">
      <h4>Plugins<span>{onCount}/{plugins.length}</span></h4>
      <div className="hud-picker__grid">
        {plugins.map((plugin) => <PluginTile key={plugin.name} plugin={plugin} selected={plugin === selected} onToggle={toggle} onSelect={setSelectedName} />)}
      </div>
      {!plugins.length && <p className="hud-picker__empty">No plugins.</p>}
    </section>
    {error && <p className="hud-editor-panel__hint hud-plugins__error">{error}</p>}
    {selected ? <PluginSettings plugin={selected} api={api} /> : <p className="hud-editor-panel__hint">Click a tile to turn a plugin on or off. ✎ opens its settings.</p>}
  </div>;
}
