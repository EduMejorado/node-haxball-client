// GIF clips: the capture and the encoder of GifClip 2.3 (by PAPURRI y Claudio), part of Clips.
//
// Capture: the browser copies the game canvas (captureStream) into a worker that keeps the last
// seconds as small bitmaps, already cropped (zoom, ball camera) and scaled. Nothing runs in the
// game's drawing loop. Without captureStream a fallback copies the canvas from app.addOverlay.
// Encoding: another worker draws Haxball's scoreboard and the chat over each frame and writes the
// GIF (global palette, only the changed area of each frame, fast LZW).
//
// The worker functions are sent to the workers as text: they must not use anything from outside.

// Tamaño del GIF: nunca más grande que la fuente, siempre par.
function outSize(width, sw, sh) {
  const w = Math.max(2, Math.min(width, sw) & ~1);
  return [w, Math.max(2, Math.round((sh * w) / sw) & ~1)];
}

// Acerca la cámara del clip al objetivo; solo suaviza el movimiento del centro.
function stepCrop(cur, tgt, dt) {
  if (!cur) return { cx: tgt.cx, cy: tgt.cy, w: tgt.w, h: tgt.h };
  const k = tgt.smooth ? 1 - Math.exp(-dt / 150) : 1;
  return { cx: cur.cx + (tgt.cx - cur.cx) * k, cy: cur.cy + (tgt.cy - cur.cy) * k, w: tgt.w, h: tgt.h };
}

// Recorte en píxeles de la fuente a partir de fracciones (0 a 1).
function cropRect(c, sw, sh) {
  const cw = Math.min(sw, Math.max(2, Math.round(c.w * sw)));
  const ch = Math.min(sh, Math.max(2, Math.round(c.h * sh)));
  const sx = Math.min(Math.max(Math.round(c.cx * sw - cw / 2), 0), sw - cw);
  const sy = Math.min(Math.max(Math.round(c.cy * sh - ch / 2), 0), sh - ch);
  return [sx, sy, cw, ch];
}

// ---------------------------------------------------------------------------
// Worker de captura: guarda los últimos cuadros ya recortados y reducidos.
// ---------------------------------------------------------------------------
function captureWorker() {
  let cfg = { fps: 25, seconds: 8, width: 640, resize: "medium", maxBytes: 400 * 1048576 };
  let frames = [];
  let active = false;
  let score = null;
  let chat = [];
  let target = { cx: 0.5, cy: 0.5, w: 1, h: 1, smooth: false };
  let cur = null;
  let lastMt = 0;
  let useTs = null;
  let sentFirst = false;
  let bytes = 1;
  let rec = 0; // tiempo grabado en total (sin contar las pausas)
  let effFps = 25; // fps realmente usados (pueden ser menos que los pedidos si falta memoria)

  const drop = () => {
    for (const f of frames) f.bmp.close();
    frames = [];
    lastMt = 0;
  };
  const trim = () => {
    const max = Math.max(2, Math.floor(cfg.maxBytes / bytes)); // tope de memoria
    while (frames.length > max) frames.shift().bmp.close();
    while (frames.length > 2 && rec - frames[0].rec > cfg.seconds * 1000) frames.shift().bmp.close();
  };
  function push(bmp, mt, w, h, dt) {
    if (frames.length && (frames[0].w !== w || frames[0].h !== h)) drop();
    bytes = w * h * 4;
    rec += dt;
    frames.push({ bmp, t: Date.now(), mt, w, h, score, rec });
    trim();
  }

  async function fromVideo(frame) {
    if (!sentFirst) {
      sentFirst = true;
      self.postMessage({ type: "first" });
    }
    if (!active) return;
    if (useTs === null) useTs = frame.timestamp > 0;
    const mt = useTs ? frame.timestamp / 1000 : performance.now();
    const sw = frame.displayWidth;
    const sh = frame.displayHeight;
    if (!sw || !sh) return;
    const [ow, oh] = outSize(cfg.width, sw, sh);
    // Si los segundos pedidos no entran en la memoria con los fps pedidos, se bajan los fps efectivos
    // (el clip sigue durando lo pedido, solo con menos cuadros) en vez de acortar el clip.
    const maxFrames = Math.floor((cfg.maxBytes / (ow * oh * 4)) * 0.9);
    effFps = Math.max(2, Math.min(cfg.fps, maxFrames / cfg.seconds));
    const iv = 1000 / effFps;
    if (lastMt && mt - lastMt < iv * 0.75) return; // llegó más rápido de lo pedido
    const dt = lastMt ? Math.min(mt - lastMt, iv * 3) : iv;
    lastMt = mt;
    cur = stepCrop(cur, target, dt);
    const [sx, sy, cw, ch] = cropRect(cur, sw, sh);
    const bmp = await createImageBitmap(frame, sx, sy, cw, ch, { resizeWidth: ow, resizeHeight: oh, resizeQuality: cfg.resize });
    push(bmp, mt, ow, oh, dt);
  }

  async function pump(readable) {
    const reader = readable.getReader();
    try {
      for (;;) {
        const r = await reader.read();
        if (r.done) break;
        const frame = r.value;
        try {
          await fromVideo(frame);
        } catch (e) {
          // un cuadro perdido no importa
        } finally {
          frame.close();
        }
      }
    } catch (e) {
      self.postMessage({ type: "error", message: String((e && e.message) || e) });
    }
  }

  self.onmessage = ({ data: m }) => {
    switch (m.cmd) {
      case "cfg":
        cfg = Object.assign({}, cfg, m.cfg);
        trim();
        break;
      case "stream":
        pump(m.readable);
        break;
      case "frame": // respaldo: el cuadro ya viene recortado y reducido
        if (active) push(m.bmp, m.mt, m.w, m.h, m.dt);
        else m.bmp.close();
        break;
      case "active":
        active = m.on;
        if (!m.on) lastMt = 0;
        break;
      case "crop":
        target = m.crop;
        break;
      case "score":
        score = m.score;
        break;
      case "chat":
        chat.push({ t: m.t, text: m.text });
        if (chat.length > 100) chat.shift();
        break;
      case "clear":
        drop();
        break;
      case "take": {
        const list = frames.map((f) => ({ bmp: f.bmp, t: f.t, mt: f.mt, score: f.score }));
        const span = frames.length ? (rec - frames[0].rec) / 1000 + 1 / effFps : 0; // segundos grabados
        frames = [];
        lastMt = 0;
        self.postMessage({ type: "clip", frames: list, chat: chat.slice(), fps: effFps, span }, list.map((f) => f.bmp));
        break;
      }
    }
  };
}

// ---------------------------------------------------------------------------
// Codificador de GIF (función pura: se puede probar sin navegador).
// ---------------------------------------------------------------------------
function makeEncoder() {
  // bits: precisión del histograma; tol: tolerancia para no repintar píxeles casi iguales;
  // km: pasadas de refinamiento de la paleta; samples: cuadros usados para armar la paleta.
  const QUALITY = [
    { bits: 5, tol: 28, km: 0, samples: 8 },
    { bits: 5, tol: 20, km: 0, samples: 10 },
    { bits: 6, tol: 14, km: 1, samples: 14 },
    { bits: 6, tol: 9, km: 2, samples: 18 },
    { bits: 6, tol: 4, km: 2, samples: 24 },
  ];
  const WR = 2;
  const WG = 4;
  const WB = 3; // el ojo distingue más el verde

  return function encodeGif({ w, h, n, read, delays, quality, onProgress }) {
    const Q = QUALITY[Math.min(5, Math.max(1, quality | 0)) - 1];
    const qb = Q.bits;
    const SH = 8 - qb;
    const S2 = 2 * qb;
    const NB = 1 << (3 * qb);
    const MASK = (1 << qb) - 1;
    const total = w * h;

    // ---- 1) Histograma de algunos cuadros (guarda la suma real de cada color) ----
    const cnt = new Uint32Array(NB);
    const sr = new Float64Array(NB);
    const sg = new Float64Array(NB);
    const sb = new Float64Array(NB);
    const want = Math.min(n, Q.samples);
    for (let s = 0; s < want; s++) {
      const d = read(want === 1 ? 0 : Math.round((s * (n - 1)) / (want - 1)));
      for (let p = 0; p < total; p++) {
        const c = d[p];
        const r = c & 255;
        const g = (c >> 8) & 255;
        const b = (c >> 16) & 255;
        const k = ((r >> SH) << S2) | ((g >> SH) << qb) | (b >> SH);
        cnt[k]++;
        sr[k] += r;
        sg[k] += g;
        sb[k] += b;
      }
    }
    const keys = [];
    for (let k = 0; k < NB; k++) if (cnt[k]) keys.push(k);

    // ---- 2) Paleta de 255 colores (median cut) + refinamiento; el índice 255 es "transparente" ----
    function mkBox(list) {
      let r0 = MASK, r1 = 0, g0 = MASK, g1 = 0, b0 = MASK, b1 = 0, tot = 0;
      for (let i = 0; i < list.length; i++) {
        const k = list[i];
        const r = k >> S2;
        const g = (k >> qb) & MASK;
        const b = k & MASK;
        if (r < r0) r0 = r;
        if (r > r1) r1 = r;
        if (g < g0) g0 = g;
        if (g > g1) g1 = g;
        if (b < b0) b0 = b;
        if (b > b1) b1 = b;
        tot += cnt[k];
      }
      const rr = r1 - r0;
      const gr = g1 - g0;
      const br = b1 - b0;
      const axis = rr >= gr && rr >= br ? 0 : gr >= br ? 1 : 2;
      const range = axis === 0 ? rr : axis === 1 ? gr : br;
      return { list, axis, tot, score: list.length > 1 && range > 0 ? range * Math.sqrt(tot) : 0 };
    }
    const boxes = [mkBox(keys)];
    while (boxes.length < 255) {
      let bi = -1;
      let bs = 0;
      for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].score > bs) {
          bs = boxes[i].score;
          bi = i;
        }
      }
      if (bi < 0) break;
      const b = boxes[bi];
      const sh = b.axis === 0 ? S2 : b.axis === 1 ? qb : 0;
      const list = b.list.sort((x, y) => ((x >> sh) & MASK) - ((y >> sh) & MASK));
      let half = b.tot / 2;
      let cut = 0;
      while (cut < list.length - 1 && half > 0) half -= cnt[list[cut++]];
      cut = Math.max(1, cut);
      boxes[bi] = mkBox(list.slice(0, cut));
      boxes.push(mkBox(list.slice(cut)));
    }
    const pc = boxes.length;
    const pr = new Float64Array(pc);
    const pg = new Float64Array(pc);
    const pb = new Float64Array(pc);
    boxes.forEach((box, i) => {
      let R = 0, G = 0, B = 0, N = 0;
      for (const k of box.list) {
        R += sr[k];
        G += sg[k];
        B += sb[k];
        N += cnt[k];
      }
      pr[i] = R / N;
      pg[i] = G / N;
      pb[i] = B / N;
    });
    if (Q.km) {
      const nk = keys.length;
      const kr = new Float32Array(nk);
      const kg = new Float32Array(nk);
      const kb = new Float32Array(nk);
      const kw = new Float32Array(nk);
      for (let j = 0; j < nk; j++) {
        const k = keys[j];
        kw[j] = cnt[k];
        kr[j] = sr[k] / cnt[k];
        kg[j] = sg[k] / cnt[k];
        kb[j] = sb[k] / cnt[k];
      }
      for (let it = 0; it < Q.km; it++) {
        const ar = new Float64Array(pc);
        const ag = new Float64Array(pc);
        const ab = new Float64Array(pc);
        const an = new Float64Array(pc);
        for (let j = 0; j < nk; j++) {
          let best = 0;
          let bd = Infinity;
          for (let i = 0; i < pc; i++) {
            const dr = kr[j] - pr[i];
            const dg = kg[j] - pg[i];
            const db = kb[j] - pb[i];
            const d = WR * dr * dr + WG * dg * dg + WB * db * db;
            if (d < bd) {
              bd = d;
              best = i;
            }
          }
          ar[best] += kr[j] * kw[j];
          ag[best] += kg[j] * kw[j];
          ab[best] += kb[j] * kw[j];
          an[best] += kw[j];
        }
        for (let i = 0; i < pc; i++) {
          if (an[i]) {
            pr[i] = ar[i] / an[i];
            pg[i] = ag[i] / an[i];
            pb[i] = ab[i] / an[i];
          }
        }
      }
    }
    const palette = new Uint8Array(768);
    const palR = new Int16Array(256);
    const palG = new Int16Array(256);
    const palB = new Int16Array(256);
    for (let i = 0; i < pc; i++) {
      palR[i] = Math.round(pr[i]);
      palG[i] = Math.round(pg[i]);
      palB[i] = Math.round(pb[i]);
      palette[i * 3] = palR[i];
      palette[i * 3 + 1] = palG[i];
      palette[i * 3 + 2] = palB[i];
    }

    // color más cercano, recordado por cada casilla del histograma
    const lut = new Int16Array(NB).fill(-1);
    const halfBin = SH ? 1 << (SH - 1) : 0;
    function near(k) {
      let r, g, b;
      if (cnt[k]) {
        r = sr[k] / cnt[k];
        g = sg[k] / cnt[k];
        b = sb[k] / cnt[k];
      } else {
        r = ((k >> S2) << SH) + halfBin;
        g = (((k >> qb) & MASK) << SH) + halfBin;
        b = ((k & MASK) << SH) + halfBin;
      }
      let best = 0;
      let bd = Infinity;
      for (let i = 0; i < pc; i++) {
        const dr = r - palR[i];
        const dg = g - palG[i];
        const db = b - palB[i];
        const d = WR * dr * dr + WG * dg * dg + WB * db * db;
        if (d < bd) {
          bd = d;
          best = i;
        }
      }
      return (lut[k] = best);
    }

    // ---- 3) Salida ----
    let out = new Uint8Array(1 << 20);
    let len = 0;
    const ensure = (m) => {
      if (len + m <= out.length) return;
      let size = out.length * 2;
      while (size < len + m) size *= 2;
      const bigger = new Uint8Array(size);
      bigger.set(out.subarray(0, len));
      out = bigger;
    };
    const byte = (v) => {
      ensure(1);
      out[len++] = v;
    };
    const word = (v) => {
      byte(v & 255);
      byte((v >> 8) & 255);
    };
    const bytes = (a) => {
      for (let i = 0; i < a.length; i++) byte(a[i]);
    };

    const HB = 14;
    const HS = 1 << HB;
    const hk = new Int32Array(HS);
    const hv = new Uint16Array(HS);
    const blk = new Uint8Array(255);
    function lzw(px, count) {
      byte(8);
      let bl = 0, acc = 0, nb = 0, size = 9, next = 258;
      const flush = () => {
        ensure(256);
        out[len++] = bl;
        for (let i = 0; i < bl; i++) out[len++] = blk[i];
        bl = 0;
      };
      const emit = (code) => {
        acc |= code << nb;
        nb += size;
        while (nb >= 8) {
          blk[bl++] = acc & 255;
          acc >>>= 8;
          nb -= 8;
          if (bl === 255) flush();
        }
      };
      hk.fill(0);
      emit(256);
      let prefix = px[0];
      for (let i = 1; i < count; i++) {
        const k = px[i];
        const key = (prefix << 8) | k;
        let h = Math.imul(key, 0x9e3779b1) >>> (32 - HB);
        let code = -1;
        for (;;) {
          const e = hk[h];
          if (e === 0) break;
          if (e === key + 1) {
            code = hv[h];
            break;
          }
          h = (h + 1) & (HS - 1);
        }
        if (code >= 0) {
          prefix = code;
          continue;
        }
        emit(prefix);
        if (next === 4096) {
          emit(256);
          hk.fill(0);
          next = 258;
          size = 9;
        } else {
          if (next >= 1 << size) size++;
          hk[h] = key + 1;
          hv[h] = next++;
        }
        prefix = k;
      }
      emit(prefix);
      emit(257);
      if (nb > 0) blk[bl++] = acc & 255;
      if (bl) flush();
      byte(0);
    }

    bytes([71, 73, 70, 56, 57, 97]); // "GIF89a"
    word(w);
    word(h);
    bytes([0xf7, 0, 0]);
    bytes(palette);
    bytes([0x21, 0xff, 11, 78, 69, 84, 83, 67, 65, 80, 69, 50, 46, 48, 3, 1, 0, 0, 0]); // en bucle

    // ---- 4) Cuadros: solo se escribe el rectángulo que cambió, y solo los píxeles que cambiaron ----
    const praw = new Uint32Array(total); // último color real visto en cada píxel
    const pidx = new Uint8Array(total); // índice que se está mostrando en cada píxel
    const outIdx = new Uint8Array(total);
    const sub = new Uint8Array(total);
    const tol2 = Q.tol * Q.tol * (WR + WG + WB);
    for (let f = 0; f < n; f++) {
      const d = read(f);
      let x0 = w, x1 = -1, y0 = h, y1 = -1;
      if (f === 0) {
        for (let p = 0; p < total; p++) {
          const c = d[p];
          const k = (((c & 255) >> SH) << S2) | ((((c >> 8) & 255) >> SH) << qb) | (((c >> 16) & 255) >> SH);
          let idx = lut[k];
          if (idx < 0) idx = near(k);
          outIdx[p] = idx;
          pidx[p] = idx;
          praw[p] = c;
        }
        x0 = 0;
        y0 = 0;
        x1 = w - 1;
        y1 = h - 1;
      } else {
        for (let y = 0, p = 0; y < h; y++) {
          for (let x = 0; x < w; x++, p++) {
            const c = d[p];
            if (c === praw[p]) {
              outIdx[p] = 255;
              continue;
            }
            praw[p] = c;
            const r = c & 255;
            const g = (c >> 8) & 255;
            const b = (c >> 16) & 255;
            const k = ((r >> SH) << S2) | ((g >> SH) << qb) | (b >> SH);
            let idx = lut[k];
            if (idx < 0) idx = near(k);
            const pi = pidx[p];
            if (idx === pi) {
              outIdx[p] = 255;
              continue;
            }
            if (tol2) {
              const dr = r - palR[pi];
              const dg = g - palG[pi];
              const db = b - palB[pi];
              if (WR * dr * dr + WG * dg * dg + WB * db * db <= tol2) {
                outIdx[p] = 255;
                continue;
              }
            }
            outIdx[p] = idx;
            pidx[p] = idx;
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
          }
        }
      }
      let bx = 0, by = 0, bw = 1, bh = 1;
      if (x1 < 0) {
        sub[0] = 255; // nada cambió: un píxel transparente solo para mantener el tiempo
      } else {
        bx = x0;
        by = y0;
        bw = x1 - x0 + 1;
        bh = y1 - y0 + 1;
        let o = 0;
        for (let y = y0; y <= y1; y++) {
          sub.set(outIdx.subarray(y * w + x0, y * w + x1 + 1), o);
          o += bw;
        }
      }
      bytes([0x21, 0xf9, 4, 0x05]);
      word(delays[f]);
      bytes([255, 0]);
      byte(0x2c);
      word(bx);
      word(by);
      word(bw);
      word(bh);
      byte(0);
      lzw(sub, bw * bh);
      if (onProgress && f % 8 === 0) onProgress(f / n);
    }
    byte(0x3b);
    return out.slice(0, len);
  };
}

// ---------------------------------------------------------------------------
// Worker del GIF: arma el archivo con el marcador de Haxball y el chat.
// ---------------------------------------------------------------------------
function encoderWorker() {
  const encodeGif = makeEncoder();
  const FONT = "'Arial Black','Arial Bold',Gadget,sans-serif";

  // Duración de cada cuadro en centésimas, siguiendo el tiempo real sin acumular error.
  function delaysOf(frames, fps) {
    const nominal = 1000 / fps;
    const res = [];
    let real = 0;
    let shown = 0;
    for (let i = 0; i < frames.length; i++) {
      let dt = i < frames.length - 1 ? frames[i + 1].mt - frames[i].mt : nominal;
      if (!(dt > 0)) dt = nominal;
      real += Math.min(dt, nominal * 3) / 10;
      const d = Math.max(2, Math.round(real) - shown);
      shown += d;
      res.push(d);
    }
    return res;
  }

  function rounded(ctx, x, y, s, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + s, y, x + s, y + s, r);
    ctx.arcTo(x + s, y + s, x, y + s, r);
    ctx.arcTo(x, y + s, x, y, r);
    ctx.arcTo(x, y, x + s, y, r);
    ctx.closePath();
    ctx.fill();
  }

  // Marcador por defecto de Haxball: barra de 35 px (#1b2328) con íconos de 23 px, Arial Black 20 px,
  // 100 px entre marcador y reloj, y el lugar de "OVERTIME!" siempre reservado.
  function drawBar(ctx, w, s, tMs, k) {
    ctx.save();
    ctx.font = "900 20px " + FONT;
    ctx.textBaseline = "middle";
    const dash = ctx.measureText("-").width;
    const colon = ctx.measureText(":").width;
    const ot = ctx.measureText("OVERTIME!").width;
    const board = 23 + 35 + dash + 35 + 23;
    const bw = 5 + board + 100 + ot + 20 + 60 + colon + 5;
    ctx.translate(Math.round((w - bw * k) / 2), 0);
    ctx.scale(k, k);
    ctx.fillStyle = "#1b2328";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(bw, 0);
    ctx.lineTo(bw, 30);
    ctx.arcTo(bw, 35, bw - 5, 35, 5);
    ctx.lineTo(5, 35);
    ctx.arcTo(0, 35, 0, 30, 5);
    ctx.closePath();
    ctx.fill();

    const cy = 18.5;
    rounded(ctx, 5, 6, 23, 5, "#e56e56");
    rounded(ctx, 5 + board - 23, 6, 23, 5, "#5689e5");
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText(s.red, 5 + 23 + 17.5, cy, 35);
    ctx.fillText(s.blue, 5 + 23 + 35 + dash + 17.5, cy, 35);
    ctx.textAlign = "left";
    ctx.fillText("-", 5 + 23 + 35, cy);

    const tx = 5 + board + 100;
    if (s.ot) ctx.fillText("OVERTIME!", tx, cy);
    const dx = tx + ot + 20;
    const mm = String(s.min % 100).padStart(2, "0");
    const ss = String(s.sec % 60).padStart(2, "0");
    const cells = [
      [mm[0], dx + 7.5],
      [mm[1], dx + 22.5],
      [ss[0], dx + 30 + colon + 7.5],
      [ss[1], dx + 30 + colon + 22.5],
    ];
    const warn = s.warn ? (() => { const ph = (tMs % 600) / 300; return ph < 1 ? ph : 2 - ph; })() : 0;
    ctx.textAlign = "center";
    for (const [ch, x] of cells) ctx.fillText(ch, x, cy);
    ctx.textAlign = "left";
    ctx.fillText(":", dx + 30, cy);
    if (warn > 0) {
      // los últimos 30 segundos parpadean en rojo claro, como en el juego
      ctx.globalAlpha = warn;
      ctx.fillStyle = "#ff8080";
      ctx.textAlign = "center";
      for (const [ch, x] of cells) ctx.fillText(ch, x, cy);
      ctx.textAlign = "left";
      ctx.fillText(":", dx + 30, cy);
    }
    ctx.restore();
  }

  function drawChat(ctx, w, h, lines) {
    const u = w / 640;
    ctx.save();
    ctx.font = "bold " + Math.round(12 * u) + "px Arial, sans-serif";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    lines.forEach((line, i) => {
      const y = h - (lines.length - i) * 17 * u - 4 * u;
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.fillRect(4 * u, y, 300 * u, 16 * u);
      ctx.fillStyle = "#fff";
      ctx.fillText(line, 8 * u, y + 8.5 * u, 292 * u);
    });
    ctx.restore();
  }

  self.onmessage = ({ data: { frames, chat, opts } }) => {
    try {
      const w = frames[0].bmp.width;
      const h = frames[0].bmp.height;
      const ctx = new OffscreenCanvas(w, h).getContext("2d", { willReadFrequently: true });
      const k = (w / 1020) * opts.scoreScale;
      const read = (i) => {
        const f = frames[i];
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(f.bmp, 0, 0, w, h);
        if (opts.score && f.score) drawBar(ctx, w, f.score, f.mt, k);
        if (opts.chat) {
          const lines = chat.filter((m) => m.t <= f.t && f.t - m.t < 10000).slice(-5).map((m) => m.text);
          if (lines.length) drawChat(ctx, w, h, lines);
        }
        return new Uint32Array(ctx.getImageData(0, 0, w, h).data.buffer);
      };
      const gif = encodeGif({
        w,
        h,
        n: frames.length,
        read,
        delays: delaysOf(frames, Math.min(50, opts.fps)),
        quality: opts.quality,
        onProgress: (p) => self.postMessage({ progress: p }),
      });
      frames.forEach((f) => f.bmp.close());
      self.postMessage({ gif }, [gif.buffer]);
    } catch (e) {
      self.postMessage({ error: String((e && e.message) || e) });
    }
  };
}

const WORKER_SHARED = "const outSize=" + outSize + ";const stepCrop=" + stepCrop + ";const cropRect=" + cropRect + ";";

export const CAPTURE_SRC = WORKER_SHARED + "(" + captureWorker + ")()";
export const ENCODER_SRC = "const makeEncoder=" + makeEncoder + ";(" + encoderWorker + ")()";
export { outSize, stepCrop, cropRect, makeEncoder };
