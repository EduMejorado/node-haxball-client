import { useEffect, useState } from "react";
import { DEFAULT_MEDIA_SHORTCUTS, formatShortcut, isMediaControlSupported, MEDIA_ACTIONS, mediaShortcuts, SHORTCUT_ACTIONS, SHORTS_ACTIONS, shortcutFromEvent } from "./mediaControl.js";
import { pauseMediaShortcuts } from "./useMediaShortcuts.js";

// Keyboard shortcuts for the Music HUD and the short videos (they were in Settings > Input in 1.3).
export default function MediaShortcutsEditor({ stored, setPlayerField }) {
  const shortcuts = mediaShortcuts(stored);
  const [recording, setRecording] = useState(null);
  const [conflict, setConflict] = useState("");

  useEffect(() => {
    if (!recording) return undefined;
    const resume = pauseMediaShortcuts();
    const onKeyDown = (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (event.code === "Escape") { setRecording(null); return; }
      const shortcut = shortcutFromEvent(event);
      if (!shortcut) return; // only modifiers so far
      const owner = SHORTCUT_ACTIONS.find(([action]) => action !== recording && shortcuts[action].includes(shortcut));
      if (owner) { setConflict(`${formatShortcut(shortcut)} is already used for "${owner[1]}"`); return; }
      setConflict("");
      if (!shortcuts[recording].includes(shortcut)) setPlayerField("mediaShortcuts", { ...shortcuts, [recording]: [...shortcuts[recording], shortcut] });
      setRecording(null);
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => { window.removeEventListener("keydown", onKeyDown, true); resume(); };
  }, [recording, shortcuts, setPlayerField]);

  const remove = (action, shortcut) => setPlayerField("mediaShortcuts", { ...shortcuts, [action]: shortcuts[action].filter((value) => value !== shortcut) });

  return <div className="media-shortcuts">
    <div className="media-shortcuts__head">
      <strong>Music and short-video controls</strong>
      <button type="button" onClick={() => { setConflict(""); setPlayerField("mediaShortcuts", { ...DEFAULT_MEDIA_SHORTCUTS }); }}>Reset</button>
    </div>
    {isMediaControlSupported() && <p>Control the music shown in the Music HUD while you play, without pausing. They work even when the widget's buttons are hidden. Volume changes only the music app's volume. Search plays inside the HUD with the YouTube Music desktop app Pear Desktop (API Server plugin on); for Spotify it opens the search in the Spotify app. Combine a key with Alt, Ctrl or Shift so it never clashes with your game keys.</p>}
    {recording && <div className="media-shortcuts__recording">Press the new shortcut for “{SHORTCUT_ACTIONS.find(([action]) => action === recording)?.[1]}”… (Esc cancels)</div>}
    {conflict && <div className="media-shortcuts__conflict">{conflict}</div>}
    {isMediaControlSupported() && MEDIA_ACTIONS.map(([action, label]) => <div key={action} className="inputrow">
      <div>{label}</div>
      {shortcuts[action].map((shortcut) => <div key={shortcut}>{formatShortcut(shortcut)}<i onClick={() => remove(action, shortcut)} className="icon-cancel"></i></div>)}
      <i onClick={() => { setConflict(""); setRecording(action); }} className="icon-plus" title="Add shortcut" />
    </div>)}
    <strong className="media-shortcuts__group">Short videos (TikTok / Reels / Shorts)</strong>
    <p>For the "Short videos" HUD element: show or hide it (hiding pauses the video and, in split screen, gives the game the whole window back), change video, pause and mute, without leaving the game.</p>
    {SHORTS_ACTIONS.map(([action, label]) => <div key={action} className="inputrow">
      <div>{label}</div>
      {shortcuts[action].map((shortcut) => <div key={shortcut}>{formatShortcut(shortcut)}<i onClick={() => remove(action, shortcut)} className="icon-cancel"></i></div>)}
      <i onClick={() => { setConflict(""); setRecording(action); }} className="icon-plus" title="Add shortcut" />
    </div>)}
  </div>;
}
