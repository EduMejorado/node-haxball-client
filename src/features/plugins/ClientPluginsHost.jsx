import * as React from "react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import * as ReactDOMBase from "react-dom";
import * as ReactDOMClient from "react-dom/client";
import * as jsxRuntime from "react/jsx-runtime";
import { useLocation, useNavigate } from "react-router-dom";
import Popup from "../../components/Popup.jsx";
import InputDialog from "../../components/InputDialog.jsx";
import * as split from "../game/splitScreen.js";
import { PluginPanels } from "./PluginViews.jsx";
import { usePlayerData } from "../../hooks/usePlayerData.jsx";
import { getLanguage, subscribeLanguage } from "../../i18n/index.js";
import { getCachedAddons, loadAddons, subscribeAddons } from "./addonStore.js";
import { getSessionFile, isPersistable } from "./addons.js";
import {
  emit, getToastsSnapshot, playerDataChanged, setHost, setInstance, setRoute, setUiLibraries, subscribeUI, syncClientPlugins,
} from "./clientPlugins.js";

// ReactDOM has createPortal/flushSync (react-dom) and createRoot (react-dom/client).
setUiLibraries({ React, ReactDOM: { ...ReactDOMBase, ...ReactDOMClient }, jsxRuntime, split });

// This window's game tab: instance.html?instance=<id>; the tab window tells it when it is on screen.
function useInstanceState() {
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("instance");
    // Same-origin frame: whether its <iframe> is the shown one ("active"), until the tabs window says otherwise.
    let active = true;
    try {
      if (window.frameElement) active = window.frameElement.classList.contains("active");
    } catch {
      // not reachable: keep it active
    }
    setInstance({ id: id ?? "main", active });
    const onMessage = (event) => {
      if (event.source !== window.parent || event.data?.type !== "node-haxball:instance-active") return;
      setInstance({ active: !!event.data.active });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
}
import { loadAvatarBlob, migrateAvatarSetting } from "../avatar/avatarStore.js";

// Values of a plugin's variables: what the user saved in Settings → Plugins, or the defaults.
function variablesOf(entry, saved) {
  const VariableType = window.API?.VariableType;
  const values = {};
  for (const def of entry.variables ?? []) {
    if (VariableType && def.type === VariableType.File) {
      values[def.name] = getSessionFile(entry.name, def.name) ?? def.value;
      continue;
    }
    if (!isPersistable(def, VariableType)) continue;
    values[def.name] = saved?.vars && def.name in saved.vars ? saved.vars[def.name] : def.value;
  }
  return values;
}

// Messages of app.toast, at the top of the screen.
function PluginToasts() {
  const toasts = useSyncExternalStore(subscribeUI, getToastsSnapshot, getToastsSnapshot);
  if (!toasts.length) return null;
  return (
    <div className="plugin-toasts">
      {toasts.map((toast) => (
        <div key={toast.id} className="plugin-toast" data-plugin={toast.plugin}>
          {toast.text}
        </div>
      ))}
    </div>
  );
}

// Loads the addons folder when the app starts (desktop only), keeps the client part of every
// enabled plugin running and shows their toasts.
export default function ClientPluginsHost() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { player, setPlayerField } = usePlayerData();
  const savedRef = useRef(player.addons?.plugins);
  savedRef.current = player.addons?.plugins;
  const playerRef = useRef(player);
  playerRef.current = player;
  const avatarRef = useRef(player.renderer?.playerAvatarTexturePath);
  avatarRef.current = player.renderer?.playerAvatarTexturePath;
  const playerRendererRef = useRef(player.renderer);
  playerRendererRef.current = player.renderer;
  const [registry, setRegistry] = useState(getCachedAddons);
  const [prompt, setPrompt] = useState(null); // props of the InputDialog of app.prompt
  useInstanceState();

  // app.data / app.setData: kept in player.addons.plugins[name].data, next to its settings.
  const setPluginData = useCallback((name, data) => {
    const addons = playerRef.current.addons ?? { plugins: {}, libraries: {} };
    const plugins = addons.plugins ?? {};
    const next = { ...addons, plugins: { ...plugins, [name]: { ...plugins[name], data } } };
    playerRef.current = { ...playerRef.current, addons: next };
    setPlayerField("addons", next);
  }, [setPlayerField]);

  // app.plugins saves plugins' on/off and variables here (only the addons field).
  const setAddonsField = useCallback((field, value) => {
    if (field !== "addons") return;
    playerRef.current = { ...playerRef.current, addons: value };
    setPlayerField("addons", value);
  }, [setPlayerField]);

  const askText = useCallback((options) => new Promise((resolve) => {
    const finish = (value) => {
      setPrompt(null);
      resolve(value);
    };
    setPrompt({
      title: options.title,
      message: options.message,
      placeholder: options.placeholder,
      inputType: options.inputType === "password" ? "password" : "text",
      submitText: options.submitText,
      cancelText: options.cancelText,
      onSubmit: (value) => finish(value),
      onCancel: () => finish(null),
    });
  }), []);

  useEffect(() => {
    setHost({
      navigate, getLanguage, getPlayer: () => playerRef.current, setPluginData, prompt: askText, setPlayerField: setAddonsField,
      getMyAvatar: () => loadAvatarBlob(avatarRef.current),
    });
  }, [navigate, setPluginData, askText, setAddonsField]);

  // Plugins reading app.data or app.player hear about changes (an account switch, settings...).
  useEffect(() => {
    playerDataChanged();
  }, [player]);

  // Older versions saved the avatar picture itself in the settings (as a data: URL): move it out.
  const avatarSetting = player.renderer?.playerAvatarTexturePath;
  useEffect(() => {
    if (typeof avatarSetting !== "string" || !avatarSetting.startsWith("data:")) return;
    let cancelled = false;
    migrateAvatarSetting(avatarSetting)
      .then((ref) => {
        if (cancelled || !ref || avatarRef.current !== avatarSetting) return;
        setPlayerField("renderer", { ...playerRendererRef.current, playerAvatarTexturePath: ref });
      })
      .catch((e) => console.warn("Could not move the avatar out of the settings", e));
    return () => { cancelled = true; };
  }, [avatarSetting, setPlayerField]);

  useEffect(() => setRoute(pathname), [pathname]);

  useEffect(() => {
    const unsubscribe = subscribeAddons(setRegistry);
    loadAddons().then(setRegistry).catch((e) => console.error("Could not load addons", e));
    return unsubscribe;
  }, []);

  useEffect(() => subscribeLanguage(() => emit("languageChanged", { language: getLanguage() })), []);

  const saved = player.addons?.plugins;
  useEffect(() => {
    if (!registry) return;
    syncClientPlugins(
      registry.plugins,
      (entry) => !!saved?.[entry.name]?.enabled,
      (entry) => variablesOf(entry, savedRef.current?.[entry.name])
    );
  }, [registry, saved]);

  return (
    <>
      <PluginToasts />
      <PluginPanels place="app" />
      <Popup PopupComponent={prompt ? InputDialog : null} popupComponentProps={prompt ?? {}} closePopup={() => prompt?.onCancel()} />
    </>
  );
}
