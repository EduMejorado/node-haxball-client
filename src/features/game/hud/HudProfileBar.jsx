import { useEffect, useRef, useState } from "react";

// Profile switcher for HUD layouts. "full" (Settings > HUD) lists every profile with rename,
// duplicate, new and delete; "compact" (layout editor) is a dropdown plus duplicate.

function RenameInput({ initial, onDone }) {
  const [value, setValue] = useState(initial);
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); ref.current?.select(); }, []);
  const finish = (save) => onDone(save ? value : null);
  return <input ref={ref} className="hud-profiles__rename" value={value} maxLength={32} aria-label="Profile name"
    onChange={(event) => setValue(event.target.value)}
    onBlur={() => finish(true)}
    onKeyDown={(event) => {
      event.stopPropagation(); // keep typing away from game and editor shortcuts
      if (event.key === "Enter") finish(true);
      if (event.key === "Escape") finish(false);
    }} />;
}

export default function HudProfileBar({ profiles, variant = "full" }) {
  const [renamingId, setRenamingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  useEffect(() => { setConfirmDelete(false); }, [profiles.activeId]);
  const { items, activeId, active } = profiles;

  if (variant === "compact") {
    return <div className="hud-profiles hud-profiles--compact">
      <span>Profile</span>
      <select value={activeId} onChange={(event) => profiles.switchTo(event.target.value)} aria-label="HUD profile">
        {items.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select>
      <button type="button" title="Duplicate this profile" onClick={() => profiles.create(`${active?.name || "Profile"} copy`, "current")}>⧉</button>
    </div>;
  }

  const finishRename = (id, name) => {
    if (name != null) profiles.rename(id, name);
    setRenamingId(null);
  };
  const createAndRename = (source) => setRenamingId(profiles.create(source === "current" ? `${active?.name || "Profile"} copy` : "New profile", source));

  return <div className="hud-profiles">
    <div className="hud-profiles__header">
      <strong>Profiles</strong>
      <small>Layouts and colors only · separate from the theme</small>
    </div>
    <div className="hud-profiles__list" role="listbox" aria-label="HUD profiles">
      {items.map((item) => item.id === renamingId
        ? <RenameInput key={item.id} initial={item.name} onDone={(name) => finishRename(item.id, name)} />
        : <button key={item.id} type="button" role="option" aria-selected={item.id === activeId} className={`hud-profiles__item${item.id === activeId ? " active" : ""}`}
          title={item.id === activeId ? "Active profile · double-click to rename" : `Switch to ${item.name}`}
          onClick={() => profiles.switchTo(item.id)} onDoubleClick={() => setRenamingId(item.id)}>{item.name}</button>)}
      <button type="button" className="hud-profiles__add" title="New profile with the default layout" onClick={() => createAndRename("default")}>+ New</button>
    </div>
    <div className="hud-profiles__actions">
      <button type="button" onClick={() => setRenamingId(activeId)}>Rename</button>
      <button type="button" onClick={() => createAndRename("current")}>Duplicate</button>
      <button type="button" className={confirmDelete ? "danger" : ""} disabled={items.length < 2}
        title={items.length < 2 ? "You need at least one profile" : undefined}
        onClick={() => { if (confirmDelete) { profiles.remove(activeId); setConfirmDelete(false); } else setConfirmDelete(true); }}
        onBlur={() => setConfirmDelete(false)}>{confirmDelete ? `Delete "${active?.name}"?` : "Delete"}</button>
    </div>
  </div>;
}
