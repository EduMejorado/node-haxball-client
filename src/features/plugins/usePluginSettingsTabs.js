import { useSyncExternalStore } from "react";
import { getSettingsTabsSnapshot, subscribeUI } from "./clientPlugins.js";

// Settings tabs that enabled plugins added (app.addSettingsTab).
export function usePluginSettingsTabs() {
  return useSyncExternalStore(subscribeUI, getSettingsTabsSnapshot, getSettingsTabsSnapshot);
}
