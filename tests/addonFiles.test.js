import test from 'node:test';
import assert from 'node:assert/strict';
import { storageBackend } from '../src/features/plugins/addonFiles.js';

const memoryStorage = () => {
  const data = new Map();
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)) };
};

test('the storage backend keeps addon files per folder', () => {
  const files = storageBackend(memoryStorage());
  assert.deepEqual(files.list('plugins'), []);
  files.write('plugins', 'a.js', 'A');
  files.write('libraries', 'b.js', 'B');
  assert.deepEqual(files.list('plugins'), ['a.js']);
  assert.deepEqual(files.list('libraries'), ['b.js']);
  assert.equal(files.read('plugins', 'a.js'), 'A');
  assert.ok(files.exists('plugins', 'a.js'));
  files.remove('plugins', 'a.js');
  assert.ok(!files.exists('plugins', 'a.js'));
  assert.throws(() => files.read('plugins', 'a.js'));
  assert.equal(files.canOpenFolder, false);
});

test('the storage backend remembers the offered bundled addons and has no Node require', () => {
  const storage = memoryStorage();
  storageBackend(storage).writeOffered(['plugins/clips.js']);
  assert.deepEqual(storageBackend(storage).readOffered(), ['plugins/clips.js']);
  assert.throws(() => storageBackend(storage).require('fs'), /not available/);
});

test('bundled addons are copied once and updated only while the user has not edited them', async () => {
  const { syncBundledAddons } = await import('../src/features/plugins/addonStore.js');
  const files = storageBackend(memoryStorage());
  let bundled = { 'manifest.json': JSON.stringify({ plugins: ['a.js', 'b.js', 'mine.js'], libraries: [] }), 'plugins/a.js': 'A1', 'plugins/b.js': 'B1', 'plugins/mine.js': 'M1' };
  const read = async (key) => bundled[key];
  files.write('plugins', 'mine.js', 'my own file');

  await syncBundledAddons(files, read);
  assert.equal(files.read('plugins', 'a.js'), 'A1');
  assert.equal(files.read('plugins', 'mine.js'), 'my own file', 'a file the user already had is kept');

  files.write('plugins', 'b.js', 'B edited');
  files.remove('plugins', 'mine.js');
  bundled = { ...bundled, 'plugins/a.js': 'A2', 'plugins/b.js': 'B2', 'plugins/mine.js': 'M2' };
  await syncBundledAddons(files, read);
  assert.equal(files.read('plugins', 'a.js'), 'A2', 'an unedited copy follows the app');
  assert.equal(files.read('plugins', 'b.js'), 'B edited', 'an edited copy is kept');
  assert.ok(!files.exists('plugins', 'mine.js'), 'a deleted addon stays deleted');

  files.remove('plugins', 'a.js');
  await syncBundledAddons(files, read);
  assert.ok(!files.exists('plugins', 'a.js'));
});

test('offered addons saved by older versions (a list) are kept as offered', async () => {
  const { syncBundledAddons } = await import('../src/features/plugins/addonStore.js');
  const files = storageBackend(memoryStorage());
  files.writeOffered(['plugins/a.js']);
  await syncBundledAddons(files, async (key) => ({ 'manifest.json': JSON.stringify({ plugins: ['a.js'] }), 'plugins/a.js': 'A' })[key]);
  assert.ok(!files.exists('plugins', 'a.js'), 'deleted before the update: still deleted');
});
