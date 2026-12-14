import { useEffect, useRef, useState } from "react";
import { buildLastFmRecentTracksUrl, buildLibreFmRecentTracksUrl, fetchListenBrainzTrack, normalizeLastFmResponse, withArtwork } from "./musicProviders.js";
import { fetchSpotifyTrack, refreshSpotifyToken } from "./spotify.js";
import { isLocalMediaSupported, pickLocalTrack, subscribeLocalMedia } from "./localMedia.js";

const SETUP_MESSAGES = {
  local: "Nothing playing",
  youtube: "Play YouTube Music",
  listenbrainz: "Enter ListenBrainz user",
  librefm: "Enter Libre.fm user",
  lastfm: "Connect Last.fm",
  spotify: "Connect Spotify",
};
const PROVIDER_NAMES = { listenbrainz: "ListenBrainz", librefm: "Libre.fm", lastfm: "Last.fm", spotify: "Spotify" };
const PROVIDERS = Object.keys(SETUP_MESSAGES);
// Providers read from this PC's media sessions instead of polling a web API.
const LOCAL_PROVIDERS = new Set(["local", "youtube"]);

export function isLocalMusicProvider(provider) {
  return LOCAL_PROVIDERS.has(provider);
}

export function musicProvider(options) {
  return PROVIDERS.includes(options?.provider) ? options.provider : "local";
}

async function loadScrobblerTrack(url, service, signal) {
  const response = await fetch(url, { signal });
  // Last.fm and Libre.fm send their error code in the JSON body even on 4xx responses.
  const body = await response.json().catch(() => null);
  if (!body) throw new Error(`${PROVIDER_NAMES[service]} returned ${response.status}`);
  return normalizeLastFmResponse(body, service);
}

function errorMessage(error, provider) {
  if (["LastFmError", "SpotifyError", "ListenBrainzError"].includes(error?.name)) return error.message;
  return `${PROVIDER_NAMES[provider]} unavailable`;
}

/**
 * Polls the configured music provider.
 * onOptionsChange(patch) persists provider state that changes over time (Spotify may rotate the
 * refresh token when the access token is renewed).
 */
export default function useMusicNowPlaying(options = {}, enabled = false, onOptionsChange) {
  const provider = musicProvider(options);
  const [state, setState] = useState({ status: "setup", track: null, message: SETUP_MESSAGES[provider] });
  const username = String(options.lastFmUsername || "").trim();
  const listenBrainzUsername = String(options.listenBrainzUsername || "").trim();
  const libreFmUsername = String(options.libreFmUsername || "").trim();
  const apiKey = String(options.lastFmApiKey || "").trim();
  const spotifyClientId = String(options.spotifyClientId || "").trim();
  const spotifyRefreshToken = String(options.spotifyRefreshToken || "").trim();
  const includeLastPlayed = options.showLastPlayed !== false;
  const refreshSeconds = Math.min(120, Math.max(10, Number(options.refreshSeconds) || 15));
  const onOptionsChangeRef = useRef(onOptionsChange);
  onOptionsChangeRef.current = onOptionsChange;
  // Access tokens live only in memory; they expire after an hour anyway.
  const spotifyTokenRef = useRef(null);

  useEffect(() => {
    if (!enabled || !LOCAL_PROVIDERS.has(provider)) return undefined;
    if (!isLocalMediaSupported()) {
      setState({ status: "error", track: null, message: "Reading this PC needs Windows" });
      return undefined;
    }
    return subscribeLocalMedia(({ tracks, error }) => {
      const track = error ? null : pickLocalTrack(tracks, provider === "youtube" ? "youtube" : "any");
      if (error) setState({ status: "error", track: null, message: error });
      else if (!track) setState({ status: "idle", track: null, message: SETUP_MESSAGES[provider] });
      else setState({ status: track.nowPlaying ? "playing" : "idle", track, message: track.nowPlaying ? "Now playing" : "Paused" });
    });
  }, [enabled, provider]);

  useEffect(() => {
    if (!enabled || LOCAL_PROVIDERS.has(provider)) return undefined;
    const configured = {
      spotify: spotifyClientId && spotifyRefreshToken,
      listenbrainz: listenBrainzUsername,
      librefm: libreFmUsername,
      lastfm: username && apiKey,
    }[provider];
    if (!configured) {
      setState({ status: "setup", track: null, message: SETUP_MESSAGES[provider] });
      return undefined;
    }

    let controller;
    let stopped = false;
    let interval;

    const spotifyAccessToken = async () => {
      const cached = spotifyTokenRef.current;
      if (cached?.refreshToken === spotifyRefreshToken && cached.expiresAt - 60_000 > Date.now()) return cached.accessToken;
      const tokens = await refreshSpotifyToken(spotifyClientId, spotifyRefreshToken);
      spotifyTokenRef.current = tokens;
      if (tokens.refreshToken && tokens.refreshToken !== spotifyRefreshToken) {
        // Spotify rotated the refresh token: keep the cached access token valid for the new one.
        spotifyTokenRef.current = { ...tokens };
        onOptionsChangeRef.current?.({ spotifyRefreshToken: tokens.refreshToken });
      }
      return tokens.accessToken;
    };

    const load = async () => {
      if (stopped) return;
      controller?.abort();
      controller = new AbortController();
      setState((current) => current.track ? current : { status: "loading", track: null, message: "Loading music" });
      try {
        const signal = controller.signal;
        let track;
        if (provider === "spotify") track = await fetchSpotifyTrack(await spotifyAccessToken(), { includeLastPlayed, signal });
        else if (provider === "listenbrainz") track = await fetchListenBrainzTrack(listenBrainzUsername, { includeLastPlayed, signal });
        else if (provider === "librefm") track = await loadScrobblerTrack(buildLibreFmRecentTracksUrl(libreFmUsername), "librefm", signal);
        else track = await loadScrobblerTrack(buildLastFmRecentTracksUrl(username, apiKey), "lastfm", signal);
        if (provider !== "spotify") track = await withArtwork(track, signal);
        if (stopped) return;
        if (!track) setState({ status: "idle", track: null, message: provider === "spotify" ? "Nothing playing" : "No recent tracks" });
        else setState({ status: track.nowPlaying ? "playing" : "idle", track, message: track.nowPlaying ? "Now playing" : "Last played" });
      } catch (error) {
        if (error?.name === "AbortError" || stopped) return;
        if (error?.detail || error?.code) console.warn(`[Music HUD] ${provider} error:`, error.code ?? error.status ?? "", error.detail ?? error.message);
        if (error?.needsReconnect) {
          // Polling again cannot fix an expired grant; wait until the user reconnects.
          spotifyTokenRef.current = null;
          stopped = true;
          clearInterval(interval);
        }
        setState((current) => ({ status: "error", track: current.track, message: errorMessage(error, provider) }));
      }
    };

    load();
    interval = setInterval(load, refreshSeconds * 1000);
    return () => { stopped = true; clearInterval(interval); controller?.abort(); };
  }, [apiKey, enabled, includeLastPlayed, libreFmUsername, listenBrainzUsername, provider, refreshSeconds, spotifyClientId, spotifyRefreshToken, username]);

  return state;
}
