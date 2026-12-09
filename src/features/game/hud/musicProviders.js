const LAST_FM_ENDPOINT = "https://ws.audioscrobbler.com/2.0/";
// Libre.fm speaks the Last.fm API and accepts any 32-character key.
const LIBRE_FM_ENDPOINT = "https://libre.fm/2.0/";
const LIBRE_FM_API_KEY = "0".repeat(32);
const LISTENBRAINZ_ENDPOINT = "https://api.listenbrainz.org/1/user/";

function text(value) {
  if (typeof value === "string") return value.trim();
  if (value && typeof value["#text"] === "string") return value["#text"].trim();
  return "";
}

function largestImage(images) {
  if (!Array.isArray(images)) return "";
  return [...images].reverse().map((image) => text(image)).find(Boolean) || "";
}

export function buildLastFmRecentTracksUrl(username, apiKey, endpoint = LAST_FM_ENDPOINT) {
  const params = new URLSearchParams({
    method: "user.getrecenttracks",
    user: String(username || "").trim(),
    api_key: String(apiKey || "").trim(),
    format: "json",
    limit: "1",
    extended: "1",
  });
  return `${endpoint}?${params}`;
}

export function buildLibreFmRecentTracksUrl(username) {
  return buildLastFmRecentTracksUrl(username, LIBRE_FM_API_KEY, LIBRE_FM_ENDPOINT);
}

// Short, widget-sized explanations for the Last.fm error codes users actually hit.
const LAST_FM_ERRORS = {
  6: "Last.fm user not found",
  10: "Invalid Last.fm API key",
  17: "Last.fm profile is private",
  26: "Last.fm API key suspended",
  29: "Last.fm rate limit, retrying",
  33: "Last.fm Pro required for this key",
};

// Libre.fm reports an unknown user as "Invalid resource" (code 7).
const LIBRE_FM_ERRORS = { 6: "Libre.fm user not found", 7: "Libre.fm user not found", 29: "Libre.fm rate limit, retrying" };

export class LastFmError extends Error {
  constructor(code, message, service = "lastfm") {
    const known = service === "librefm" ? LIBRE_FM_ERRORS[code] : LAST_FM_ERRORS[code];
    super(known || message || `${service === "librefm" ? "Libre.fm" : "Last.fm"} rejected the request`);
    this.name = "LastFmError";
    this.code = code;
    this.detail = message;
  }
}

export function normalizeLastFmResponse(result, service = "lastfm") {
  if (result?.error) {
    // Last.fm: { error: 6, message }; Libre.fm: { error: { code: "7", "#text": message } }.
    const error = result.error;
    throw typeof error === "object"
      ? new LastFmError(Number(error.code), error["#text"], service)
      : new LastFmError(Number(error), result.message, service);
  }
  const rawTracks = result?.recenttracks?.track;
  const track = Array.isArray(rawTracks) ? rawTracks[0] : rawTracks;
  if (!track) return null;

  const artist = text(track.artist?.name || track.artist);
  const title = text(track.name);
  if (!artist && !title) return null;

  return {
    artist: artist || "Unknown artist",
    title: title || "Unknown track",
    album: text(track.album),
    artwork: largestImage(track.image),
    url: text(track.url),
    nowPlaying: String(track["@attr"]?.nowplaying || "").toLowerCase() === "true",
    playedAt: Number(track.date?.uts) ? Number(track.date.uts) * 1000 : null,
  };
}

export class ListenBrainzError extends Error {
  constructor(message, detail) {
    super(message);
    this.name = "ListenBrainzError";
    this.detail = detail;
  }
}

async function listenBrainzGet(path, signal) {
  const response = await fetch(`${LISTENBRAINZ_ENDPOINT}${path}`, { signal });
  const body = await response.json().catch(() => null);
  if (response.ok && body) return body.payload;
  if (response.status === 404) throw new ListenBrainzError("ListenBrainz user not found", body?.error);
  if (response.status === 429) throw new ListenBrainzError("ListenBrainz rate limit, retrying", body?.error);
  throw new ListenBrainzError("ListenBrainz unavailable", body?.error || `HTTP ${response.status}`);
}

export function normalizeListenBrainzListen(listen, nowPlaying) {
  const metadata = listen?.track_metadata;
  if (!metadata || (!metadata.artist_name && !metadata.track_name)) return null;
  const info = metadata.additional_info || {};
  // Only mapped listens say a cover exists; playing-now entries (e.g. from Web Scrobbler) are never
  // mapped, so those get their artwork from lookupArtwork() instead.
  const releaseMbid = metadata.mbid_mapping?.caa_release_mbid;
  return {
    artist: metadata.artist_name || "Unknown artist",
    title: metadata.track_name || "Unknown track",
    album: metadata.release_name || "",
    artwork: releaseMbid ? `https://coverartarchive.org/release/${releaseMbid}/front-250` : "",
    url: info.origin_url || "",
    nowPlaying,
    playedAt: listen.listened_at ? listen.listened_at * 1000 : null,
  };
}

/** Playing-now first, then (optionally) the latest listen. Public data: no token needed. */
export async function fetchListenBrainzTrack(username, { includeLastPlayed = true, signal } = {}) {
  const user = encodeURIComponent(String(username || "").trim());
  const playing = await listenBrainzGet(`${user}/playing-now`, signal);
  const current = normalizeListenBrainzListen(playing?.listens?.[0], true);
  if (current || !includeLastPlayed) return current;
  const recent = await listenBrainzGet(`${user}/listens?count=1`, signal);
  return normalizeListenBrainzListen(recent?.listens?.[0], false);
}

// Artwork for providers that do not send any (ListenBrainz playing-now, Libre.fm, some Last.fm
// tracks): the iTunes Search API is free, keyless and allows browser requests. Results, misses
// included, are cached for the session so each track is looked up once.
const artworkCache = new Map();
const normalizeName = (value) => String(value || "").toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

async function lookupArtwork(artist, title, signal) {
  const key = `${normalizeName(artist)}|${normalizeName(title)}`;
  if (artworkCache.has(key)) return artworkCache.get(key);
  const params = new URLSearchParams({ term: `${artist} ${title}`, entity: "song", limit: "5" });
  const response = await fetch(`https://itunes.apple.com/search?${params}`, { signal });
  if (!response.ok) return null; // temporary failure: try again on the next poll
  const results = (await response.json().catch(() => null))?.results || [];
  const wantedArtist = normalizeName(artist);
  const match = results.find((result) => normalizeName(result.artistName) === wantedArtist && normalizeName(result.trackName) === normalizeName(title))
    || results.find((result) => normalizeName(result.artistName) === wantedArtist)
    || null;
  const found = match?.artworkUrl100 ? { artwork: match.artworkUrl100.replace(/\/\d+x\d+bb\./, "/300x300bb."), album: match.collectionName || "" } : null;
  artworkCache.set(key, found);
  return found;
}

/** Fills in missing artwork (and album) for a normalized track; never throws. */
export async function withArtwork(track, signal) {
  if (!track || track.artwork || track.artist === "Unknown artist") return track;
  try {
    const found = await lookupArtwork(track.artist, track.title, signal);
    return found ? { ...track, artwork: found.artwork, album: track.album || found.album } : track;
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    return track;
  }
}
