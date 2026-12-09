import { useCallback, useSyncExternalStore } from "react";

/**
 * Tiny keyed store for live HUD values.
 *
 * Telemetry is written here at a fixed rate without touching React state, and every widget
 * subscribes only to the keys it displays. A widget re-renders only when one of *its* values
 * actually changed (Object.is), so a changing FPS counter no longer re-renders the whole HUD.
 */
export function createHudStore(initial = {}) {
  const values = { ...initial };
  const listeners = new Map();

  const notify = (key) => listeners.get(key)?.forEach((listener) => listener());

  return {
    get: (key) => values[key],
    set(key, value) {
      if (Object.is(values[key], value)) return;
      values[key] = value;
      notify(key);
    },
    patch(patch) {
      const changed = [];
      for (const key in patch) {
        if (Object.is(values[key], patch[key])) continue;
        values[key] = patch[key];
        changed.push(key);
      }
      changed.forEach(notify);
    },
    subscribe(key, listener) {
      let set = listeners.get(key);
      if (!set) listeners.set(key, set = new Set());
      set.add(listener);
      return () => set.delete(listener);
    },
  };
}

export function useHudValue(store, key) {
  const subscribe = useCallback((listener) => store.subscribe(key, listener), [store, key]);
  const getSnapshot = useCallback(() => store.get(key), [store, key]);
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
