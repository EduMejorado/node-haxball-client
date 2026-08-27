export const HUD_WIDGET_DEFINITIONS = {
  keystrokes: { label: "Keystrokes", defaultPosition: { x: 3, y: 66 } },
  latency: { label: "Latency", defaultPosition: { x: 3, y: 4 } },
  extrapolation: { label: "Extrapolation", defaultPosition: { x: 3, y: 12 } },
  handicap: { label: "Handicap", defaultPosition: { x: 3, y: 20 } },
  clock: { label: "Clock", defaultPosition: { x: 88, y: 4 } },
  weather: { label: "Weather", defaultPosition: { x: 84, y: 12 } },
  fps: { label: "FPS", defaultPosition: { x: 88, y: 20 } },
  inputLag: { label: "Input lag", defaultPosition: { x: 88, y: 28 } },
  match: { label: "Match", defaultPosition: { x: 44, y: 4 } },
  room: { label: "Room", defaultPosition: { x: 44, y: 12 } },
};

const createWidget = (id, visible) => ({
  visible,
  ...HUD_WIDGET_DEFINITIONS[id].defaultPosition,
  scale: 1,
  textColor: "#ffffff",
  backgroundColor: "#111619",
  opacity: 0.82,
});

export const DEFAULT_HUD = {
  enabled: true,
  showDefaultScoreboard: true,
  widgets: {
    keystrokes: createWidget("keystrokes", true),
    latency: createWidget("latency", true),
    extrapolation: createWidget("extrapolation", true),
    handicap: createWidget("handicap", false),
    clock: createWidget("clock", true),
    weather: createWidget("weather", false),
    fps: createWidget("fps", false),
    inputLag: createWidget("inputLag", false),
    match: createWidget("match", false),
    room: createWidget("room", false),
  },
};

export function cloneDefaultHud() {
  return JSON.parse(JSON.stringify(DEFAULT_HUD));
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
