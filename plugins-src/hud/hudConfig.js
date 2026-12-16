export const HUD_WIDGET_DEFINITIONS = {
  keystrokes: { label: "Keystrokes", description: "Shows movement and kick keys while they are pressed.", category: "Input", defaultPosition: { x: 3, y: 66 } },
  nick: { label: "Nick", description: "Displays your current player name.", category: "Player & room", defaultPosition: { x: 3, y: 4 } },
  avatar: { label: "Avatar", description: "Displays your assigned avatar, emoji, or player number.", category: "Player & room", defaultPosition: { x: 3, y: 12 } },
  room: { label: "Room name", description: "Displays the complete room name without truncation.", category: "Player & room", defaultPosition: { x: 42, y: 12 } },
  map: { label: "Map", description: "Shows the stadium or map currently loaded.", category: "Player & room", defaultPosition: { x: 42, y: 20 } },
  teamColors: { label: "Team shirts", description: "Previews every Red and Blue shirt stripe and its hexadecimal color.", category: "Player & room", defaultPosition: { x: 42, y: 28 } },
  latency: { label: "Ping", description: "Your ping to the host, with a chat notice when it lags. In its settings: colors by ping, status in words, signal bars, connection quality and details on hover.", category: "Network", defaultPosition: { x: 3, y: 20 } },
  network: { label: "Packet loss / choke / jitter", description: "Measures packet loss, queued data congestion, and latency variation.", category: "Network", defaultPosition: { x: 3, y: 28 } },
  extrapolation: { label: "Extrapolation", description: "Shows the configured client-side extrapolation in milliseconds.", category: "Network", defaultPosition: { x: 3, y: 36 } },
  handicap: { label: "Handicap", description: "Shows the artificial ping handicap applied to your connection.", category: "Network", defaultPosition: { x: 3, y: 44 } },
  fps: { label: "Real FPS", description: "Shows the actual canvas rendering frequency.", category: "Performance", defaultPosition: { x: 87, y: 20 } },
  inputLag: { label: "Input lag", description: "Measures time from the latest input until it is processed for rendering.", category: "Performance", defaultPosition: { x: 87, y: 28 } },
  render: { label: "Render time", description: "Shows average time spent updating and drawing a frame.", category: "Performance", defaultPosition: { x: 87, y: 36 } },
  system: { label: "System", description: "Monitors the enabled CPU, GPU, memory, temperature, and battery metrics.", category: "Performance", defaultPosition: { x: 80, y: 48 } },
  match: { label: "Score", description: "Shows the current score and elapsed match time.", category: "Match stats", defaultPosition: { x: 44, y: 4 } },
  possession: { label: "Possession", description: "Estimates team possession from effective proximity to the ball.", category: "Match stats", defaultPosition: { x: 42, y: 36 } },
  shots: { label: "Shots on goal", description: "Counts kicks whose projected trajectory crosses the target goal.", category: "Match stats", defaultPosition: { x: 42, y: 44 } },
  streak: { label: "Win streak", description: "Counts consecutive wins by the current winning team.", category: "Match stats", defaultPosition: { x: 42, y: 52 } },
  goalFeed: { label: "Goal feed", description: "Lists recent scorers and marks own goals as OG.", category: "Match stats", defaultPosition: { x: 42, y: 60 } },
  radar: { label: "Radar", description: "FIFA-style minimap of the pitch with every player and the ball.", category: "Match stats", defaultPosition: { x: 44, y: 70 } },
  ballSpeed: { label: "Ball speed", description: "Shows the ball speed recorded on the latest kick in px/s.", category: "Match stats", defaultPosition: { x: 42, y: 76 } },
  clock: { label: "Clock", description: "Shows your local system time.", category: "Information", defaultPosition: { x: 88, y: 4 } },
  weather: { label: "Weather", description: "Shows current temperature and conditions for your saved location.", category: "Information", defaultPosition: { x: 84, y: 12 } },
  shorts: { label: "Short videos", description: "TikTok, Instagram Reels or YouTube Shorts while you play, on the HUD or in split screen, with shortcuts for next, pause and hide.", category: "Information", defaultPosition: { x: 2, y: 30 } },
  music: { label: "Music HUD", description: "Shows the track playing on this PC or YouTube Music, or from ListenBrainz, Libre.fm, Spotify Premium or Last.fm.", category: "Information", defaultPosition: { x: 72, y: 20 } },
};

export const HUD_CATEGORIES = [...new Set(Object.values(HUD_WIDGET_DEFINITIONS).map((item) => item.category))];

const createWidget = (id, visible) => ({
  visible,
  ...HUD_WIDGET_DEFINITIONS[id].defaultPosition,
  scale: 1,
  textColor: "#ffffff",
  backgroundColor: "#111619",
  contentOpacity: 1,
  backgroundEnabled: true,
  backgroundOpacity: 0.82,
  zIndex: 10,
  groupId: null,
  options: id === "keystrokes"
    ? { layout: "classic", showKick: true, kickKey: "KeyX", keySize: 25, pressedColor: "#8ed2ab" }
    : id === "system"
      ? { layout: "rows", showTitle: true, showUnavailable: true }
      : id === "shorts"
        ? { provider: "tiktok", placement: "overlay", splitSide: "right", width: 300, keysToGame: true, cleanScreen: true }
      : id === "latency"
        ? { showColors: false, showStatus: false, showBars: false, showQuality: false, showDetails: false, lagNotice: true }
      : id === "radar"
        ? { size: 220, fps: 30, showBall: true, highlightMe: true }
      : id === "music"
        ? { provider: "local", listenBrainzUsername: "", libreFmUsername: "", lastFmUsername: "", lastFmApiKey: "", spotifyClientId: "", spotifyRefreshToken: "", refreshSeconds: 15, showArtwork: true, showAlbum: true, showLastPlayed: true, design: "classic", accentColor: "", coverBackground: "off", artworkShape: "auto", artworkSize: 0, showLabel: true, scrollText: false, animateInGame: false }
        : {},
});

// Layout new installs start with: player info and network top-left, score top-center, music
// top-right, keys + room + shirts grouped bottom-right, clock and weather beside them.
const DEFAULT_LAYOUT = {
  keystrokes: {"visible": true, "x": 75, "y": 86.5, "scale": 1.45, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-bottom-right"},
  latency: {"visible": true, "x": 1.28, "y": 5.96, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-top-left"},
  extrapolation: {"visible": true, "x": 6.02, "y": 2.56, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-top-left"},
  handicap: {"visible": false, "x": 9.01, "y": 11.01, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0},
  clock: {"visible": true, "x": 59.46, "y": 89.25, "scale": 1, "backgroundEnabled": false, "backgroundOpacity": 0},
  weather: {"visible": true, "x": 65.7, "y": 89.25, "scale": 1.04, "backgroundEnabled": false, "backgroundOpacity": 0},
  fps: {"visible": false, "x": 88, "y": 20, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  match: {"visible": true, "x": 48.5, "y": 1.3, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0},
  room: {"visible": true, "x": 82.4, "y": 86.5, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-bottom-right"},
  inputLag: {"visible": false, "x": 88, "y": 28, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  nick: {"visible": true, "x": 1.28, "y": 2.56, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-top-left"},
  avatar: {"visible": false, "x": 77.69, "y": 90.78, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  map: {"visible": false, "x": 42, "y": 20, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  teamColors: {"visible": true, "x": 83.4, "y": 89.8, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-bottom-right"},
  network: {"visible": true, "x": 1.28, "y": 9.34, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0, "groupId": "group-top-left"},
  render: {"visible": false, "x": 87, "y": 36, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  system: {"visible": false, "x": 80, "y": 48, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  possession: {"visible": false, "x": 42, "y": 36, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  shots: {"visible": false, "x": 42, "y": 44, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  streak: {"visible": false, "x": 42, "y": 52, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  goalFeed: {"visible": false, "x": 42, "y": 60, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  ballSpeed: {"visible": false, "x": 42, "y": 76, "scale": 1, "backgroundEnabled": true, "backgroundOpacity": 0.82},
  shorts: {"visible": false, "backgroundEnabled": false, "backgroundOpacity": 0},
  music: {"visible": true, "x": 88.82, "y": 4.92, "scale": 0.93, "backgroundEnabled": true, "backgroundOpacity": 0},
};

export const DEFAULT_HUD = {
  enabled: true,
  showDefaultScoreboard: false,
  snapping: true,
  systemMetrics: { cpu: true, gpu: true, memory: true, processMemory: false, vram: true, temperature: false, battery: true },
  widgets: Object.fromEntries(Object.keys(HUD_WIDGET_DEFINITIONS).map((id) => [
    id,
    { ...createWidget(id, false), ...DEFAULT_LAYOUT[id] },
  ])),
};

export function cloneDefaultHud() {
  return JSON.parse(JSON.stringify(DEFAULT_HUD));
}

export function exportHud(hud) {
  const copy = JSON.parse(JSON.stringify(hud || DEFAULT_HUD));
  const musicOptions = copy.widgets?.music?.options;
  if (musicOptions) {
    musicOptions.lastFmUsername = "";
    musicOptions.lastFmApiKey = "";
    musicOptions.spotifyRefreshToken = "";
  }
  return JSON.stringify({ format: "node-haxball-hud", version: 1, hud: copy }, null, 2);
}

export function importHud(jsonString) {
  const parsed = typeof jsonString === "string" ? JSON.parse(jsonString) : jsonString;
  const imported = parsed?.hud || parsed;
  if (!imported || typeof imported !== "object" || !imported.widgets || typeof imported.widgets !== "object") throw new Error("Invalid HUD file");

  const hud = cloneDefaultHud();
  if (typeof imported.enabled === "boolean") hud.enabled = imported.enabled;
  if (typeof imported.showDefaultScoreboard === "boolean") hud.showDefaultScoreboard = imported.showDefaultScoreboard;
  if (typeof imported.snapping === "boolean") hud.snapping = imported.snapping;
  if (imported.systemMetrics && typeof imported.systemMetrics === "object") hud.systemMetrics = { ...hud.systemMetrics, ...imported.systemMetrics };
  Object.keys(HUD_WIDGET_DEFINITIONS).forEach((id) => {
    const source = imported.widgets[id];
    if (!source || typeof source !== "object") return;
    const target = hud.widgets[id];
    hud.widgets[id] = {
      ...target,
      ...source,
      options: source.options && typeof source.options === "object" ? { ...target.options, ...source.options } : target.options,
    };
  });
  return hud;
}

export function updateHudWidgets(hud, widgetIds, patchOrFactory) {
  const widgets = { ...hud.widgets };
  widgetIds.forEach((id) => {
    const patch = typeof patchOrFactory === "function" ? patchOrFactory(widgets[id], id) : patchOrFactory;
    widgets[id] = { ...widgets[id], ...patch };
  });
  return { ...hud, widgets };
}

export function updateHudWidget(hud, widgetId, patch) {
  return {
    ...hud,
    widgets: {
      ...hud.widgets,
      [widgetId]: { ...hud.widgets[widgetId], ...patch },
    },
  };
}
