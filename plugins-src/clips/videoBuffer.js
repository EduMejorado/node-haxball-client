// Video side of the clips plugin: keeps the last seconds of the game canvas (and its sounds) as WebM
// chunks in memory, and cuts them into a playable, seekable clip on demand.
// From the 1.3 client's instant replay (useInstantReplay.js), without React.
import { createBoundedWebmClipOffThread } from "./webmClipClient.js";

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
  const stream = new MediaStream([...canvasStream.getVideoTracks(), ...(audio?.getAudioTracks?.() ?? [])]);
  const mimeType = selectMimeType();
  const recorder = new MediaRecorder(stream, {
    ...(mimeType ? { mimeType } : {}),
    videoBitsPerSecond: 2_500_000,
    videoKeyFrameIntervalDuration: 2000,
  });
  const type = recorder.mimeType || mimeType || "video/webm";
  let chunks = [];
  let header = null;

  recorder.ondataavailable = (event) => {
    if (!event.data?.size) return;
    const now = Date.now();
    const chunk = { blob: event.data, time: now };
    if (!header) header = chunk;
    chunks.push(chunk);
    const cutoff = now - (Math.max(5, Number(seconds()) || 15) + 3) * 1000;
    chunks = chunks.filter((item) => item.time >= cutoff);
  };
  recorder.start(1000);
  // The first chunk carries the WebM header every clip needs: ask for it right away.
  const headerTimer = setTimeout(() => {
    if (recorder.state === "recording") recorder.requestData();
  }, 60);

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
      recorder.ondataavailable = null;
      if (recorder.state !== "inactive") recorder.stop();
      canvasStream.getTracks().forEach((track) => track.stop());
      chunks = [];
      header = null;
    },
  };
}
