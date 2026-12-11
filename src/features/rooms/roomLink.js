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
