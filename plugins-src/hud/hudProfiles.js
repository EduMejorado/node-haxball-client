import { useCallback, useMemo, useRef } from "react";
import { cloneDefaultHud, importHud } from "./hudConfig.js";

// HUD profiles: named layouts (which elements are shown, where, their size, colors and options).
// They are independent from the theme. The live HUD is always player.hud; player.hudProfiles keeps
// the list and a snapshot of every profile. The active profile's snapshot is refreshed whenever
// you switch away from it, so editing never has to write two places at once.
//
// Kept global, outside profiles: the HUD on/off switch and the music accounts (provider, usernames,
// keys, Spotify connection), so changing layout never disconnects anything.

const DEFAULT_ID = "default";
const MUSIC_ACCOUNT_KEYS = ["provider", "listenBrainzUsername", "libreFmUsername", "lastFmUsername", "lastFmApiKey", "spotifyClientId", "spotifyRefreshToken", "refreshSeconds"];

const createId = () => globalThis.crypto?.randomUUID?.() || `hud-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function readHudProfiles(stored) {
  const items = Array.isArray(stored?.items)
    ? stored.items.filter((item) => item && typeof item.id === "string" && typeof item.name === "string")
    : [];
  if (!items.length) return { activeId: DEFAULT_ID, items: [{ id: DEFAULT_ID, name: "Default", hud: null }] };
  const activeId = items.some((item) => item.id === stored.activeId) ? stored.activeId : items[0].id;
  return { activeId, items };
}

/** What a profile stores: everything but the global settings listed above. */
export function snapshotHud(hud) {
  const copy = JSON.parse(JSON.stringify(hud));
  delete copy.enabled;
  const music = copy.widgets?.music?.options;
  if (music) MUSIC_ACCOUNT_KEYS.forEach((key) => delete music[key]);
  return copy;
}

/** Builds the live HUD for a profile snapshot, keeping the current global settings. */
export function hudFromSnapshot(snapshot, currentHud) {
  const next = snapshot ? importHud({ hud: snapshot }) : cloneDefaultHud();
  next.enabled = currentHud?.enabled ?? next.enabled;
  const currentMusic = currentHud?.widgets?.music?.options;
  if (currentMusic && next.widgets.music) {
    const accounts = Object.fromEntries(MUSIC_ACCOUNT_KEYS.filter((key) => key in currentMusic).map((key) => [key, currentMusic[key]]));
    next.widgets.music = { ...next.widgets.music, options: { ...next.widgets.music.options, ...accounts } };
  }
  return next;
}

const saveActive = (profiles, hud) => ({
  ...profiles,
  items: profiles.items.map((item) => item.id === profiles.activeId ? { ...item, hud: snapshotHud(hud) } : item),
});

export function uniqueProfileName(profiles, base) {
  const names = new Set(profiles.items.map((item) => item.name.toLowerCase()));
  if (!names.has(base.toLowerCase())) return base;
  for (let index = 2; ; index++) if (!names.has(`${base} ${index}`.toLowerCase())) return `${base} ${index}`;
}

export function switchHudProfile(profiles, hud, targetId) {
  const target = profiles.items.find((item) => item.id === targetId);
  if (!target || targetId === profiles.activeId) return null;
  return { profiles: { ...saveActive(profiles, hud), activeId: targetId }, hud: hudFromSnapshot(target.hud, hud) };
}

/** source: "current" (copy of the live layout), "default" or a HUD object (import). */
export function createHudProfile(profiles, hud, name, source = "current") {
  const nextHud = source === "current" ? hud : hudFromSnapshot(source === "default" ? null : snapshotHud(source), hud);
  const item = { id: createId(), name: uniqueProfileName(profiles, name), hud: snapshotHud(nextHud) };
  const saved = saveActive(profiles, hud);
  return { profiles: { activeId: item.id, items: [...saved.items, item] }, hud: nextHud, id: item.id };
}

export function renameHudProfile(profiles, id, name) {
  const trimmed = String(name || "").trim().slice(0, 32);
  if (!trimmed) return profiles;
  return { ...profiles, items: profiles.items.map((item) => item.id === id ? { ...item, name: trimmed } : item) };
}

export function deleteHudProfile(profiles, hud, id) {
  if (profiles.items.length < 2) return null;
  const remaining = profiles.items.filter((item) => item.id !== id);
  if (id !== profiles.activeId) return { profiles: { ...profiles, items: remaining }, hud };
  const next = remaining[0];
  return { profiles: { activeId: next.id, items: remaining }, hud: hudFromSnapshot(next.hud, hud) };
}

/** Profile actions bound to the player data (Settings > HUD and the layout editor share it). */
export function useHudProfiles(player, setPlayerField) {
  const profiles = useMemo(() => readHudProfiles(player.hudProfiles), [player.hudProfiles]);
  // Always act on the latest values: these callbacks are handed to memoized components.
  const latest = useRef(); latest.current = { profiles, hud: player.hud, setPlayerField };

  const commit = useCallback((result) => {
    if (!result) return;
    const { setPlayerField: set } = latest.current;
    if (result.hud !== latest.current.hud) set("hud", result.hud);
    set("hudProfiles", result.profiles);
  }, []);

  const switchTo = useCallback((id) => commit(switchHudProfile(latest.current.profiles, latest.current.hud, id)), [commit]);
  const create = useCallback((name, source) => {
    const result = createHudProfile(latest.current.profiles, latest.current.hud, name, source);
    commit(result);
    return result.id;
  }, [commit]);
  const rename = useCallback((id, name) => latest.current.setPlayerField("hudProfiles", renameHudProfile(latest.current.profiles, id, name)), []);
  const remove = useCallback((id) => commit(deleteHudProfile(latest.current.profiles, latest.current.hud, id)), [commit]);

  return useMemo(() => ({ ...profiles, active: profiles.items.find((item) => item.id === profiles.activeId), switchTo, create, rename, remove }), [create, profiles, remove, rename, switchTo]);
}
