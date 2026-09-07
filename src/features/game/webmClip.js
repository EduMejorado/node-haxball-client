import fixWebmDuration from "fix-webm-duration";

const CLUSTER_ID = [0x1f, 0x43, 0xb6, 0x75];
const SEGMENT_ID = [0x18, 0x53, 0x80, 0x67];
const SEEK_HEAD_ID = [0x11, 0x4d, 0x9b, 0x74];
const SEEK_ID = [0x4d, 0xbb];
const SEEK_TARGET_ID = [0x53, 0xab];
const SEEK_POSITION_ID = [0x53, 0xac];
const CUES_ID = [0x1c, 0x53, 0xbb, 0x6b];
const CUE_POINT_ID = [0xbb];
const CUE_TIME_ID = [0xb3];
const CUE_TRACK_POSITIONS_ID = [0xb7];
const CUE_TRACK_ID = [0xf7];
const CUE_CLUSTER_POSITION_ID = [0xf1];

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

function concatBytes(parts) {
  const length = parts.reduce((total, part) => total + part.length, 0);
  const result = new Uint8Array(length);
  let offset = 0;
  parts.forEach((part) => { result.set(part, offset); offset += part.length; });
  return result;
}

function encodeVint(value) {
  let length = 1;
  while (length < 8 && value >= (2 ** (7 * length)) - 1) length += 1;
  const result = new Uint8Array(length);
  let remaining = value;
  for (let index = length - 1; index >= 0; index -= 1) {
    result[index] = remaining & 0xff;
    remaining = Math.floor(remaining / 256);
  }
  result[0] |= 0x80 >> (length - 1);
  return result;
}

function encodeUnsigned(value, fixedLength = null) {
  let length = fixedLength || 1;
  if (!fixedLength) while (length < 8 && value >= 2 ** (8 * length)) length += 1;
  const result = new Uint8Array(length);
  writeUnsigned(result, 0, length, value);
  return result;
}

function element(id, payload) {
  return concatBytes([Uint8Array.from(id), encodeVint(payload.length), payload]);
}

function findSequence(bytes, sequence, start = 0) {
  for (let offset = start; offset <= bytes.length - sequence.length; offset += 1) {
    if (sequence.every((byte, index) => bytes[offset + index] === byte)) return offset;
  }
  return -1;
}

function segmentInfo(bytes) {
  const offset = findSequence(bytes, SEGMENT_ID);
  if (offset < 0) return null;
  const sizeOffset = offset + SEGMENT_ID.length;
  const sizeLength = vintLength(bytes[sizeOffset]);
  if (!sizeLength) return null;
  return { sizeOffset, sizeLength, dataStart: sizeOffset + sizeLength };
}

function setSegmentSize(bytes, info, value) {
  const maxValue = (2 ** (7 * info.sizeLength)) - 2;
  if (value > maxValue) {
    bytes[info.sizeOffset] = (0x100 >> (info.sizeLength - 1)) - 1;
    bytes.fill(0xff, info.sizeOffset + 1, info.dataStart);
    return;
  }
  writeUnsigned(bytes, info.sizeOffset, info.sizeLength, value);
  bytes[info.sizeOffset] |= 0x80 >> (info.sizeLength - 1);
}

function buildSeekHead(cuesPosition) {
  const seek = element(SEEK_ID, concatBytes([
    element(SEEK_TARGET_ID, Uint8Array.from(CUES_ID)),
    element(SEEK_POSITION_ID, encodeUnsigned(cuesPosition, 8)),
  ]));
  return element(SEEK_HEAD_ID, seek);
}

function buildCues(clusters, clusterFileOffset, segmentDataStart) {
  const cuePoints = clusters.map((cluster) => {
    const positions = element(CUE_TRACK_POSITIONS_ID, concatBytes([
      element(CUE_TRACK_ID, encodeUnsigned(1)),
      element(CUE_CLUSTER_POSITION_ID, encodeUnsigned(clusterFileOffset + cluster.offset - segmentDataStart)),
    ]));
    return element(CUE_POINT_ID, concatBytes([
      element(CUE_TIME_ID, encodeUnsigned(cluster.timecode)),
      positions,
    ]));
  });
  return element(CUES_ID, concatBytes(cuePoints));
}

export async function addWebmIndex(blob, mimeType = "video/webm") {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const info = segmentInfo(bytes);
  const firstClusterOffset = findSequence(bytes, CLUSTER_ID, info?.dataStart || 0);
  if (!info || firstClusterOffset < 0) return blob;

  const header = bytes.slice(0, firstClusterOffset);
  const body = bytes.slice(firstClusterOffset);
  const clusters = findClusters(body);
  if (!clusters.length) return blob;
  const cueClusters = clusters.filter((cluster, index) => clusterStartsWithVideoKeyframe(
    body,
    cluster.offset,
    clusters[index + 1]?.offset || body.length,
  ));

  const placeholderSeekHead = buildSeekHead(0);
  const clusterFileOffset = header.length + placeholderSeekHead.length;
  const cues = buildCues(cueClusters.length ? cueClusters : [clusters[0]], clusterFileOffset, info.dataStart);
  const cuesPosition = clusterFileOffset + body.length - info.dataStart;
  const seekHead = buildSeekHead(cuesPosition);
  const result = concatBytes([header, seekHead, body, cues]);
  setSegmentSize(result, info, result.length - info.dataStart);
  return new Blob([result], { type: mimeType });
}

function readVintValue(bytes, offset) {
  const length = vintLength(bytes[offset]);
  if (!length || offset + length > bytes.length) return null;
  let value = bytes[offset] & (0xff >> length);
  for (let index = 1; index < length; index += 1) value = value * 256 + bytes[offset + index];
  return { length, value };
}

function clusterStartsWithVideoKeyframe(bytes, start, end) {
  const clusterSizeLength = vintLength(bytes[start + CLUSTER_ID.length]);
  let cursor = start + CLUSTER_ID.length + clusterSizeLength;
  while (cursor < end) {
    const idLength = vintLength(bytes[cursor]);
    const size = readVintValue(bytes, cursor + idLength);
    if (!idLength || !size) return false;
    const dataStart = cursor + idLength + size.length;
    const dataEnd = dataStart + size.value;
    if (dataEnd > end) return false;
    if (idLength === 1 && bytes[cursor] === 0xa3) {
      const track = readVintValue(bytes, dataStart);
      if (!track || dataStart + track.length + 2 >= dataEnd) return false;
      if (track.value === 1) return Boolean(bytes[dataStart + track.length + 2] & 0x80);
    }
    cursor = dataEnd;
  }
  return false;
}

function trimToVideoKeyframe(bytes) {
  const clusters = findClusters(bytes);
  const index = clusters.findIndex((cluster, position) => clusterStartsWithVideoKeyframe(
    bytes,
    cluster.offset,
    clusters[position + 1]?.offset || bytes.length,
  ));
  if (index < 0) return null;
  return index > 0 ? bytes.slice(clusters[index].offset) : bytes;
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
  if (!headerBlob || !chunks.length) return null;
  const [headerBuffer, ...selectedBuffers] = await Promise.all([
    headerBlob.arrayBuffer(),
    ...chunks.map((chunk) => chunk.blob.arrayBuffer()),
  ]);
  const headerBytes = new Uint8Array(headerBuffer);
  const headerClusterOffset = findSequence(headerBytes, CLUSTER_ID);
  if (headerClusterOffset < 0) return null;
  const cleanHeader = headerBytes.slice(0, headerClusterOffset);
  const bodyParts = selectedBuffers.map((buffer, index) => {
    const bytes = new Uint8Array(buffer);
    return chunks[index].blob === headerBlob ? bytes.slice(headerClusterOffset) : bytes;
  });
  const body = concatBytes(bodyParts);

  const bodyClusters = findClusters(body);
  if (!bodyClusters.length) return null;
  const trimmedBody = trimToVideoKeyframe(body.slice(bodyClusters[0].offset));
  if (!trimmedBody) return null;
  const clusters = findClusters(trimmedBody);
  if (!clusters.length) return null;

  const baseTimecode = clusters[0].timecode;
  const discardedDuration = Math.max(0, baseTimecode - bodyClusters[0].timecode);
  const leadInMs = 80;
  clusters.forEach((cluster) => {
    writeUnsigned(trimmedBody, cluster.valueOffset, cluster.valueLength, cluster.timecode - baseTimecode + leadInMs);
  });

  const blob = new Blob([cleanHeader, trimmedBody], { type: mimeType });
  const adjustedDurationMs = durationMs ? Math.max(leadInMs, durationMs - discardedDuration + leadInMs) : null;
  const durationFixed = adjustedDurationMs ? await fixWebmDuration(blob, adjustedDurationMs, { logger: false }) : blob;
  return addWebmIndex(durationFixed, mimeType);
}
