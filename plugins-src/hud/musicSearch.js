// Song search for the Music HUD.
//
// YouTube Music desktop (Pear, formerly th-ch/youtube-music) has an optional "API Server" plugin
// that can search and play without leaving the game: results are shown in the HUD and the chosen
// song is queued right after the current one, then skipped to. Spotify Free has no such API (its
// Web API needs Premium), so for Spotify the search opens in the Spotify app instead.

const PEAR_URL = "http://127.0.0.1:26538";
const PEAR_CLIENT_ID = "node-haxball-client";
const TOKEN_KEY = "musicSearch.pearToken";
const REQUEST_TIMEOUT_MS = 6000;
const MAX_RESULTS = 6;

export class MusicSearchError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

function openExternal(url) {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try { if (scope?.nw?.Shell?.openExternal) { scope.nw.Shell.openExternal(url); return true; } } catch { /* cross-origin */ }
  }
  return false;
}

async function request(path, { method = "GET", body, token, timeout = REQUEST_TIMEOUT_MS } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    return await fetch(`${PEAR_URL}${path}`, {
      method,
      signal: controller.signal,
      headers: { ...(body ? { "Content-Type": "application/json" } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new MusicSearchError("offline", "YouTube Music API is not running");
  } finally {
    clearTimeout(timer);
  }
}

/** True when the YouTube Music desktop app runs with its API Server plugin on. */
export async function isPearApiAvailable() {
  try {
    const response = await request("/api/v1/song", { token: localStorage.getItem(TOKEN_KEY) || undefined, timeout: 1500 });
    return response.status < 500;
  } catch {
    return false;
  }
}

// The first time, YouTube Music asks the user to allow this app (a dialog in YouTube Music).
async function pearToken(refresh = false) {
  if (!refresh) {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (saved) return saved;
  }
  const response = await request(`/auth/${PEAR_CLIENT_ID}`, { method: "POST", timeout: 60000 });
  if (response.status === 403) throw new MusicSearchError("denied", "Access denied in YouTube Music");
  if (!response.ok) throw new MusicSearchError("failed", "YouTube Music did not answer");
  const { accessToken } = await response.json();
  if (!accessToken) throw new MusicSearchError("failed", "YouTube Music did not answer");
  localStorage.setItem(TOKEN_KEY, accessToken);
  return accessToken;
}

async function pearRequest(path, options = {}) {
  let response = await request(path, { ...options, token: await pearToken() });
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem(TOKEN_KEY);
    response = await request(path, { ...options, token: await pearToken(true) });
  }
  if (!response.ok) throw new MusicSearchError("failed", `YouTube Music error ${response.status}`);
  return response;
}

const runsText = (runs) => (runs || []).map((run) => run.text).join("");

function bestThumbnail(renderer) {
  const thumbnails = renderer?.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails
    || renderer?.thumbnail?.thumbnails || [];
  return thumbnails.length ? thumbnails[Math.min(1, thumbnails.length - 1)].url : "";
}

function findVideoId(node, depth = 0) {
  if (!node || typeof node !== "object" || depth > 8) return "";
  if (typeof node.videoId === "string" && node.videoId) return node.videoId;
  for (const value of Object.values(node)) {
    const found = findVideoId(value, depth + 1);
    if (found) return found;
  }
  return "";
}

// Second column reads like "Song • Artist • Album • 3:45"; keep only songs and videos.
function fromListItem(item) {
  const columns = (item.flexColumns || []).map((column) => column.musicResponsiveListItemFlexColumnRenderer?.text?.runs || []);
  const title = runsText(columns[0]);
  const details = runsText(columns[1]).split(" • ").map((part) => part.trim()).filter(Boolean);
  const videoId = item.playlistItemData?.videoId || findVideoId(item.overlay) || findVideoId(columns[0]);
  if (!title || !videoId) return null;
  const kind = details.length > 1 && /^(song|video|canción|vídeo|video musical|episode|episodio)$/i.test(details[0]) ? details.shift() : "";
  return { videoId, title, artist: details[0] || "", detail: details.slice(1).join(" • "), kind, artwork: bestThumbnail(item) };
}

function fromCard(card) {
  const videoId = card.title?.runs?.[0]?.navigationEndpoint?.watchEndpoint?.videoId || findVideoId(card.thumbnailOverlay);
  const title = runsText(card.title?.runs);
  if (!title || !videoId) return null;
  const details = runsText(card.subtitle?.runs).split(" • ").map((part) => part.trim()).filter(Boolean);
  const kind = details.length > 1 ? details.shift() : "";
  return { videoId, title, artist: details[0] || "", detail: details.slice(1).join(" • "), kind, artwork: bestThumbnail(card) };
}

/** Pulls playable songs out of YouTube Music's raw search response. */
export function parsePearSearch(response) {
  const results = [];
  const seen = new Set();
  const add = (result) => { if (result && !seen.has(result.videoId)) { seen.add(result.videoId); results.push(result); } };
  const walk = (node, depth = 0) => {
    if (!node || typeof node !== "object" || depth > 14 || results.length >= MAX_RESULTS * 2) return;
    if (node.musicCardShelfRenderer) add(fromCard(node.musicCardShelfRenderer));
    if (node.musicResponsiveListItemRenderer) { add(fromListItem(node.musicResponsiveListItemRenderer)); return; }
    for (const value of Array.isArray(node) ? node : Object.values(node)) walk(value, depth + 1);
  };
  walk(response);
  return results.slice(0, MAX_RESULTS);
}

export async function searchYouTubeMusic(query) {
  const response = await pearRequest("/api/v1/search", { method: "POST", body: { query } });
  return parsePearSearch(await response.json());
}

/** Plays a search result now: queued after the current song, then skipped to. */
export async function playYouTubeMusic(videoId) {
  await pearRequest("/api/v1/queue", { method: "POST", body: { videoId, insertPosition: "INSERT_AFTER_CURRENT_VIDEO" } });
  // The app inserts the song in the background; skipping before it lands plays the old next song.
  for (let attempt = 0; attempt < 12; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    try {
      const response = await pearRequest("/api/v1/queue/next");
      if (response.status === 200 && (await response.json())?.videoId === videoId) break;
    } catch { /* keep waiting */ }
  }
  await pearRequest("/api/v1/next", { method: "POST" });
}

/** Opens the search in the Spotify app (it comes to the front). */
export function openSpotifySearch(query) {
  return openExternal(`spotify:search:${encodeURIComponent(query)}`);
}

const YOUTUBE_APP = /youtube|ytmusic|pear/i;
const SPOTIFY_APP = /spotify/i;

/**
 * Where a search goes: "youtube" (results in the HUD) when the YouTube Music API answers and the
 * HUD shows YouTube Music or no Spotify; otherwise "spotify" (opens the Spotify app).
 */
export async function pickSearchService(app) {
  if (SPOTIFY_APP.test(app || "")) return "spotify";
  if (await isPearApiAvailable()) return "youtube";
  return YOUTUBE_APP.test(app || "") ? "youtube-setup" : "spotify";
}
