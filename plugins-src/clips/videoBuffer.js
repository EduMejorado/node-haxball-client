// Video side of the clips plugin: keeps the last seconds of the game canvas (and its sounds) as WebM
// chunks in memory, and cuts them into a playable, seekable clip on demand.
// From the 1.3 client's instant replay (useInstantReplay.js), without React.
import { createBoundedWebmClipOffThread } from "./webmClipClient.js";

const CLUSTER_ID = [0x1f, 0x43, 0xb6, 0x75];

function hasCluster(bytes) {
  for (let i = 0; i + CLUSTER_ID.length <= bytes.length; i++) {
    if (CLUSTER_ID.every((value, j) => bytes[i + j] === value)) return true;
  }
  return false;
}

function selectMimeType() {
  const candidates = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || "";
}

export const isVideoSupported = () => typeof MediaRecorder !== "undefined"
  && typeof HTMLCanvasElement !== "undefined" && Boolean(HTMLCanvasElement.prototype.captureStream);

// canvas: the game canvas; audio: a MediaStream with the game's sounds (or null);
// seconds(): how much to keep. Returns { save(seconds) -> Promise<{ blob, mimeType } | null>, stop() }.
export function startVideoBuffer(canvas, audio, seconds) {
  const canvasStream = canvas.captureStream(30);
  let chunks = [];
  let header = null;
  let recorder = null;
  let type = "video/webm";
  let watchdog = null;
  let headerTimer = null;

  const record = (withAudio) => {
    const tracks = [...canvasStream.getVideoTracks(), ...(withAudio ? audio?.getAudioTracks?.() ?? [] : [])];
    const mimeType = selectMimeType();
    const next = new MediaRecorder(new MediaStream(tracks), {
      ...(mimeType ? { mimeType } : {}),
      videoBitsPerSecond: 2_500_000,
      videoKeyFrameIntervalDuration: 2000,
    });
    type = next.mimeType || mimeType || "video/webm";
    chunks = [];
    header = null;
    // Every clip starts with the WebM header: everything the recorder gives before its first
    // cluster. It may come in several chunks (the first one is sometimes a single byte).
    const headParts = [];
    const readHeader = async () => {
      const blob = new Blob(headParts, { type });
      if (!header && recorder === next && hasCluster(new Uint8Array(await blob.arrayBuffer()))) header = { blob, time: Date.now() };
    };
    next.ondataavailable = (event) => {
      if (!event.data?.size || recorder !== next) return;
      const now = Date.now();
      const chunk = { blob: event.data, time: now };
      if (!header) {
        headParts.push(event.data);
        readHeader();
      }
      chunks.push(chunk);
      const cutoff = now - (Math.max(5, Number(seconds()) || 15) + 3) * 1000;
      chunks = chunks.filter((item) => item.time >= cutoff);
    };
    recorder = next;
    next.start(1000);
    // The first chunk carries the WebM header every clip needs: ask for it right away.
    clearTimeout(headerTimer);
    headerTimer = setTimeout(() => {
      if (next.state === "recording") next.requestData();
    }, 60);
  };

  const stopRecorder = () => {
    if (!recorder) return;
    recorder.ondataavailable = null;
    if (recorder.state !== "inactive") recorder.stop();
    recorder = null;
  };

  const withAudio = Boolean(audio?.getAudioTracks?.().length);
  record(withAudio);
  // A recorder with the game's sounds can stall after its first chunk (seen while the window is
  // hidden): then record the picture alone rather than nothing.
  if (withAudio) {
    watchdog = setTimeout(() => {
      // The header chunk comes at once even then: wait for data after it.
      if (chunks.length > 1) return;
      console.warn("clips: the video with sound is not recording; recording it without sound");
      stopRecorder();
      record(false);
    }, 3000);
  }

  return {
    async save(wantedSeconds = seconds()) {
      const durationMs = Math.max(1, Number(wantedSeconds) || 15) * 1000;
      const cutoff = Date.now() - durationMs;
      const selected = chunks.filter((chunk) => chunk.time >= cutoff);
      if (!selected.length || !header) return null;
      const availableMs = selected.length > 1 ? selected[selected.length - 1].time - selected[0].time + 1000 : 1000;
      const blob = await createBoundedWebmClipOffThread(header.blob, selected, type, Math.min(durationMs, availableMs));
      return blob?.size ? { blob, mimeType: type } : null;
    },
    stop() {
      clearTimeout(headerTimer);
      clearTimeout(watchdog);
      stopRecorder();
      canvasStream.getTracks().forEach((track) => track.stop());
      chunks = [];
      header = null;
    },
  };
}
