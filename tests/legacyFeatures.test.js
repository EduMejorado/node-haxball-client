import test from 'node:test';
import assert from 'node:assert/strict';
import { migrateLegacyFeatures } from '../src/hooks/legacyFeatures.js';
import { normalizePlayerData } from '../src/hooks/playerAccounts.js';

test('a fresh account keeps every plugin off', () => {
  const player = normalizePlayerData({});
  assert.deepEqual(player.addons.plugins, {});
  assert.equal(player.legacyFeaturesMigrated, undefined);
});

test('a 1.3 account gets the plugins of the features it used, with its settings', () => {
  const player = normalizePlayerData({
    name: 'p',
    hud: { enabled: true, widgets: {} },
    utilities: { instantReplay: { enabled: true, bufferSeconds: 42 } },
    discordRpc: { enabled: true, applicationId: '123456789012345678', largeImage: 'logo', showRoomName: false },
  });
  const plugins = player.addons.plugins;
  assert.deepEqual(plugins.hud, { enabled: true, vars: {} });
  assert.deepEqual(plugins.clips, { enabled: true, vars: { saveVideo: true, saveReplay: false, clipSeconds: 40 } });
  assert.deepEqual(plugins.discordPresence.vars, { showRoomName: false, showPlayerCount: true, showElapsedTime: true, largeImage: 'logo', applicationId: '123456789012345678' });
  assert.equal(plugins.autoJoin.enabled, true);
  assert.equal(player.legacyFeaturesMigrated, true);
  assert.equal(player.hud.enabled, true, 'the HUD plugin reads the 1.3 settings');
});

test('features a 1.3 account did not use stay off', () => {
  const plugins = migrateLegacyFeatures({
    hud: { enabled: false },
    utilities: { instantReplay: { enabled: false } },
    discordRpc: { enabled: false },
  }).addons.plugins;
  assert.deepEqual(Object.keys(plugins), ['autoJoin']);
});

test('it runs once: plugins the player changes in 2.0 are left alone', () => {
  const first = migrateLegacyFeatures({ hud: { enabled: true } });
  const changed = { ...first, addons: { plugins: { ...first.addons.plugins, hud: { enabled: false } } } };
  assert.equal(migrateLegacyFeatures(changed), changed);
  assert.equal(normalizePlayerData(changed).addons.plugins.hud.enabled, false);
});
