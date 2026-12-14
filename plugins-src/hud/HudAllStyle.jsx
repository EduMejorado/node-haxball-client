import { useState } from "react";
import { RangeNumber } from "./HudControls.jsx";
import { updateHudWidgets } from "./hudConfig.js";

// The look of every element at once (Elements tab): colors, opacity and background. Only the look:
// positions, sizes and each element's own options stay as they are. Hidden elements change too, so
// they match when they are turned on.

const DEFAULT_BG_OPACITY = 0.82;
const bgOpacityOf = (widget) => widget.backgroundOpacity ?? widget.opacity ?? DEFAULT_BG_OPACITY;

export default function HudAllStyle({ hud, onChange }) {
  const [open, setOpen] = useState(false);
  const ids = Object.keys(hud.widgets);
  const widgets = Object.values(hud.widgets);
  if (!widgets.length) return null;
  // Values shown: those of the first visible element; "mixed" when the elements differ.
  const reference = widgets.find((widget) => widget.visible) ?? widgets[0];
  const mixed = (read) => new Set(widgets.map(read)).size > 1;
  const label = (text, read) => (mixed(read) ? `${text} · mixed` : text);
  const change = (patch) => onChange(updateHudWidgets(hud, ids, patch));
  const backgroundOn = widgets.every((widget) => widget.backgroundEnabled !== false);

  return <fieldset className="hud-editor-advanced hud-all-style">
    <legend><button type="button" className="hud-all-style__toggle" aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? "▾" : "▸"} Look of all elements</button></legend>
    {open && <>
      <RangeNumber label={label("Content", (w) => w.contentOpacity ?? 1)} value={Math.round((reference.contentOpacity ?? 1) * 100)} min={0} max={100} step={1} suffix="%" onChange={(value) => change({ contentOpacity: value / 100 })} />
      <label className="hud-editor-checkbox"><span>{label("Background", (w) => w.backgroundEnabled !== false)}</span><input type="checkbox" checked={backgroundOn} onChange={(event) => change({ backgroundEnabled: event.target.checked })} /></label>
      <RangeNumber label={label("BG opacity", bgOpacityOf)} value={Math.round(bgOpacityOf(reference) * 100)} min={0} max={100} step={1} suffix="%" onChange={(value) => change({ backgroundOpacity: value / 100, opacity: undefined })} />
      <label><span>{label("Text color", (w) => w.textColor)}</span><input type="color" value={reference.textColor || "#ffffff"} onChange={(event) => change({ textColor: event.target.value })} /></label>
      <label><span>{label("Background color", (w) => w.backgroundColor)}</span><input type="color" value={reference.backgroundColor || "#111619"} onChange={(event) => change({ backgroundColor: event.target.value })} /></label>
      <p className="hud-editor-panel__hint">Changes every element, hidden ones too. Positions and sizes stay; each element can still be changed alone in Edit.</p>
    </>}
  </fieldset>;
}
