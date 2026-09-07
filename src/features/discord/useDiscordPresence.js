import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

export const DISCORD_PRESENCE_EVENT = "node-haxball:discord-presence";
export const DEFAULT_DISCORD_LARGE_IMAGE = "https://cdn.discordapp.com/avatars/332892690934923265/efa0f5eb63d09930f81ea19ba03f93e3.webp?size=1024";
const DOWNLOAD_BUTTON = {
  label: "Descargar",
  url: "https://github.com/wxyz-abcd/node-haxball-client",
};

export function getDefaultDiscordApplicationId() {
  return `${window.nw?.App?.manifest?.discordApplicationId || import.meta.env.VITE_DISCORD_APPLICATION_ID || ""}`.trim();
}

export function publishDiscordGamePresence(detail) {
  window.dispatchEvent(new CustomEvent(DISCORD_PRESENCE_EVENT, { detail }));
}

function createPartyId(value) {
  let hash = 2166136261;
  for (const character of `${value || "haxball-room"}`) {
    hash ^= character.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return `haxball-${(hash >>> 0).toString(16)}`;
}

function getRouteActivity(pathname, gamePresence, settings, startedAt) {
  const image = `${settings.largeImage || DEFAULT_DISCORD_LARGE_IMAGE}`.trim();
  const imageFields = image ? { largeImageKey: image } : {};
  if (gamePresence) {
    const playerCount = Number(gamePresence.playerCount) || 0;
    const reportedMax = Number(gamePresence.maxPlayerCount) || 0;
    const partyMax = Math.max(playerCount, reportedMax);
    const details = gamePresence.isSpectating
      ? "Spectating"
      : gamePresence.gameStarted ? "Playing a match" : "In a room";
    const roomLabel = settings.showRoomName && gamePresence.roomName
      ? gamePresence.roomName
      : "HaxBall room";
    const partyFields = settings.showPlayerCount && playerCount > 0 && partyMax > 0
      ? {
          partyId: createPartyId(pathname.startsWith("/JoinRoom/") ? pathname : gamePresence.roomName),
          partySize: playerCount,
          partyMax,
        }
      : {};
    return {
      name: "node haxball client",
      details,
      state: roomLabel,
      ...partyFields,
      ...(settings.showElapsedTime ? { startTimestamp: startedAt } : {}),
      ...imageFields,
      largeImageText: "node haxball client",
      buttons: [DOWNLOAD_BUTTON],
      instance: true,
    };
  }

  let details = "In the menu";
  if (pathname === "/RoomList") details = "Browsing public rooms";
  else if (pathname.startsWith("/JoinRoom/")) details = "Joining a room";
  else if (pathname === "/CreateRoom") details = "Creating a room";
  else if (pathname === "/CreateSandbox") details = "Playing in sandbox";

  return {
    name: "node haxball client",
    details,
    state: "node haxball client",
    ...(settings.showElapsedTime ? { startTimestamp: startedAt } : {}),
    ...imageFields,
    largeImageText: "node haxball client",
    buttons: [DOWNLOAD_BUTTON],
    instance: true,
  };
}

export default function useDiscordPresence(player) {
  const { pathname } = useLocation();
  const [gamePresence, setGamePresence] = useState(null);
  const startedAtRef = useRef(Date.now());
  const settings = useMemo(() => player.discordRpc || {}, [player.discordRpc]);
  const instanceId = useMemo(() => new URLSearchParams(window.location.search).get("instance") || "1", []);

  useEffect(() => {
    const handlePresence = (event) => setGamePresence(event.detail || null);
    window.addEventListener(DISCORD_PRESENCE_EVENT, handlePresence);
    return () => window.removeEventListener(DISCORD_PRESENCE_EVENT, handlePresence);
  }, []);

  useEffect(() => {
    startedAtRef.current = Date.now();
    if (!pathname.startsWith("/JoinRoom/") && pathname !== "/CreateRoom" && pathname !== "/CreateSandbox") {
      setGamePresence(null);
    }
  }, [pathname]);

  useEffect(() => {
    const manager = window.parent?.discordPresence;
    if (!manager) return;
    manager.update(instanceId, {
      enabled: Boolean(settings.enabled),
      clientId: settings.applicationId || getDefaultDiscordApplicationId(),
      activity: getRouteActivity(pathname, gamePresence, settings, startedAtRef.current),
    });
  }, [gamePresence, instanceId, pathname, settings]);

  useEffect(() => {
    const manager = window.parent?.discordPresence;
    return () => manager?.remove(instanceId);
  }, [instanceId]);
}
