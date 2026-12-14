// Turning plugins on and off and changing their variables: what Settings → Plugins does, shared
// with app.plugins (v3), through which a plugin (the HUD) shows the plugins with its own controls.
//
// The choice is saved with the active account (player.addons) and applied to the room the player is
// in, if any.

import { createAddonInstance, isAllowedIn, isPersistable, setSessionFile } from "./addons.js";

const groupOf = (entry) => (entry.kind === "plugin" ? "plugins" : "libraries");

export function liveInstance(room, entry) {
  if (!room) return null;
  return (entry.kind === "plugin" ? room.pluginsMap : room.librariesMap)?.[entry.name] ?? null;
}

// The saved settings of an addon ({ enabled, vars, data }) in the player's addons.
export function savedSettings(addons, entry) {
  return addons?.[groupOf(entry)]?.[entry.name];
}

// The player's addons with `patch(previous)` merged into this addon's saved settings.
export function patchAddons(addons, entry, patch) {
  const current = addons ?? { plugins: {}, libraries: {} };
  const group = groupOf(entry);
  const previous = current[group]?.[entry.name] ?? {};
  return { ...current, [group]: { ...current[group], [entry.name]: { ...previous, ...patch(previous) } } };
}

export function setPluginEnabled({ entry, active, addons, saveAddons, room, API = window.API }) {
  const next = patchAddons(addons, entry, () => ({ enabled: active }));
  saveAddons(next);
  if (!room) return;
  try {
    if (room.pluginsMap?.[entry.name]) {
      room.setPluginActive(entry.name, active);
    } else if (active && room.addPlugin && isAllowedIn(entry.metadata, API, room.isHost ? "create" : "join")) {
      room.addPlugin(createAddonInstance(entry, API, { ...savedSettings(next, entry), enabled: true }));
    }
  } catch (e) {
    console.error(`Could not change plugin ${entry.name}`, e);
  }
}

export function setAddonVariable({ entry, def, value, addons, saveAddons, room, API = window.API }) {
  if (isPersistable(def, API.VariableType)) {
    saveAddons(patchAddons(addons, entry, (previous) => ({ vars: { ...previous.vars, [def.name]: value } })));
  } else if (def.type === API.VariableType.File) {
    setSessionFile(entry.name, def.name, value);
  }
  const live = liveInstance(room, entry);
  if (!live) return;
  try {
    live[def.name] = value;
  } catch (e) {
    console.error(`Could not set ${entry.name}.${def.name}`, e);
  }
}

// Whether the plugin is on: in a room, what the room runs; otherwise what is saved.
export function isPluginEnabled(entry, addons, room) {
  const live = liveInstance(room, entry);
  return live && entry.kind === "plugin" ? !!live.active : !!savedSettings(addons, entry)?.enabled;
}

// The value a variable has now: the room's, the saved one or its default.
export function variableValue(entry, def, addons, room) {
  const live = liveInstance(room, entry);
  if (live) return live[def.name];
  const vars = savedSettings(addons, entry)?.vars;
  return vars && def.name in vars ? vars[def.name] : def.value;
}
