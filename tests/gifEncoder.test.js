import { test } from "node:test";
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { CAPTURE_SRC, ENCODER_SRC, cropRect, makeEncoder, outSize } from "../plugins-src/clips/gifWorkers.js";

// Frames of solid colors with a moving red column.
function frames(w, h, n) {
  return Array.from({ length: n }, (_, f) => {
    const d = new Uint32Array(w * h);
    for (let p = 0; p < w * h; p++) d[p] = 0xff000000 | (((p % w) * 8) & 255) | (p % w === f ? 0xff : 0);
    return d;
  });
}

// Image descriptors (0x2c) of the GIF, walking its blocks.
function countImages(gif) {
  let i = 13 + 768; // header, screen descriptor and global palette
  let images = 0;
  const skipBlocks = () => {
    while (gif[i] !== 0) i += gif[i] + 1;
    i++;
  };
  while (gif[i] !== 0x3b) {
    if (gif[i] === 0x21) {
      i += 2;
      skipBlocks();
    } else if (gif[i] === 0x2c) {
      images++;
      i += 10 + 1; // descriptor, then the LZW minimum code size
      skipBlocks();
    } else throw new Error(`bad block 0x${gif[i].toString(16)} at ${i}`);
  }
  return images;
}

test("the GIF encoder writes a looping GIF89a with one image per frame", () => {
  const n = 5;
  const gif = makeEncoder()({ w: 20, h: 10, n, read: (i) => frames(20, 10, n)[i], delays: Array(n).fill(4), quality: 4 });
  assert.equal(Buffer.from(gif.subarray(0, 6)).toString(), "GIF89a");
  assert.equal(gif[6] | (gif[7] << 8), 20);
  assert.equal(gif[8] | (gif[9] << 8), 10);
  assert.equal(gif.at(-1), 0x3b);
  assert.equal(countImages(gif), n);
});

test("GIF sizes stay even and crops inside the canvas", () => {
  assert.deepEqual(outSize(640, 1280, 720), [640, 360]);
  assert.deepEqual(outSize(1280, 801, 451), [800, 450]); // never bigger than the source
  const [sx, sy, cw, ch] = cropRect({ cx: 0.99, cy: 0.01, w: 0.5, h: 0.5 }, 1000, 500);
  assert.deepEqual([sx, sy, cw, ch], [500, 0, 500, 250]);
});

test("the worker sources compile on their own", () => {
  for (const src of [CAPTURE_SRC, ENCODER_SRC]) {
    const self = {};
    new Function("self", src)(self);
    assert.equal(typeof self.onmessage, "function");
  }
});
