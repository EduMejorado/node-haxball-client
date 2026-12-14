import { useEffect, useRef, useSyncExternalStore } from "react";
import { getPanelsSnapshot, getSettingsTabsSnapshot, mountPluginView, subscribeUI } from "./clientPlugins.js";

// A plugin's DOM view (app.addPanel / app.addSettingsTab): an empty element the plugin fills.
// `context` is read when it mounts; the view is mounted again only when the plugin replaces it.
export function PluginView({ view, className, context }) {
  const ref = useRef(null);
  const contextRef = useRef(context);
  contextRef.current = context;
  useEffect(() => mountPluginView(view, ref.current, contextRef.current), [view]);
  return <div ref={ref} className={className} data-plugin={view.plugin} data-view={view.id} />;
}

// Panels that enabled plugins added for `place` ("game", "roomList" or "app").
export function PluginPanels({ place }) {
  const panels = useSyncExternalStore(subscribeUI, getPanelsSnapshot, getPanelsSnapshot)
    .filter((panel) => panel.place === place);
  if (!panels.length) return null;
  return (
    <div className={`plugin-panels plugin-panels--${place}`}>
      {panels.map((panel) => <PluginView key={panel.id} view={panel} className="plugin-panel" />)}
    </div>
  );
}

export function usePluginSettingsTabs() {
  return useSyncExternalStore(subscribeUI, getSettingsTabsSnapshot, getSettingsTabsSnapshot);
}
