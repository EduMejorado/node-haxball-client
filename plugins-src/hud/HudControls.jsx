// The HUD editor's controls, shared by the element settings and the plugin settings (HudPlugins.jsx).

export function RangeNumber({ label, value, min, max, step, suffix = "", onChange }) {
  const update = (event) => onChange(Math.min(max, Math.max(min, Number(event.target.value))));
  return <label className="hud-editor-control"><span>{label}</span><input type="range" min={min} max={max} step={step} value={value} onChange={update} /><span className="hud-number"><input type="number" min={min} max={max} step={step} value={value} onChange={update} />{suffix}</span></label>;
}

export function OptionToggle({ label, checked, onChange }) {
  return <label className="hud-editor-option"><span>{label}</span><button type="button" className={checked ? "active" : ""} aria-pressed={checked} onClick={() => onChange(!checked)}>{checked ? "ON" : "OFF"}</button></label>;
}
