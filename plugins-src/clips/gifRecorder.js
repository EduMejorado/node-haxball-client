// GIF clips, the client side (from GifClip 2.3 by PAPURRI y Claudio): while "saveGif" is on and you
// are in a room, keeps the last seconds of the game canvas in a worker; save() turns them into a GIF.
// Uses only app.room, app.addOverlay (fallback) and app.notice: the same in Haxballcito and in the
// official client.
import { CAPTURE_SRC, ENCODER_SRC, outSize, stepCrop, cropRect } from "./gifWorkers.js";

const FULL = { cx: 0.5, cy: 0.5, w: 1, h: 1, smooth: false };
const ZOOM_LEVELS = [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5]; // the game's keys 1 to 7
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

function spawn(src) {
  const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  return worker;
}

export function isGifSupported() {
  return typeof Worker !== "undefined" && typeof OffscreenCanvas !== "undefined" && typeof createImageBitmap === "function";
}

export function createGifRecorder(app) {
  let cap = null; // capture worker
  let capMode = null; // "stream" or "overlay" (fallback)
  let source = null; // the canvas being recorded
  let track = null;
  let offOverlay = null;
  let enc = null; // encoder worker while a GIF is being made
  let pending = null; // { resolve, reject } of the save() waiting for the frames
  let gotFrame = false;
  let activeSince = 0;
  let active = false;
  let sentScore = "";
  let sentCrop = null;
  let sentCfg = "";
  let sentFps = 0;
  let lastTarget = FULL;
  let tickTimer = 0;
  let tickMs = 0;

  const vars = () => app.variables;
  const seconds = () => clamp(vars().gifSeconds | 0 || 8, 2, 30);

  const gameCanvas = () => {
    const c = app.gameCanvas ?? document.querySelector(".game-state-view canvas:not(.plugin-overlay)");
    return c && c.width && c.height && c.clientWidth ? c : null;
  };

  function cfgOf() {
    const v = vars();
    return {
      fps: clamp(v.gifFps | 0 || 25, 5, 50),
      seconds: seconds(),
      width: clamp(v.gifWidth | 0 || 640, 320, 1280),
      resize: v.gifQuality >= 5 ? "high" : "medium",
      maxBytes: clamp(v.gifMaxMemory | 0 || 384, 64, 2048) * 1048576,
    };
  }

  // Where the clip's camera looks: measured a few times a second, not on every frame.
  function cropTarget() {
    const room = app.room;
    const gs = room?.gameState;
    const r = room?.renderer;
    const src = source;
    if (!gs || !r || typeof r.mapToCanvas !== "function" || !src || !src.clientWidth) return FULL;
    const a = r.mapToCanvas(0, 0);
    const b = r.mapToCanvas(100, 0);
    if (!a || !b) return FULL;
    const v = vars();
    const current = (Math.abs(b.x - a.x) / 100) * (src.width / src.clientWidth); // zoom now, in canvas pixels
    const target = ZOOM_LEVELS[clamp(v.gifZoom | 0 || 2, 1, 7) - 1];
    const st = gs.stadium || room.stadium;
    const widest = st && st.width ? src.width / (2 * st.width + 100) : 0; // never wider than the field
    const zoom = current > 0 ? Math.max(1, Math.max(target, widest) / current) : 1; // only closer than now
    const w = 1 / zoom;
    let cx = 0.5;
    let cy = 0.5;
    let smooth = false;
    const ball = gs.physicsState?.discs?.[0];
    if (zoom > 1 && v.gifBallCamera && ball) {
      const p = r.mapToCanvas(ball.pos.x, ball.pos.y);
      if (p) {
        cx = p.x / src.clientWidth;
        cy = p.y / src.clientHeight;
        smooth = true;
      }
    }
    return { cx, cy, w, h: w, smooth };
  }

  function scoreOf(gs) {
    const E = gs.timeElapsed | 0;
    const limit = 60 * (gs.timeLimit || 0);
    return {
      red: String(gs.redScore | 0),
      blue: String(gs.blueScore | 0),
      min: Math.floor(E / 60),
      sec: E % 60,
      ot: limit > 0 && E > limit,
      warn: limit > 0 && E < limit && E > limit - 30,
    };
  }

  // A few times a second: pause, score and camera. Sends only what changed.
  function tick() {
    const room = app.room;
    if (!cap || !room) return;
    const gs = room.gameState;
    const paused = typeof room.isGamePaused === "function" ? room.isGamePaused() : !!gs && gs.pauseGameTickCounter === 120;
    const on = !!gs && !paused;
    if (on !== active) {
      active = on;
      activeSince = on ? performance.now() : 0;
      cap.postMessage({ cmd: "active", on });
    }
    if (!gs) return;
    if (vars().gifScore !== false) {
      const s = scoreOf(gs);
      const key = `${s.red}|${s.blue}|${s.min}|${s.sec}|${s.ot}|${s.warn}`;
      if (key !== sentScore) {
        sentScore = key;
        cap.postMessage({ cmd: "score", score: s });
      }
    }
    const t = cropTarget();
    lastTarget = t;
    const o = sentCrop;
    if (!o || Math.abs(o.cx - t.cx) > 0.0005 || Math.abs(o.cy - t.cy) > 0.0005 || Math.abs(o.w - t.w) > 0.0005 || o.smooth !== t.smooth) {
      sentCrop = t;
      cap.postMessage({ cmd: "crop", crop: t });
    }
  }
  function setTickRate(ms) {
    if (ms === tickMs) return;
    tickMs = ms;
    clearInterval(tickTimer);
    tickTimer = ms ? setInterval(tick, ms) : 0;
  }

  // ---- Capture ----
  function startOverlayMode() {
    capMode = "overlay";
    let last = 0;
    let cur = null;
    // Fallback only: used when the browser cannot capture the canvas by itself.
    offOverlay = app.addOverlay(() => {
      if (!cap || !active || !source) return;
      const cfg = cfgOf();
      const iv = 1000 / cfg.fps;
      const now = performance.now();
      if (now - last < iv - 2) return;
      const dt = last ? Math.min(now - last, iv * 3) : iv;
      last = now;
      const src = source;
      if (!src.isConnected || !src.width) return;
      const [ow, oh] = outSize(cfg.width, src.width, src.height);
      cur = stepCrop(cur, lastTarget, dt);
      const [sx, sy, cw, ch] = cropRect(cur, src.width, src.height);
      createImageBitmap(src, sx, sy, cw, ch, { resizeWidth: ow, resizeHeight: oh, resizeQuality: cfg.resize }).then(
        (bmp) => {
          if (!cap || capMode !== "overlay") return bmp.close();
          cap.postMessage({ cmd: "frame", bmp, mt: now, w: ow, h: oh, dt }, [bmp]);
        },
        () => {},
      );
    });
  }

  function startStreamMode() {
    if (typeof source.captureStream !== "function" || typeof MediaStreamTrackProcessor === "undefined") throw new Error("no captureStream");
    track = source.captureStream(sentFps).getVideoTracks()[0];
    if (!track) throw new Error("no video track");
    const proc = new MediaStreamTrackProcessor({ track });
    cap.postMessage({ cmd: "stream", readable: proc.readable }, [proc.readable]);
    capMode = "stream";
  }

  function startCapture(src) {
    source = src;
    gotFrame = false;
    activeSince = 0;
    active = false;
    sentScore = "";
    sentCrop = null;
    sentFps = cfgOf().fps;
    cap = spawn(CAPTURE_SRC);
    cap.onmessage = ({ data }) => {
      if (data.type === "first") gotFrame = true;
      else if (data.type === "error") console.warn("clips (GIF):", data.message);
      else if (data.type === "clip") onClip(data);
    };
    cap.onerror = (e) => console.error("clips (GIF):", e.message);
    sentCfg = JSON.stringify(cfgOf());
    cap.postMessage({ cmd: "cfg", cfg: cfgOf() });
    try {
      startStreamMode();
    } catch {
      startOverlayMode();
    }
    setTickRate(vars().gifBallCamera ? 50 : 250);
    tick();
  }

  function stopTrack() {
    if (!track) return;
    try {
      track.stop();
    } catch {
      /* already stopped */
    }
    track = null;
  }

  function stopCapture() {
    offOverlay?.();
    offOverlay = null;
    stopTrack();
    cap?.terminate(); // frees every kept frame
    cap = null;
    capMode = null;
    source = null;
    active = false;
    setTickRate(0);
    if (pending) {
      pending.resolve(null);
      pending = null;
    }
  }

  // Once a second: starts or restarts the capture and applies changed settings.
  function sync() {
    if (!app.room || !vars().saveGif || !isGifSupported()) {
      if (cap) stopCapture();
      return;
    }
    const src = gameCanvas();
    if (cap && (!source || !source.isConnected || src !== source)) stopCapture();
    if (!cap) {
      if (src) startCapture(src);
      return;
    }
    const cfg = cfgOf();
    if (cfg.fps !== sentFps) {
      stopCapture();
      return; // started again on the next round, at the new rate
    }
    const key = JSON.stringify(cfg);
    if (key !== sentCfg) {
      sentCfg = key;
      cap.postMessage({ cmd: "cfg", cfg });
    }
    setTickRate(vars().gifBallCamera ? 50 : 250);
    // the browser gives no frames: the fallback takes over
    if (capMode === "stream" && !gotFrame && activeSince && performance.now() - activeSince > 3000) {
      stopTrack();
      startOverlayMode();
    }
  }

  // ---- Saving ----
  function onClip({ frames, chat, fps, span }) {
    const waiting = pending;
    pending = null;
    if (!waiting) {
      (frames || []).forEach((f) => f.bmp.close());
      return;
    }
    if (!frames || frames.length < 2) {
      (frames || []).forEach((f) => f.bmp.close());
      waiting.reject(new Error("nothing recorded yet (a game has to be running)"));
      return;
    }
    const want = seconds();
    if (span < want * 0.85) {
      app.notice(`GIF: only ${span.toFixed(1)} s were recorded (of ${want} s): the game just started, was paused, or a clip was saved a moment ago.`);
    } else app.notice("GIF: making the clip...");
    const v = vars();
    const worker = spawn(ENCODER_SRC);
    enc = worker;
    const done = () => {
      worker.terminate();
      if (enc === worker) enc = null;
    };
    worker.onerror = (e) => {
      done();
      waiting.reject(new Error(e.message || "the GIF could not be made"));
    };
    worker.onmessage = ({ data }) => {
      if (data.error) {
        done();
        waiting.reject(new Error(data.error));
      } else if (data.gif) {
        done();
        waiting.resolve(data.gif);
      }
    };
    worker.postMessage(
      {
        frames,
        chat,
        opts: { quality: clamp(v.gifQuality | 0 || 4, 1, 5), score: v.gifScore !== false, scoreScale: Number(v.gifScoreScale) || 1, chat: !!v.gifChat, fps },
      },
      frames.map((f) => f.bmp),
    );
  }

  // Resolves to the GIF (Uint8Array), or null when nothing is being recorded.
  function save() {
    if (!cap) return Promise.resolve(null);
    if (enc || pending) return Promise.reject(new Error("still making the previous GIF"));
    return new Promise((resolve, reject) => {
      pending = { resolve, reject };
      cap.postMessage({ cmd: "take" });
    });
  }

  const chat = (text) => {
    if (cap && vars().gifChat) cap.postMessage({ cmd: "chat", t: Date.now(), text: String(text) });
  };

  const offLeft = app.on("roomLeft", () => {
    stopCapture();
    enc?.terminate();
    enc = null;
  });
  const timer = setInterval(sync, 1000);
  sync();

  return {
    save,
    chat,
    get recording() {
      return !!cap;
    },
    dispose() {
      clearInterval(timer);
      offLeft?.();
      stopCapture();
      enc?.terminate();
      enc = null;
    },
  };
}
