import { useEffect, useState, useSyncExternalStore } from "react";

// One column beside the game, shared by whoever needs it (the room list, short videos). The game view
// shrinks to the rest of the window through two CSS variables read by .game-view in game.css.
// The room list wins while it is open; the videos come back when it closes.

const PRIORITY = ["rooms", "shorts"];
const owners = new Map(); // id -> { side, width }
const listeners = new Set();
let snapshot = null;

function computeActive() {
  const id = PRIORITY.find((owner) => owners.has(owner)) || null;
  return id ? { id, ...owners.get(id) } : null;
}

function apply() {
  const active = computeActive();
  const root = document.documentElement.style;
  if (active) {
    root.setProperty("--shorts-split-width", `${active.width}px`);
    root.setProperty("--shorts-split-left", active.side === "left" ? `${active.width}px` : "0px");
  } else {
    root.removeProperty("--shorts-split-width");
    root.removeProperty("--shorts-split-left");
  }
  const changed = JSON.stringify(active) !== JSON.stringify(snapshot);
  snapshot = active;
  if (!changed) return;
  listeners.forEach((listener) => listener());
  // The renderer and the HUD measure the game view on resize.
  window.dispatchEvent(new Event("resize"));
}

export function claimSplit(id, side, width) {
  owners.set(id, { side: side === "left" ? "left" : "right", width: Math.round(width) });
  apply();
}

export function releaseSplit(id) {
  if (!owners.delete(id)) return;
  apply();
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The owner currently showing its column ({ id, side, width }), or null. */
export function useActiveSplit() {
  return useSyncExternalStore(subscribe, () => snapshot, () => null);
}

export function useWindowSize() {
  const [size, setSize] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }));
  useEffect(() => {
    const onResize = () => setSize((current) => (current.width === window.innerWidth && current.height === window.innerHeight ? current : { width: window.innerWidth, height: window.innerHeight }));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

export const MIN_SPLIT_WIDTH = 260;
export const clampSplitWidth = (width, windowWidth) => Math.round(Math.max(MIN_SPLIT_WIDTH, Math.min(width, windowWidth * 0.7)));

/**
 * Drag handle on the column's inner edge. While dragging only the live width changes (onDrag);
 * onCommit receives the final width once the mouse is released. Double-click restores the default.
 */
export function startSplitDrag(event, side, onDrag, onCommit) {
  event.preventDefault();
  const handle = event.currentTarget;
  try { handle.setPointerCapture?.(event.pointerId); } catch { /* not a live pointer */ }
  const widthAt = (clientX) => clampSplitWidth(side === "left" ? clientX : window.innerWidth - clientX, window.innerWidth);
  let last = widthAt(event.clientX);
  const move = (moveEvent) => { last = widthAt(moveEvent.clientX); onDrag(last); };
  const up = () => {
    handle.removeEventListener("pointermove", move);
    handle.removeEventListener("pointerup", up);
    handle.removeEventListener("pointercancel", up);
    onCommit(last);
  };
  handle.addEventListener("pointermove", move);
  handle.addEventListener("pointerup", up);
  handle.addEventListener("pointercancel", up);
}
