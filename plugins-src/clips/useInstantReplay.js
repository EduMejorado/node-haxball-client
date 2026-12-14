import { useCallback, useEffect, useRef, useState } from "react";
import { downloadFile } from "../../utils/downloadFile.js";
import { createBoundedWebmClipOffThread } from "./webmClipClient.js";

const safeFilePart = (value) => String(value || "room")
  .replace(/[<>:"/\\|?*]/g, "-")
  .replace(/\s+/g, " ")
  .trim()
  .slice(0, 60) || "room";

const timestampForFile = () => new Date().toISOString().replace(/[:.]/g, "-");

function selectMimeType() {
  const candidates = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || "";
}

export default function useInstantReplay({ canvasRef, soundRef, enabled, bufferSeconds, roomName }) {
  const chunksRef = useRef([]);
  const headerChunkRef = useRef(null);
  const recorderRef = useRef(null);
  const mimeTypeRef = useRef("video/webm");
  const roomNameRef = useRef(roomName);
  const bufferSecondsRef = useRef(bufferSeconds);
  const [isRecording, setIsRecording] = useState(false);
  const [isSavingReplay, setIsSavingReplay] = useState(false);
  const supported = typeof MediaRecorder !== "undefined" && typeof HTMLCanvasElement !== "undefined" && Boolean(HTMLCanvasElement.prototype.captureStream);

  useEffect(() => { roomNameRef.current = roomName; }, [roomName]);
  useEffect(() => { bufferSecondsRef.current = bufferSeconds; }, [bufferSeconds]);

  useEffect(() => {
    if (!enabled || !supported || !canvasRef.current) {
      setIsRecording(false);
      return undefined;
    }

    const canvasStream = canvasRef.current.captureStream(30);
    const audioTracks = soundRef.current?.recordingDestination?.stream?.getAudioTracks?.() || [];
    const stream = new MediaStream([...canvasStream.getVideoTracks(), ...audioTracks]);
    const mimeType = selectMimeType();
    const recorder = new MediaRecorder(stream, {
      ...(mimeType ? { mimeType } : {}),
      videoBitsPerSecond: 2_500_000,
      videoKeyFrameIntervalDuration: 2000,
    });
    recorderRef.current = recorder;
    mimeTypeRef.current = recorder.mimeType || mimeType || "video/webm";
    chunksRef.current = [];
    headerChunkRef.current = null;

    recorder.ondataavailable = (event) => {
      if (!event.data?.size) return;
      const now = Date.now();
      const chunk = { blob: event.data, time: now };
      if (!headerChunkRef.current) headerChunkRef.current = chunk;
      chunksRef.current.push(chunk);
      const cutoff = now - (Math.max(5, Number(bufferSecondsRef.current) || 30) + 3) * 1000;
      chunksRef.current = chunksRef.current.filter((item) => item.time >= cutoff);
    };
    recorder.onerror = () => setIsRecording(false);
    recorder.start(1000);
    const headerTimer = setTimeout(() => {
      if (recorder.state === "recording") recorder.requestData();
    }, 60);
    setIsRecording(true);

    return () => {
      clearTimeout(headerTimer);
      recorder.ondataavailable = null;
      recorder.onerror = null;
      if (recorder.state !== "inactive") recorder.stop();
      canvasStream.getTracks().forEach((track) => track.stop());
      if (recorderRef.current === recorder) recorderRef.current = null;
      chunksRef.current = [];
      headerChunkRef.current = null;
      setIsRecording(false);
    };
  }, [canvasRef, enabled, soundRef, supported]);

  const saveReplay = useCallback(async () => {
    const durationMs = Math.max(5, Number(bufferSecondsRef.current) || 30) * 1000;
    const cutoff = Date.now() - durationMs;
    const selected = chunksRef.current.filter((chunk) => chunk.time >= cutoff);
    if (!selected.length) return false;
    const availableMs = selected.length > 1 ? selected[selected.length - 1].time - selected[0].time + 1000 : 1000;
    setIsSavingReplay(true);
    try {
      const blob = await createBoundedWebmClipOffThread(
        headerChunkRef.current?.blob,
        selected,
        mimeTypeRef.current,
        Math.min(durationMs, availableMs),
      );
      if (!blob?.size) return false;
      downloadFile(`Instant-Replay-${safeFilePart(roomNameRef.current)}-${timestampForFile()}.webm`, mimeTypeRef.current, blob);
      return true;
    } catch (error) {
      console.warn("Could not create replay clip", error);
      return false;
    } finally {
      setIsSavingReplay(false);
    }
  }, []);

  return { supported, isRecording, isSavingReplay, saveReplay };
}
