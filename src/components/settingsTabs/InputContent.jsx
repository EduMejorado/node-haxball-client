import { useCallback } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { DEFAULT_MEDIA_SHORTCUTS, formatShortcut, isMediaControlSupported, MEDIA_ACTIONS, mediaShortcuts, SHORTCUT_ACTIONS, SHORTS_ACTIONS, shortcutFromEvent } from "../../features/game/hud/mediaControl.js";
import { pauseMediaShortcuts } from "../../features/game/hud/useMediaShortcuts.js";

const MOUSE_BUTTON_NAMES = {
  0: "Mouse Left",
  1: "Mouse Middle",
  2: "Mouse Right",
};

const formatKeyLabel = (key) => {
  if (key.startsWith("Mouse")) {
    const button = key.replace("Mouse", "");
    return MOUSE_BUTTON_NAMES[button] ?? key;
  }
  return key;
};

function MediaShortcutsEditor({ stored, setPlayerField }) {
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

export default function InputContent({ player, setPlayerField }) {
  const [keys, setKeys] = useState(player.keys);
  const [waitingForKey, setWaitingForKey] = useState(null);

  const bindKey = useCallback((newKey) => {
    setKeys((prevKeys) => {
      const updatedKeys = { ...prevKeys };
      if (!updatedKeys[waitingForKey].includes(newKey)) {
        updatedKeys[waitingForKey] = [...updatedKeys[waitingForKey], newKey];
      }
      setPlayerField("keys", updatedKeys);
      return updatedKeys;
    });
    setWaitingForKey(null);
  }, [setPlayerField, waitingForKey]);
  
  const handleKeyDown = useCallback((event) => {
    if (!waitingForKey) return;
    event.preventDefault();
    bindKey(event.code);
  }, [waitingForKey, bindKey]);

  const handleMouseDown = useCallback((event) => {
    if (!waitingForKey) return;
    event.preventDefault();
    bindKey(`Mouse${event.button}`);
  }, [waitingForKey, bindKey]);

  const handleContextMenu = useCallback((event) => {
    if (waitingForKey) event.preventDefault();
  }, [waitingForKey]);

  const handleRemoveKey = (action, key) => {
    setKeys((prevKeys) => {
      const updatedKeys = { ...prevKeys };
      updatedKeys[action] = updatedKeys[action].filter((k) => k !== key);
      setPlayerField("keys", updatedKeys);
      return updatedKeys;
    });
  };

  useEffect(() => {
    if (waitingForKey) {
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("mousedown", handleMouseDown);
      window.addEventListener("contextmenu", handleContextMenu);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("mousedown", handleMouseDown);
        window.removeEventListener("contextmenu", handleContextMenu);
      };
    }
  }, [handleKeyDown, handleMouseDown, handleContextMenu, waitingForKey]);

  return (
    <div className="section selected">
        {waitingForKey && (
            <div style={{margin:0, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
                Press a key or click a mouse button to bind for {waitingForKey} action...
            </div>
        )} 
        {Object.keys(keys).map((action) => (
            <div key={action} className="inputrow">
                <div>
                    {action.charAt(0).toUpperCase() + action.slice(1)}
                </div>
                {keys[action].map((key) => {
                    return (
                    <div key={key}>
                        {formatKeyLabel(key)}
                        {<i onClick={()=>handleRemoveKey(action, key)} className="icon-cancel"></i>}
                    </div>
                )})}

                <i onClick={()=>setWaitingForKey(action)} className="icon-plus"/>
            </div>
        ))}
        {<MediaShortcutsEditor stored={player.mediaShortcuts} setPlayerField={setPlayerField} />}
    </div>
  );    
}