import { useEffect, useState } from "react";
import { buildLastFmRecentTracksUrl, normalizeLastFmResponse } from "./musicProviders.js";

const INITIAL_STATE = { status: "setup", track: null, message: "Connect Last.fm" };

export default function useMusicNowPlaying(options = {}, enabled = false) {
  const [state, setState] = useState(INITIAL_STATE);
  const username = String(options.lastFmUsername || "").trim();
  const apiKey = String(options.lastFmApiKey || "").trim();
  const refreshSeconds = Math.min(120, Math.max(10, Number(options.refreshSeconds) || 15));

  useEffect(() => {
    if (!enabled) return undefined;
    if (!username || !apiKey) {
      setState(INITIAL_STATE);
      return undefined;
    }

    let controller;
    const load = async () => {
      controller?.abort();
      controller = new AbortController();
      setState((current) => current.track ? current : { status: "loading", track: null, message: "Loading music" });
      try {
        const response = await fetch(buildLastFmRecentTracksUrl(username, apiKey), { signal: controller.signal });
        if (!response.ok) throw new Error(`Last.fm returned ${response.status}`);
        const track = normalizeLastFmResponse(await response.json());
        if (!track) setState({ status: "idle", track: null, message: "No recent tracks" });
        else setState({ status: track.nowPlaying ? "playing" : "idle", track, message: track.nowPlaying ? "Now playing" : "Last played" });
      } catch (error) {
        if (error?.name !== "AbortError") setState((current) => ({ status: "error", track: current.track, message: "Last.fm unavailable" }));
      }
    };

    load();
    const interval = setInterval(load, refreshSeconds * 1000);
    return () => { clearInterval(interval); controller?.abort(); };
  }, [apiKey, enabled, refreshSeconds, username]);

  return state;
}
