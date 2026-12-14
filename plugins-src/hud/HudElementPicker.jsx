import { memo, useMemo, useState } from "react";
import { HUD_CATEGORIES, HUD_WIDGET_DEFINITIONS } from "./hudConfig.js";

// Shared HUD element picker: used by Settings > HUD and by the in-game layout editor.
// Each tile shows a miniature of what the element looks like on screen, so users pick by sight
// instead of reading a list of names.

const WIDGET_IDS = Object.keys(HUD_WIDGET_DEFINITIONS);

const Stat = ({ label, value }) => <span className="hud-picker-sample__stat"><small>{label}</small><b>{value}</b></span>;

// Built on first use: as a plugin, the client's React is not there yet when this file loads.
let samples = null;
const getSamples = () => samples ??= {
  keystrokes: <span className="hud-picker-sample__keys"><i /><i className="on">W</i><i /><i>A</i><i>S</i><i className="on">D</i></span>,
  nick: <Stat label="NICK" value="Player" />,
  avatar: <span className="hud-picker-sample__avatar">10</span>,
  room: <Stat label="ROOM" value="Futsal 3v3" />,
  map: <Stat label="MAP" value="Classic" />,
  teamColors: <span className="hud-picker-sample__shirts"><i style={{ background: "#e56e56" }} /><i style={{ background: "#5689e5" }} /></span>,
  latency: <Stat label="PING" value="32 ms" />,
  network: <Stat label="LOSS" value="0.0%" />,
  extrapolation: <Stat label="EXTRAP" value="50 ms" />,
  handicap: <Stat label="HCP" value="0 ms" />,
  fps: <Stat label="FPS" value="144" />,
  inputLag: <Stat label="INPUT" value="4.2 ms" />,
  render: <Stat label="RENDER" value="1.1 ms" />,
  system: <><Stat label="CPU" value="12%" /><Stat label="GPU" value="31%" /></>,
  match: <span className="hud-picker-sample__score"><b className="red">2</b><small>02:31</small><b className="blue">1</b></span>,
  possession: <span className="hud-picker-sample__possession"><i style={{ flexGrow: 54 }} /><i style={{ flexGrow: 46 }} /></span>,
  shots: <Stat label="SHOTS" value="3 : 2" />,
  streak: <Stat label="STREAK" value="×3" />,
  goalFeed: <Stat label="⚽ 12'" value="Player" />,
  ballSpeed: <Stat label="BALL" value="720 px/s" />,
  clock: <Stat label="🕒" value="20:19" />,
  weather: <Stat label="☀" value="27°C" />,
  radar: <span className="hud-picker-sample__radar"><i className="r" style={{ left: "28%", top: "40%" }} /><i className="r" style={{ left: "38%", top: "68%" }} /><i className="b" style={{ left: "66%", top: "35%" }} /><i className="b" style={{ left: "72%", top: "62%" }} /><i className="ball" style={{ left: "52%", top: "52%" }} /></span>,
  shorts: <span className="hud-picker-sample__shorts"><i>▶</i></span>,
  music: <span className="hud-picker-sample__music"><i>♫</i><span><b>Track</b><small>Artist</small></span></span>,
};

const SYSTEM_METRICS = { cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "App memory", vram: "VRAM", temperature: "Temperature", battery: "Battery" };

export function HudSwitch({ on }) {
  return <span className={`hud-switch${on ? " hud-switch--on" : ""}`} aria-hidden="true"><i /></span>;
}

const normalize = (value) => value.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "");

const HudPickerTile = memo(function HudPickerTile({ id, active, detailed, selected, onToggle, onEdit }) {
  const definition = HUD_WIDGET_DEFINITIONS[id];
  return <div className={`hud-picker-tile${active ? " hud-picker-tile--on" : ""}${selected ? " hud-picker-tile--selected" : ""}`}>
    <button type="button" className="hud-picker-tile__toggle" aria-pressed={active} title={definition.description} data-hud-toggle={id} onClick={() => onToggle(id, !active)}>
      <span className="hud-picker-tile__preview"><span className="hud-picker-sample">{getSamples()[id]}</span></span>
      <span className="hud-picker-tile__copy">
        <strong>{definition.label}</strong>
        {detailed && <small>{definition.description}</small>}
      </span>
      <HudSwitch on={active} />
    </button>
    {onEdit && active && <button type="button" className="hud-picker-tile__edit" title={`Edit ${definition.label}`} aria-label={`Edit ${definition.label}`} onClick={() => onEdit(id)}>✎</button>}
  </div>;
});

/**
 * props:
 *  hud, onToggle(id, visible), onToggleMany(ids, visible)
 *  detailed: show descriptions (Settings); compact tiles otherwise (editor)
 *  selectedIds / onEdit(id): editor only, highlights and opens the selected element
 *  onSystemMetric(id, enabled): shows the System metric chips when System is on (Settings)
 */
export default function HudElementPicker({ hud, onToggle, onToggleMany, detailed = false, selectedIds, onEdit, onSystemMetric }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const isOn = (id) => hud.widgets[id]?.visible === true;
  const activeCount = WIDGET_IDS.filter(isOn).length;

  const visibleIds = useMemo(() => {
    const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
    return WIDGET_IDS.filter((id) => {
      const definition = HUD_WIDGET_DEFINITIONS[id];
      if (filter === "on" && !hud.widgets[id]?.visible) return false;
      if (filter !== "all" && filter !== "on" && definition.category !== filter) return false;
      const haystack = normalize(`${definition.label} ${definition.description} ${definition.category}`);
      return words.every((word) => haystack.includes(word));
    });
  }, [filter, hud.widgets, query]);

  const groups = HUD_CATEGORIES.map((category) => [category, visibleIds.filter((id) => HUD_WIDGET_DEFINITIONS[id].category === category)]).filter(([, ids]) => ids.length);
  const allVisibleOn = visibleIds.length > 0 && visibleIds.every(isOn);
  const filters = [["all", "All"], ["on", `On · ${activeCount}`], ...HUD_CATEGORIES.map((category) => [category, category])];

  return <div className={`hud-picker${detailed ? " hud-picker--detailed" : ""}`}>
    <div className="hud-picker__toolbar">
      <label className="hud-picker__search">
        <span aria-hidden="true">⌕</span>
        <input type="search" value={query} placeholder="Search elements" onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape" && query) { event.stopPropagation(); setQuery(""); } }} />
      </label>
      <button type="button" className="hud-picker__bulk" disabled={!visibleIds.length} onClick={() => onToggleMany(visibleIds, !allVisibleOn)}>
        {allVisibleOn ? "Hide" : "Show"} {visibleIds.length === WIDGET_IDS.length ? "all" : `${visibleIds.length}`}
      </button>
    </div>
    <div className="hud-picker__filters" role="tablist">
      {filters.map(([value, label]) => <button key={value} type="button" role="tab" aria-selected={filter === value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>{label}</button>)}
    </div>
    <div className="hud-picker__body">
      {groups.map(([category, ids]) => <section key={category} className="hud-picker__group">
        <h4>{category}<span>{ids.filter(isOn).length}/{ids.length}</span></h4>
        <div className="hud-picker__grid">
          {ids.map((id) => <HudPickerTile key={id} id={id} active={isOn(id)} detailed={detailed} selected={selectedIds?.includes(id)} onToggle={onToggle} onEdit={onEdit} />)}
        </div>
        {onSystemMetric && category === "Performance" && ids.includes("system") && isOn("system") && <div className="hud-picker__metrics">
          <span>System shows</span>
          {Object.entries(SYSTEM_METRICS).map(([metric, label]) => {
            const enabled = hud.systemMetrics?.[metric] === true;
            return <button key={metric} type="button" aria-pressed={enabled} className={enabled ? "active" : ""} onClick={() => onSystemMetric(metric, !enabled)}>{label}</button>;
          })}
        </div>}
      </section>)}
      {!groups.length && <p className="hud-picker__empty">{filter === "on" && !query ? "No elements are on yet." : "No elements match your search."}</p>}
    </div>
  </div>;
}
