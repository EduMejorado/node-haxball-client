import { createBoundedWebmClip } from "./webmClip.js";

self.onmessage = async ({ data }) => {
  const { id, headerBlob, chunks, mimeType, durationMs } = data;
  try {
    const blob = await createBoundedWebmClip(headerBlob, chunks, mimeType, durationMs);
    self.postMessage({ id, blob });
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) });
  }
};
