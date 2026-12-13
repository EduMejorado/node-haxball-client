export function getRoomLink(roomId) {
  return `https://www.haxball.com/play?c=${encodeURIComponent(roomId)}`;
}

export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the NW.js clipboard below.
  }
  try {
    const clipboard = window.nw?.Clipboard?.get();
    if (clipboard) {
      clipboard.set(text, "text");
      return true;
    }
  } catch {
    // Nothing else to try.
  }
  return false;
}

/** Asks the tabs window to open another game instance that joins this room. False outside the tabs window. */
export function openRoomInNewInstance(roomId) {
  if (!roomId || window.parent === window) return false;
  const message = { type: "node-haxball:open-instance", route: `/JoinRoom/${encodeURIComponent(roomId)}` };
  // Sent from a timer of this window: called straight from a native (nw.Menu) item, the message would
  // carry the tabs window as its sender instead of this instance.
  window.setTimeout(() => window.parent.postMessage(message, "*"), 0);
  return true;
}
