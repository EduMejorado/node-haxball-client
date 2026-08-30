import fixWebmDuration from "fix-webm-duration";

const CLUSTER_ID = [0x1f, 0x43, 0xb6, 0x75];

function vintLength(byte) {
  for (let length = 1; length <= 8; length += 1) {
    if (byte & (0x80 >> (length - 1))) return length;
  }
  return 0;
}

function readUnsigned(bytes, offset, length) {
  let value = 0;
  for (let index = 0; index < length; index += 1) value = value * 256 + bytes[offset + index];
  return value;
}

function writeUnsigned(bytes, offset, length, value) {
  let remaining = Math.max(0, Math.round(value));
  for (let index = length - 1; index >= 0; index -= 1) {
    bytes[offset + index] = remaining & 0xff;
    remaining = Math.floor(remaining / 256);
  }
}

function isClusterAt(bytes, offset) {
  return CLUSTER_ID.every((byte, index) => bytes[offset + index] === byte);
}

function findClusters(bytes) {
  const clusters = [];
  for (let offset = 0; offset <= bytes.length - CLUSTER_ID.length; offset += 1) {
    if (!isClusterAt(bytes, offset)) continue;
    const sizeLength = vintLength(bytes[offset + CLUSTER_ID.length]);
    if (!sizeLength) continue;
    const dataStart = offset + CLUSTER_ID.length + sizeLength;
    const searchEnd = Math.min(bytes.length - 2, dataStart + 64);
    for (let cursor = dataStart; cursor < searchEnd; cursor += 1) {
      if (bytes[cursor] !== 0xe7) continue;
      const valueLength = vintLength(bytes[cursor + 1]);
      if (!valueLength) break;
      const encodedSize = bytes[cursor + 1] & (0xff >> valueLength);
      if (encodedSize < 1 || encodedSize > 6 || cursor + 2 + encodedSize > bytes.length) break;
      const valueOffset = cursor + 1 + valueLength;
      clusters.push({ offset, valueOffset, valueLength: encodedSize, timecode: readUnsigned(bytes, valueOffset, encodedSize) });
      break;
    }
    offset += CLUSTER_ID.length - 1;
  }
  return clusters;
}

export async function createBoundedWebmClip(headerBlob, chunks, mimeType = "video/webm", durationMs = null) {
  const mediaChunks = chunks.filter((chunk) => chunk.blob !== headerBlob);
  if (!headerBlob || !mediaChunks.length) return null;
  const [headerBuffer, ...chunkBuffers] = await Promise.all([
    headerBlob.arrayBuffer(),
    ...mediaChunks.map((chunk) => chunk.blob.arrayBuffer()),
  ]);
  const bodyLength = chunkBuffers.reduce((total, buffer) => total + buffer.byteLength, 0);
  const body = new Uint8Array(bodyLength);
  let bodyOffset = 0;
  chunkBuffers.forEach((buffer) => {
    body.set(new Uint8Array(buffer), bodyOffset);
    bodyOffset += buffer.byteLength;
  });

  const bodyClusters = findClusters(body);
  if (!bodyClusters.length) return null;
  const trimmedBody = body.slice(bodyClusters[0].offset);
  const clusters = findClusters(trimmedBody);
  if (!clusters.length) return null;

  const baseTimecode = clusters[0].timecode;
  const leadInMs = 80;
  clusters.forEach((cluster) => {
    writeUnsigned(trimmedBody, cluster.valueOffset, cluster.valueLength, cluster.timecode - baseTimecode + leadInMs);
  });

  const blob = new Blob([headerBuffer, trimmedBody], { type: mimeType });
  if (!durationMs) return blob;
  return fixWebmDuration(blob, durationMs, { logger: false });
}
