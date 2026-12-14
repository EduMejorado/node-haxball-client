import { test } from "node:test";
import assert from "node:assert/strict";
import { isPluginEnabled, patchAddons, setAddonVariable, setPluginEnabled, variableValue } from "../src/features/plugins/pluginControls.js";

const API = { VariableType: { Boolean: 0, Integer: 1, Void: 2, File: 3, Progress: 4 } };
const entry = { kind: "plugin", name: "clips", metadata: {}, variables: [{ name: "clipSeconds", type: 1, value: 15 }] };

test("on/off and variables are saved with the account's addons, without losing the rest", () => {
  let addons = { plugins: { hud: { enabled: true }, clips: { data: { x: 1 } } }, libraries: {} };
  const saveAddons = (next) => { addons = next; };
  setPluginEnabled({ entry, active: true, addons, saveAddons, room: null, API });
  setAddonVariable({ entry, def: entry.variables[0], value: 45, addons, saveAddons, room: null, API });
  assert.deepEqual(addons.plugins.clips, { data: { x: 1 }, enabled: true, vars: { clipSeconds: 45 } });
  assert.deepEqual(addons.plugins.hud, { enabled: true });
  assert.equal(isPluginEnabled(entry, addons, null), true);
  assert.equal(variableValue(entry, entry.variables[0], addons, null), 45);
  assert.equal(variableValue(entry, entry.variables[0], patchAddons(addons, entry, () => ({ vars: {} })), null), 15, "the default");
});

test("in a room the room's plugin is changed and read", () => {
  const live = { active: false, clipSeconds: 20 };
  const calls = [];
  const room = { pluginsMap: { clips: live }, setPluginActive: (name, on) => { calls.push([name, on]); live.active = on; } };
  let addons = {};
  setPluginEnabled({ entry, active: true, addons, saveAddons: (next) => { addons = next; }, room, API });
  assert.deepEqual(calls, [["clips", true]]);
  assert.equal(isPluginEnabled(entry, addons, room), true);
  setAddonVariable({ entry, def: entry.variables[0], value: 30, addons, saveAddons: (next) => { addons = next; }, room, API });
  assert.equal(live.clipSeconds, 30);
  assert.equal(variableValue(entry, entry.variables[0], addons, room), 30);
});
