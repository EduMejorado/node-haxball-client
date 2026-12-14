import { useSyncExternalStore } from "react";
import { getButtonsSnapshot, subscribeUI } from "./clientPlugins.js";
import Icon from "../../components/Icon.jsx";

// Buttons that enabled client plugins added with app.addButton({ place, ... }).
// only / except: plugin names, to give some plugins' buttons a place of their own in a bar.
export default function PluginButtons({ place, only, except }) {
  const buttons = useSyncExternalStore(subscribeUI, getButtonsSnapshot, getButtonsSnapshot)
    .filter((button) => button.place === place && (!only || only.includes(button.plugin)) && (!except || !except.includes(button.plugin)));
  return buttons.map((button) => (
    <button
      key={button.id}
      type="button"
      className="plugin-button"
      data-plugin={button.plugin}
      title={button.title || button.label || button.plugin}
      aria-label={button.iconOnly ? button.label : undefined}
      onClick={button.onClick}
    >
      {button.icon && <Icon name={button.icon} />}
      {button.iconOnly ? null : place === "roomList" ? <div>{button.label}</div> : button.label}
    </button>
  ));
}
