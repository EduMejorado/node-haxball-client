import { createBoundedWebmClip } from "./webmClip.js";
// The worker is bundled on its own and inlined (scripts/build-plugins.mjs): a plugin is a single file.
import workerSource from "./webmClip.worker.js";

let worker = null;
let nextRequestId = 1;
const pendingRequests = new Map();

function rejectPending(error) {
  pendingRequests.forEach(({ reject }) => reject(error));
  pendingRequests.clear();
}

function getWorker() {
  if (worker) return worker;
  worker = new Worker(URL.createObjectURL(new Blob([workerSource], { type: "text/javascript" })));
  worker.onmessage = ({ data }) => {
    const request = pendingRequests.get(data.id);
    if (!request) return;
    pendingRequests.delete(data.id);
    if (data.error) request.reject(new Error(data.error));
    else request.resolve(data.blob);
  };
  worker.onerror = (event) => {
    const error = new Error(event.message || "Replay worker failed");
    rejectPending(error);
    worker?.terminate();
    worker = null;
  };
  return worker;
}

export function createBoundedWebmClipOffThread(headerBlob, chunks, mimeType, durationMs) {
  if (typeof Worker === "undefined") return createBoundedWebmClip(headerBlob, chunks, mimeType, durationMs);
  const id = nextRequestId;
  nextRequestId += 1;
  return new Promise((resolve, reject) => {
    pendingRequests.set(id, { resolve, reject });
    getWorker().postMessage({ id, headerBlob, chunks, mimeType, durationMs });
  });
}
