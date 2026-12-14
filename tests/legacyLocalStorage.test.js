import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Buffer } from 'node:buffer';
import { importPreviousLocalStorage, previousDataPath, readLocalStorage, snappyDecompress } from '../updater/legacyLocalStorage.js';

// ---- A tiny LevelDB writer, enough to build what Chromium leaves in "Local Storage/leveldb" ----

const varint = (n) => {
  const out = [];
  while (n >= 0x80) { out.push((n & 0x7f) | 0x80); n = Math.floor(n / 128); }
  out.push(n);
  return Buffer.from(out);
};
const u32 = (n) => { const b = Buffer.alloc(4); b.writeUInt32LE(n); return b; };
const u64 = (n) => { const b = Buffer.alloc(8); b.writeBigUInt64LE(BigInt(n)); return b; };

// Chromium's strings: a type byte, then Latin-1 (1) or UTF-16LE (0).
const str = (s) => ([...s].every((c) => c.charCodeAt(0) <= 0xff) ? Buffer.concat([Buffer.from([1]), Buffer.from(s, 'latin1')]) : Buffer.concat([Buffer.from([0]), Buffer.from(s, 'utf16le')]));
const storageKey = (origin, key) => Buffer.concat([Buffer.from(`_${origin}\x00`, 'latin1'), str(key)]);

// Snappy with literals only: valid input for any decoder.
const snappyLiterals = (data) => {
  const parts = [varint(data.length)];
  for (let i = 0; i < data.length; i += 60) {
    const chunk = data.subarray(i, i + 60);
    parts.push(Buffer.from([(chunk.length - 1) << 2]), chunk);
  }
  return Buffer.concat(parts);
};

const block = (entries) => Buffer.concat([
  ...entries.map(([key, value]) => Buffer.concat([varint(0), varint(key.length), varint(value.length), key, value])),
  u32(0), u32(1), // one restart point, at 0
]);

// A table: [{ key, seq, value (null: deletion) }]. compress: Snappy-compressed blocks.
function table(rows, compress) {
  const parts = [];
  let offset = 0;
  const writeBlock = (data) => {
    const body = compress ? snappyLiterals(data) : data;
    const handle = { offset, size: body.length };
    parts.push(body, Buffer.from([compress ? 1 : 0]), u32(0));
    offset += body.length + 5;
    return Buffer.concat([varint(handle.offset), varint(handle.size)]);
  };
  const internal = (row) => Buffer.concat([row.key, u64(row.seq * 256 + (row.value === null ? 0 : 1))]);
  const dataHandle = writeBlock(block(rows.map((row) => [internal(row), row.value ?? Buffer.alloc(0)])));
  const metaHandle = writeBlock(block([]));
  const indexHandle = writeBlock(block([[internal(rows.at(-1)), dataHandle]]));
  const footer = Buffer.alloc(48);
  Buffer.concat([metaHandle, indexHandle]).copy(footer);
  Buffer.from([0x57, 0xfb, 0x80, 0x8b, 0x24, 0x75, 0x47, 0xdb]).copy(footer, 40);
  return Buffer.concat([...parts, footer]);
}

// A log with one batch per array: [{ key, value (null: deletion) }], starting at seq.
function log(batches) {
  const records = [];
  let seq = 100;
  for (const ops of batches) {
    const batch = Buffer.concat([u64(seq), u32(ops.length), ...ops.map(({ key, value }) => (value === null
      ? Buffer.concat([Buffer.from([0]), varint(key.length), key])
      : Buffer.concat([Buffer.from([1]), varint(key.length), key, varint(value.length), value])))]);
    seq += ops.length;
    records.push(Buffer.concat([u32(0), Buffer.from([batch.length & 0xff, batch.length >> 8]), Buffer.from([1]), batch]));
  }
  return Buffer.concat(records);
}

const OLD = 'chrome-extension://abflfpjgieknlicohhokcapmiabamimo';

function writeProfile(dir) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, '000005.ldb'), table([
    { key: storageKey(OLD, 'playerAccounts'), seq: 1, value: str('{"old":true}') },
    { key: storageKey(OLD, 'removed'), seq: 2, value: str('gone') },
  ], false));
  fs.writeFileSync(path.join(dir, '000007.ldb'), table([
    { key: storageKey(OLD, 'unicode'), seq: 3, value: str('ñandú ⚽') },
    { key: storageKey('https://example.com', 'other'), seq: 4, value: str('x') },
  ], true));
  fs.writeFileSync(path.join(dir, '000008.log'), log([
    [{ key: storageKey(OLD, 'playerAccounts'), value: str('{"new":true}') }],
    [{ key: storageKey(OLD, 'removed'), value: null }, { key: storageKey(OLD, 'playerData'), value: str('{}') }],
  ]));
}

test('snappy: literals and copies', () => {
  // "abcabcabcd": literal "abc", copy (offset 3, length 6), literal "d".
  const input = Buffer.from([10, 2 << 2, 0x61, 0x62, 0x63, ((6 - 4) << 2) | 1, 3, 0, 0x64]);
  assert.equal(snappyDecompress(input).toString(), 'abcabcabcd');
});

test('reads tables (plain and compressed) and logs, newest value wins, deletions remove', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ldb-'));
  writeProfile(dir);
  const origins = readLocalStorage(dir);
  assert.deepEqual(origins.get(OLD), { playerAccounts: '{"new":true}', unicode: 'ñandú ⚽', playerData: '{}' });
  assert.deepEqual(origins.get('https://example.com'), { other: 'x' });
});

test('the profile of the previous name is the same path with that name', () => {
  const sep = path.sep;
  assert.equal(previousDataPath(['C:', 'Users', 'u', 'AppData', 'Local', 'node-haxball-client-fork', 'User Data', 'Default'].join(sep), 'node-haxball-client-fork', 'node-haxball-client'),
    ['C:', 'Users', 'u', 'AppData', 'Local', 'node-haxball-client', 'User Data', 'Default'].join(sep));
  assert.equal(previousDataPath('/home/u/.config/other/Default', 'node-haxball-client-fork', 'node-haxball-client'), null);
});

const memoryStorage = (initial = {}) => {
  const data = new Map(Object.entries(initial));
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)), data };
};

test('imports the old data once, without replacing what the new app already has', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'profiles-'));
  writeProfile(path.join(root, 'node-haxball-client', 'User Data', 'Default', 'Local Storage', 'leveldb'));
  const dataPath = path.join(root, 'node-haxball-client-fork', 'User Data', 'Default');
  const storage = memoryStorage({ playerData: 'mine' });
  const options = { storage, dataPath, name: 'node-haxball-client-fork', previousName: 'node-haxball-client' };

  assert.deepEqual(importPreviousLocalStorage(options), { imported: 2, from: path.join(root, 'node-haxball-client', 'User Data', 'Default') });
  assert.equal(storage.getItem('playerAccounts'), '{"new":true}');
  assert.equal(storage.getItem('unicode'), 'ñandú ⚽');
  assert.equal(storage.getItem('playerData'), 'mine');
  assert.equal(storage.getItem('other'), null, 'other origins are not copied');
  assert.equal(importPreviousLocalStorage(options), null, 'only once');
});

test('without an old profile it only marks itself done', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'profiles-'));
  const storage = memoryStorage();
  importPreviousLocalStorage({ storage, dataPath: path.join(root, 'node-haxball-client-fork', 'Default'), name: 'node-haxball-client-fork', previousName: 'node-haxball-client' });
  assert.equal(storage.getItem('legacyProfileImported'), 'none');
});

test('with several previous names it imports from the newest one that has a profile', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'profiles-'));
  writeProfile(path.join(root, 'node-haxball-client', 'User Data', 'Default', 'Local Storage', 'leveldb'));
  const dataPath = path.join(root, 'haxballcito', 'User Data', 'Default');
  const previousNames = ['node-haxball-client-fork', 'node-haxball-client'];

  // 1.3 -> haxballcito: no fork profile, so the 1.3 one.
  const from13 = memoryStorage();
  assert.equal(importPreviousLocalStorage({ storage: from13, dataPath, name: 'haxballcito', previousNames }).from,
    path.join(root, 'node-haxball-client', 'User Data', 'Default'));
  assert.match(from13.getItem('legacyProfileImported'), /^node-haxball-client chrome-extension:/);

  // 2.0.1 -> haxballcito: the fork profile wins over the older 1.3 one.
  writeProfile(path.join(root, 'node-haxball-client-fork', 'User Data', 'Default', 'Local Storage', 'leveldb'));
  const fromFork = memoryStorage();
  assert.equal(importPreviousLocalStorage({ storage: fromFork, dataPath, name: 'haxballcito', previousNames }).from,
    path.join(root, 'node-haxball-client-fork', 'User Data', 'Default'));
  assert.match(fromFork.getItem('legacyProfileImported'), /^node-haxball-client-fork chrome-extension:/);
});
