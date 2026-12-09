import { useCallback, useRef, useState } from "react";
import { exportHud, HUD_WIDGET_DEFINITIONS, importHud, updateHudWidgets } from "../../features/game/hud/hudConfig.js";
import HudElementPicker, { HudSwitch } from "../../features/game/hud/HudElementPicker.jsx";
import HudProfileBar from "../../features/game/hud/HudProfileBar.jsx";
import { hudFromSnapshot, useHudProfiles } from "../../features/game/hud/hudProfiles.js";

const TOTAL_WIDGETS = Object.keys(HUD_WIDGET_DEFINITIONS).length;

export default function HudContent({ player, setPlayerField, onOpenEditor }) {
  const fileInputRef = useRef(null);
  const [importError, setImportError] = useState("");
  const [importNotice, setImportNotice] = useState("");
  const hud = player.hud;
  const profiles = useHudProfiles(player, setPlayerField);
  const setHud = (nextHud) => setPlayerField("hud", nextHud);
  // The picker memoizes its tiles, so keep the callbacks stable and read the latest HUD from a ref.
  const hudRef = useRef(hud); hudRef.current = hud;
  const setHudRef = useRef(setHud); setHudRef.current = setHud;
  const toggleMany = useCallback((ids, visible) => setHudRef.current(updateHudWidgets(hudRef.current, ids, { visible })), []);
  const toggleOne = useCallback((id, visible) => toggleMany([id], visible), [toggleMany]);
  const setSystemMetric = useCallback((metric, enabled) => setHudRef.current({ ...hudRef.current, systemMetrics: { ...hudRef.current.systemMetrics, [metric]: enabled } }), []);
  const activeCount = Object.values(hud.widgets).filter((widget) => widget.visible).length;
  const handleExport = () => {
    const json = exportHud(hud);
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    const safeName = (profiles.active?.name || "hud").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g, "") || "hud";
    anchor.download = `node-haxball-hud-${safeName}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setImportError("");
    setImportNotice(`"${profiles.active?.name}" exported`);
  };
  const handleImport = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        // Imports go into a new profile so the current layout is never overwritten.
        const name = file.name.replace(/\.json$/i, "").replace(/^node-haxball-hud-?/, "") || "Imported";
        profiles.create(name, importHud(reader.result));
        setImportError("");
        setImportNotice("Imported as a new profile");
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
      <div className={`hud-settings__hero${hud.enabled ? "" : " hud-settings__hero--off"}`}>
        <button type="button" className="hud-settings__power" aria-pressed={hud.enabled} onClick={() => setHud({ ...hud, enabled: !hud.enabled })}>
          <HudSwitch on={hud.enabled} />
          <span><strong>HUD {hud.enabled ? "on" : "off"}</strong><small>{activeCount} of {TOTAL_WIDGETS} elements shown</small></span>
        </button>
        <button type="button" className="hud-settings__edit" onClick={onOpenEditor} disabled={!onOpenEditor} title={onOpenEditor ? "Move and style the elements on screen" : "Available from the room list or a game"}>Edit layout</button>
      </div>
      <div className="hud-settings__options">
        <button type="button" aria-pressed={hud.showDefaultScoreboard} onClick={() => setHud({ ...hud, showDefaultScoreboard: !hud.showDefaultScoreboard })}><HudSwitch on={hud.showDefaultScoreboard} />Default scoreboard</button>
        <button type="button" aria-pressed={hud.snapping !== false} onClick={() => setHud({ ...hud, snapping: hud.snapping === false })}><HudSwitch on={hud.snapping !== false} />Magnetic snapping</button>
      </div>
      <HudProfileBar profiles={profiles} />
      <HudElementPicker hud={hud} detailed onToggle={toggleOne} onToggleMany={toggleMany} onSystemMetric={setSystemMetric} />
      <div className="hud-settings__footer">
        <button type="button" onClick={handleExport}>Export</button>
        <button type="button" onClick={() => fileInputRef.current?.click()}>Import</button>
        <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={handleImport} hidden />
        <button type="button" className="hud-settings__reset" title="Reset this profile to the default layout" onClick={() => setHud(hudFromSnapshot(null, hud))}>Reset profile</button>
        {(importNotice || importError) && <span className={`hud-settings__status${importError ? " hud-settings__status--error" : ""}`}>{importError || importNotice}</span>}
      </div>
    </div>
  );
}
