// Reads the localStorage of another NW.js app from its profile folder, without that app running.
//
// The app's name sets its data folder and its origin (chrome-extension://<id from the name>). The
// client was "node-haxball-client" up to 1.3 (the official client's name), "node-haxball-client-fork"
// in 2.0.1 and is "haxballcito" from 2.0.2 on; each kept the player's accounts and settings in its own
// profile's localStorage. main.js copies them over once with this, on the first start after the
// update, from the newest previous name that has a profile.
//
// Chromium keeps localStorage in a LevelDB ("Local Storage/leveldb"): a write-ahead log (*.log)
// and sorted tables (*.ldb, blocks compressed with Snappy). This reads both, keeps the newest
// value of each key, and decodes Chromium's keys: "_<origin>\0<string>" with each string as a
// type byte (0: UTF-16LE, 1: Latin-1) and its bytes. It only reads: the old profile is untouched.

import fs from "node:fs";
import path from "node:path";
import { Buffer } from "node:buffer";

function readVarint(buf, pos) {
  let result = 0;
  let shift = 0;
  for (;;) {
    if (pos >= buf.length) throw new Error("truncated varint");
    const byte = buf[pos++];
    result += (byte & 0x7f) * 2 ** shift;
    if (!(byte & 0x80)) return [result, pos];
    shift += 7;
  }
}

export function snappyDecompress(input) {
  let [length, pos] = readVarint(input, 0);
  const out = Buffer.alloc(length);
  let outPos = 0;
  while (pos < input.length) {
    const tag = input[pos++];
    const type = tag & 3;
    if (type === 0) {
      let len = tag >> 2;
      if (len >= 60) {
        const bytes = len - 59;
        len = input.readUIntLE(pos, bytes);
        pos += bytes;
      }
      len += 1;
      input.copy(out, outPos, pos, pos + len);
      pos += len;
      outPos += len;
      continue;
    }
    let len;
    let offset;
    if (type === 1) {
      len = ((tag >> 2) & 7) + 4;
      offset = ((tag >> 5) << 8) | input[pos++];
    } else if (type === 2) {
      len = (tag >> 2) + 1;
      offset = input.readUInt16LE(pos);
      pos += 2;
    } else {
      len = (tag >> 2) + 1;
      offset = input.readUInt32LE(pos);
      pos += 4;
    }
    if (!offset || offset > outPos) throw new Error("bad snappy copy");
    for (let i = 0; i < len; i++, outPos++) out[outPos] = out[outPos - offset];
  }
  if (outPos !== length) throw new Error("snappy length mismatch");
  return out;
}

// key (Buffer, latin1 string as map key) -> { seq, value (Buffer) or null when deleted }
function record(entries, key, seq, value) {
  const id = key.toString("latin1");
  const current = entries.get(id);
  if (!current || current.seq < seq) entries.set(id, { seq, value });
}

function readWriteBatch(batch, entries) {
  let seq = Number(batch.readBigUInt64LE(0));
  const count = batch.readUInt32LE(8);
  let pos = 12;
  for (let i = 0; i < count; i++, seq++) {
    const tag = batch[pos++];
    let len;
    [len, pos] = readVarint(batch, pos);
    const key = batch.subarray(pos, pos + len);
    pos += len;
    if (tag === 1) {
      [len, pos] = readVarint(batch, pos);
      record(entries, key, seq, batch.subarray(pos, pos + len));
      pos += len;
    } else {
      record(entries, key, seq, null);
    }
  }
}

const LOG_BLOCK = 32768;

function readLog(buf, entries) {
  let pending = [];
  for (let block = 0; block < buf.length; block += LOG_BLOCK) {
    let pos = block;
    const end = Math.min(block + LOG_BLOCK, buf.length);
    while (pos + 7 <= end) {
      const len = buf.readUInt16LE(pos + 4);
      const type = buf[pos + 6];
      if (type === 0 && len === 0) break; // the rest of the block is padding
      const data = buf.subarray(pos + 7, pos + 7 + len);
      pos += 7 + len;
      if (type === 1) readWriteBatch(data, entries); // full
      else if (type === 2) pending = [data]; // first
      else if (type === 3) pending.push(data); // middle
      else if (type === 4) { // last
        pending.push(data);
        readWriteBatch(Buffer.concat(pending), entries);
        pending = [];
      }
    }
  }
}

function readBlock(file, handle) {
  const data = file.subarray(handle.offset, handle.offset + handle.size);
  const compression = file[handle.offset + handle.size];
  return compression === 1 ? snappyDecompress(data) : data;
}

function* blockEntries(block) {
  const restarts = block.readUInt32LE(block.length - 4);
  const end = block.length - 4 - restarts * 4;
  let pos = 0;
  let key = Buffer.alloc(0);
  while (pos < end) {
    let shared, unshared, valueLength;
    [shared, pos] = readVarint(block, pos);
    [unshared, pos] = readVarint(block, pos);
    [valueLength, pos] = readVarint(block, pos);
    key = Buffer.concat([key.subarray(0, shared), block.subarray(pos, pos + unshared)]);
    pos += unshared;
    yield [key, block.subarray(pos, pos + valueLength)];
    pos += valueLength;
  }
}

function readHandle(buf, pos) {
  let offset, size;
  [offset, pos] = readVarint(buf, pos);
  [size, pos] = readVarint(buf, pos);
  return [{ offset, size }, pos];
}

function readTable(file, entries) {
  const footer = file.subarray(file.length - 48);
  const [, afterMeta] = readHandle(footer, 0);
  const [indexHandle] = readHandle(footer, afterMeta);
  for (const [, handleBytes] of blockEntries(readBlock(file, indexHandle))) {
    const [handle] = readHandle(handleBytes, 0);
    for (const [internalKey, value] of blockEntries(readBlock(file, handle))) {
      const trailer = internalKey.readBigUInt64LE(internalKey.length - 8);
      const seq = Number(trailer >> 8n);
      const type = Number(trailer & 0xffn);
      record(entries, internalKey.subarray(0, internalKey.length - 8), seq, type === 1 ? value : null);
    }
  }
}

function decodeString(bytes) {
  if (!bytes.length) return "";
  const body = bytes.subarray(1);
  return bytes[0] === 0 ? body.toString("utf16le") : body.toString("latin1");
}

/**
 * Every origin's localStorage in a LevelDB folder ("<profile>/Default/Local Storage/leveldb").
 * @param {string} dir
 * @returns {Map<string, Object<string, string>>} origin -> { key: value }
 */
export function readLocalStorage(dir) {
  const entries = new Map();
  const files = fs.readdirSync(dir);
  // Tables before logs: any order works (the newest sequence number wins), this is just cheaper.
  for (const name of files.filter((f) => /\.(ldb|sst)$/.test(f))) readTable(fs.readFileSync(path.join(dir, name)), entries);
  for (const name of files.filter((f) => /\.log$/.test(f))) readLog(fs.readFileSync(path.join(dir, name)), entries);

  const origins = new Map();
  for (const [id, { value }] of entries) {
    if (value === null || !id.startsWith("_")) continue;
    const key = Buffer.from(id, "latin1");
    const separator = key.indexOf(0);
    if (separator < 0) continue;
    const origin = key.subarray(1, separator).toString("latin1");
    if (!origins.has(origin)) origins.set(origin, {});
    origins.get(origin)[decodeString(key.subarray(separator + 1))] = decodeString(value);
  }
  return origins;
}

// The profile folder of the app as it was named before: the app's own with that one name changed
// (Windows: ...\<name>\User Data\Default, Linux: ~/.config/<name>/Default).
export function previousDataPath(dataPath, name, previousName) {
  const parts = dataPath.split(/[\\/]/);
  const index = parts.lastIndexOf(name);
  if (index < 0) return null;
  parts[index] = previousName;
  return parts.join(path.sep);
}

const IMPORTED_KEY = "legacyProfileImported";

/**
 * Copies, once, the player's data of the app's previous name into this app's localStorage: the
 * keys of the old app's origin (the chrome-extension:// one holding the client's data) that this
 * one does not have yet.
 * @returns {{ imported: number, from: string } | null} what was done, or null if nothing to do
 */
export function importPreviousLocalStorage({ storage, dataPath, name, previousNames = [], previousName }) {
  const names = [...previousNames, previousName].filter(Boolean);
  if (!names.length || storage.getItem(IMPORTED_KEY)) return null;
  // The newest previous name (listed first) whose profile has a localStorage.
  let oldDataPath = null;
  let dir = null;
  for (const candidate of names) {
    const candidatePath = previousDataPath(dataPath, name, candidate);
    const candidateDir = candidatePath && path.join(candidatePath, "Local Storage", "leveldb");
    if (candidateDir && fs.existsSync(candidateDir)) {
      [oldDataPath, dir, previousName] = [candidatePath, candidateDir, candidate];
      break;
    }
  }
  if (!dir) {
    storage.setItem(IMPORTED_KEY, "none");
    return null;
  }
  const origins = readLocalStorage(dir);
  // The old app's pages: its chrome-extension origin with the client's settings.
  const [origin, data] = [...origins]
    .filter(([key, values]) => key.startsWith("chrome-extension://") && ("playerAccounts" in values || "playerData" in values))
    .sort((a, b) => Object.keys(b[1]).length - Object.keys(a[1]).length)[0] ?? [];
  let imported = 0;
  for (const [key, value] of Object.entries(data ?? {})) {
    if (storage.getItem(key) !== null) continue;
    storage.setItem(key, value);
    imported++;
  }
  storage.setItem(IMPORTED_KEY, origin ? `${previousName} ${origin}` : "none");
  return { imported, from: oldDataPath };
}

