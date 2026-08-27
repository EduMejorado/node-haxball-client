export const HUD_WIDGET_DEFINITIONS = {
  keystrokes: { label: "Keystrokes", category: "Input", defaultPosition: { x: 3, y: 66 } },
  nick: { label: "Nick", category: "Player & room", defaultPosition: { x: 3, y: 4 } },
  avatar: { label: "Avatar", category: "Player & room", defaultPosition: { x: 3, y: 12 } },
  room: { label: "Room name", category: "Player & room", defaultPosition: { x: 42, y: 12 } },
  map: { label: "Map", category: "Player & room", defaultPosition: { x: 42, y: 20 } },
  teamColors: { label: "Team shirts", category: "Player & room", defaultPosition: { x: 42, y: 28 } },
  latency: { label: "Host vs player ping", category: "Network", defaultPosition: { x: 3, y: 20 } },
  network: { label: "Packet loss / choke / jitter", category: "Network", defaultPosition: { x: 3, y: 28 } },
  extrapolation: { label: "Extrapolation", category: "Network", defaultPosition: { x: 3, y: 36 } },
  handicap: { label: "Handicap", category: "Network", defaultPosition: { x: 3, y: 44 } },
  fps: { label: "Real FPS", category: "Performance", defaultPosition: { x: 87, y: 20 } },
  inputLag: { label: "Input lag", category: "Performance", defaultPosition: { x: 87, y: 28 } },
  render: { label: "Render time", category: "Performance", defaultPosition: { x: 87, y: 36 } },
  system: { label: "System", category: "Performance", defaultPosition: { x: 80, y: 48 } },
  match: { label: "Score", category: "Match stats", defaultPosition: { x: 44, y: 4 } },
  possession: { label: "Possession", category: "Match stats", defaultPosition: { x: 42, y: 36 } },
  shots: { label: "Shots on goal", category: "Match stats", defaultPosition: { x: 42, y: 44 } },
  streak: { label: "Win streak", category: "Match stats", defaultPosition: { x: 42, y: 52 } },
  goalFeed: { label: "Goal feed", category: "Match stats", defaultPosition: { x: 42, y: 60 } },
  ballSpeed: { label: "Ball speed", category: "Match stats", defaultPosition: { x: 42, y: 76 } },
  clock: { label: "Clock", category: "Information", defaultPosition: { x: 88, y: 4 } },
  weather: { label: "Weather", category: "Information", defaultPosition: { x: 84, y: 12 } },
};

export const HUD_CATEGORIES = [...new Set(Object.values(HUD_WIDGET_DEFINITIONS).map((item) => item.category))];

const createWidget = (id, visible) => ({
  visible,
  ...HUD_WIDGET_DEFINITIONS[id].defaultPosition,
  scale: 1,
  textColor: "#ffffff",
  backgroundColor: "#111619",
  contentOpacity: 1,
  backgroundOpacity: 0.82,
  zIndex: 10,
  groupId: null,
});

export const DEFAULT_HUD = {
  enabled: true,
  showDefaultScoreboard: true,
  snapping: true,
  systemMetrics: { cpu: true, gpu: true, memory: true, processMemory: false, vram: true, temperature: false, battery: true },
  widgets: Object.fromEntries(Object.keys(HUD_WIDGET_DEFINITIONS).map((id) => [
    id,
    createWidget(id, ["keystrokes", "nick", "latency", "clock"].includes(id)),
  ])),
};

export function cloneDefaultHud() {
  return JSON.parse(JSON.stringify(DEFAULT_HUD));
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
