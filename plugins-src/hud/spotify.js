// Spotify provider for the Music HUD.
//
// Uses the Authorization Code flow with PKCE, so no client secret is stored. The user registers
// their own Spotify app (developer.spotify.com) with SPOTIFY_REDIRECT_URI as redirect URI and
// pastes its Client ID. Sign-in happens in the default browser; a short-lived local HTTP server
// on 127.0.0.1 receives the redirect. Only the refresh token is persisted.

export const SPOTIFY_REDIRECT_PORT = 43821;
export const SPOTIFY_REDIRECT_URI = `http://127.0.0.1:${SPOTIFY_REDIRECT_PORT}/callback`;
const SCOPES = "user-read-currently-playing user-read-recently-played";
const AUTH_TIMEOUT_MS = 3 * 60 * 1000;

export class SpotifyError extends Error {
  constructor(message, { status, needsReconnect = false, detail } = {}) {
    super(message);
    this.name = "SpotifyError";
    this.status = status;
    this.needsReconnect = needsReconnect;
    this.detail = detail;
  }
}

// NW.js exposes Node in the top window; game instances run inside an iframe.
function nodeRequire() {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try { if (typeof scope?.require === "function") return scope.require; } catch { /* cross-origin */ }
  }
  return null;
}

function openExternal(url) {
  for (const scope of typeof window === "undefined" ? [] : [window, window.parent, window.top]) {
    try { if (scope?.nw?.Shell?.openExternal) { scope.nw.Shell.openExternal(url); return; } } catch { /* cross-origin */ }
  }
  window.open(url, "_blank", "noopener");
}

const base64Url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function createPkcePair() {
  const verifier = base64Url(crypto.getRandomValues(new Uint8Array(64)));
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  return { verifier, challenge: base64Url(digest) };
}

export function buildSpotifyAuthorizeUrl(clientId, challenge, state) {
  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: SPOTIFY_REDIRECT_URI,
    code_challenge_method: "S256",
    code_challenge: challenge,
    scope: SCOPES,
    state,
  });
  return `https://accounts.spotify.com/authorize?${params}`;
}

const CALLBACK_PAGE = (title, text) => `<!doctype html><meta charset="utf-8"><title>${title}</title>
<body style="font-family:sans-serif;background:#121212;color:#fff;display:grid;place-items:center;height:100vh;margin:0">
<div style="text-align:center"><h2 style="color:#1ed760">${title}</h2><p>${text}</p></div></body>`;

// Starts the local callback server and resolves with the authorization code.
function waitForAuthorizationCode(expectedState) {
  const require = nodeRequire();
  if (!require) return Promise.reject(new SpotifyError("Spotify sign-in needs the desktop app"));
  const http = require("http");
  return new Promise((resolve, reject) => {
    let settled = false;
    const server = http.createServer((request, response) => {
      const url = new URL(request.url, SPOTIFY_REDIRECT_URI);
      if (url.pathname !== "/callback") { response.writeHead(404); response.end(); return; }
      const error = url.searchParams.get("error");
      const code = url.searchParams.get("code");
      const ok = !error && code && url.searchParams.get("state") === expectedState;
      response.writeHead(ok ? 200 : 400, { "Content-Type": "text/html; charset=utf-8", Connection: "close" });
      response.end(ok
        ? CALLBACK_PAGE("Spotify connected", "You can close this tab and go back to the game.")
        : CALLBACK_PAGE("Spotify sign-in failed", error === "access_denied" ? "Access was denied." : "Please try again from the HUD editor."));
      finish(ok ? null : new SpotifyError(error === "access_denied" ? "Spotify access denied" : "Spotify sign-in failed", { detail: error }), code);
    });
    const timer = setTimeout(() => finish(new SpotifyError("Spotify sign-in timed out")), AUTH_TIMEOUT_MS);
    function finish(error, code) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      server.close();
      server.closeAllConnections?.(); // drop keep-alive sockets so a retry reaches the new server
      if (error) reject(error); else resolve(code);
    }
    server.on("error", (error) => finish(new SpotifyError(error.code === "EADDRINUSE" ? `Port ${SPOTIFY_REDIRECT_PORT} is busy` : "Could not start Spotify sign-in", { detail: error.message })));
    server.listen(SPOTIFY_REDIRECT_PORT, "127.0.0.1");
  });
}

async function tokenRequest(params) {
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.access_token) {
    const invalidGrant = body?.error === "invalid_grant";
    throw new SpotifyError(invalidGrant ? "Spotify session expired, reconnect" : "Spotify sign-in failed", { status: response.status, needsReconnect: invalidGrant, detail: body?.error_description || body?.error });
  }
  return {
    accessToken: body.access_token,
    refreshToken: body.refresh_token || params.refresh_token,
    expiresAt: Date.now() + (Number(body.expires_in) || 3600) * 1000,
  };
}

/** Opens the Spotify consent page and returns { accessToken, refreshToken, expiresAt }. */
export async function connectSpotify(clientId) {
  const id = String(clientId || "").trim();
  if (!/^[0-9a-f]{32}$/i.test(id)) throw new SpotifyError("Enter a valid Spotify Client ID");
  const { verifier, challenge } = await createPkcePair();
  const state = base64Url(crypto.getRandomValues(new Uint8Array(16)));
  const codePromise = waitForAuthorizationCode(state);
  openExternal(buildSpotifyAuthorizeUrl(id, challenge, state));
  const code = await codePromise;
  return tokenRequest({ grant_type: "authorization_code", code, redirect_uri: SPOTIFY_REDIRECT_URI, client_id: id, code_verifier: verifier });
}

export function refreshSpotifyToken(clientId, refreshToken) {
  return tokenRequest({ grant_type: "refresh_token", refresh_token: refreshToken, client_id: String(clientId || "").trim() });
}

function normalizeSpotifyItem(item, { nowPlaying, playedAt = null }) {
  if (!item) return null;
  const isEpisode = item.type === "episode";
  const images = isEpisode ? (item.images || item.show?.images) : item.album?.images;
  return {
    artist: isEpisode ? (item.show?.name || "Podcast") : (item.artists || []).map((artist) => artist.name).filter(Boolean).join(", ") || "Unknown artist",
    title: item.name || "Unknown track",
    album: isEpisode ? "" : (item.album?.name || ""),
    artwork: images?.[0]?.url || "",
    url: item.external_urls?.spotify || "",
    nowPlaying,
    playedAt,
  };
}

/** Normalizes /me/player/currently-playing (null body = nothing playing). */
export function normalizeSpotifyCurrentlyPlaying(body) {
  if (!body?.item) return null;
  return normalizeSpotifyItem(body.item, { nowPlaying: Boolean(body.is_playing) });
}

/** Normalizes /me/player/recently-played?limit=1. */
export function normalizeSpotifyRecentlyPlayed(body) {
  const entry = body?.items?.[0];
  if (!entry) return null;
  return normalizeSpotifyItem(entry.track, { nowPlaying: false, playedAt: Date.parse(entry.played_at) || null });
}

// Spotify explains 403s in error.message; turn the common ones into something actionable.
function spotifyForbiddenMessage(detail = "") {
  const text = String(detail).toLowerCase();
  if (text.includes("premium")) return "Spotify Web API needs Premium";
  if (text.includes("registered")) return "Add your account in the app's User Management";
  return detail ? `Spotify denied access: ${detail}` : "Spotify denied access to this account";
}

async function spotifyGet(path, accessToken, signal) {
  const response = await fetch(`https://api.spotify.com/v1${path}`, { headers: { Authorization: `Bearer ${accessToken}` }, signal });
  if (response.status === 204) return null;
  const body = await response.json().catch(() => null);
  if (response.ok) return body;
  const detail = body?.error?.message;
  if (response.status === 401) throw new SpotifyError("Spotify session expired, reconnect", { status: 401, needsReconnect: true, detail });
  if (response.status === 403) throw new SpotifyError(spotifyForbiddenMessage(detail), { status: 403, detail });
  if (response.status === 429) throw new SpotifyError("Spotify rate limit, retrying", { status: 429, detail });
  throw new SpotifyError("Spotify unavailable", { status: response.status, detail });
}

/** Returns the playing track, or the last played one when nothing is playing (and allowed). */
export async function fetchSpotifyTrack(accessToken, { includeLastPlayed = true, signal } = {}) {
  const current = normalizeSpotifyCurrentlyPlaying(await spotifyGet("/me/player/currently-playing?additional_types=episode", accessToken, signal));
  if (current?.nowPlaying || !includeLastPlayed) return current;
  return current || normalizeSpotifyRecentlyPlayed(await spotifyGet("/me/player/recently-played?limit=1", accessToken, signal));
}
