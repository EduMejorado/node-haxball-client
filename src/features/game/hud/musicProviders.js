const LAST_FM_ENDPOINT = "https://ws.audioscrobbler.com/2.0/";

function text(value) {
  if (typeof value === "string") return value.trim();
  if (value && typeof value["#text"] === "string") return value["#text"].trim();
  return "";
}

function largestImage(images) {
  if (!Array.isArray(images)) return "";
  return [...images].reverse().map((image) => text(image)).find(Boolean) || "";
}

export function buildLastFmRecentTracksUrl(username, apiKey) {
  const params = new URLSearchParams({
    method: "user.getrecenttracks",
    user: String(username || "").trim(),
    api_key: String(apiKey || "").trim(),
    format: "json",
    limit: "1",
    extended: "1",
  });
  return `${LAST_FM_ENDPOINT}?${params}`;
}

export function normalizeLastFmResponse(result) {
  if (result?.error) throw new Error(result.message || "Last.fm rejected the request");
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
