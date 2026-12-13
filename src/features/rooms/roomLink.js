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

/**
 * Reads a room link (https://www.haxball.com/play?c=ID, with &p=1 when it has a password) or a bare ID.
 * Returns { id, hasPassword } or null when the text cannot be a room.
 */
export function parseRoomInput(text) {
  const trimmed = String(text || "").trim();
  if (!trimmed) return null;
  const linkId = trimmed.match(/[?&]c=([^&#\s]+)/);
  if (linkId) return { id: decodeURIComponent(linkId[1]), hasPassword: /[?&]p=1\b/.test(trimmed) };
  // Haxball room IDs are 11 characters of [A-Za-z0-9_-]; requiring an upper-case letter or a digit keeps
  // ordinary words (room names) from being read as IDs.
  if (/^[\w-]{11}$/.test(trimmed) && /[A-Z0-9]/.test(trimmed)) return { id: trimmed, hasPassword: false };
  return null;
}

/** Search box filter: by name, by room ID (whole or part), or by a pasted room link. */
export function roomMatchesSearch(room, search) {
  const term = String(search || "").trim();
  if (!term) return true;
  const lower = term.toLowerCase();
  if (room.data?.name?.toLowerCase().includes(lower)) return true;
  const id = String(room.id || "");
  const parsed = parseRoomInput(term);
  if (parsed && /[?&]c=/.test(term)) return id === parsed.id;
  return id.toLowerCase().includes(lower);
}
