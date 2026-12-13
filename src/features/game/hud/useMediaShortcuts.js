import { useEffect } from "react";
import { isMediaControlSupported, mediaShortcuts, requestMusicSearch, sendMediaCommand, shortcutFromEvent } from "./mediaControl.js";
import { sendShortVideoCommand } from "./shortVideos.js";

const REPEATABLE = new Set(["volumeUp", "volumeDown"]);
let paused = 0;

/** While a settings screen records a new key, shortcuts must not swallow it. */
export function pauseMediaShortcuts() {
  paused++;
  return () => { paused = Math.max(0, paused - 1); };
}

/**
 * Global media shortcuts while the game (or room list) is open. Runs in the capture phase and
 * stops the event, so a matching combo never reaches the game's own key handling.
 */
export default function useMediaShortcuts(stored) {
  useEffect(() => {
    const mediaSupported = isMediaControlSupported();
    const actions = new Map();
    Object.entries(mediaShortcuts(stored)).forEach(([action, list]) => {
      if (mediaSupported || action.startsWith("shorts")) list.forEach((shortcut) => actions.set(shortcut, action));
    });
    if (!actions.size) return undefined;
    const onKeyDown = (event) => {
      if (paused) return;
      const target = event.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) return;
      const shortcut = shortcutFromEvent(event);
      const action = shortcut && actions.get(shortcut);
      if (!action) return;
      // Without a Music HUD on screen there is no search box to open: let the key through.
      if (action === "search" && !requestMusicSearch()) return;
      // Same for short-video actions without that widget.
      if (action.startsWith("shorts")) {
        if (event.repeat || !sendShortVideoCommand(action)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      if (action === "search" || (event.repeat && !REPEATABLE.has(action))) return;
      sendMediaCommand(action);
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [stored]);
}
