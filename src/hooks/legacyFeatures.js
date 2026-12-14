// Moving from the 1.3 client: its HUD, instant replay, Discord Rich Presence and Auto Join are
// plugins in 2.0, disabled by default. An account that comes from 1.3 gets the plugins of the
// features it used enabled once, with its 1.3 settings, so nothing it had disappears after the
// update. New accounts and fresh installs start with every plugin off.

const DEFAULT_DISCORD_IMAGE = "https://cdn.discordapp.com/avatars/332892690934923265/efa0f5eb63d09930f81ea19ba03f93e3.webp?size=1024";

// 1.3 kept these in the account's settings; 2.0 never writes them.
const isLegacyAccount = (player) => ["hud", "discordRpc", "utilities"].some((key) => player[key] && typeof player[key] === "object");

function enable(plugins, name, vars = {}) {
  if (plugins[name]) return; // already set up in 2.0: the player's choice wins
  plugins[name] = { enabled: true, vars };
}

// Returns the player with the plugins enabled (a new object), or the same player if there is
// nothing to do. Marks the account so it runs once.
export function migrateLegacyFeatures(player) {
  if (!player || player.legacyFeaturesMigrated || !isLegacyAccount(player)) return player;
  const plugins = { ...(player.addons?.plugins ?? {}) };

  // The HUD was on by default in 1.3.
  if (player.hud && player.hud.enabled !== false) enable(plugins, "hud");

  const replay = player.utilities?.instantReplay;
  if (replay?.enabled) {
    const seconds = Math.min(120, Math.max(5, Math.round((Number(replay.bufferSeconds) || 30) / 5) * 5));
    // 1.3 saved videos only.
    enable(plugins, "clips", { saveVideo: true, saveReplay: false, clipSeconds: seconds });
  }

  const discord = player.discordRpc;
  if (discord?.enabled) {
    const vars = {
      showRoomName: discord.showRoomName !== false,
      showPlayerCount: discord.showPlayerCount !== false,
      showElapsedTime: discord.showElapsedTime !== false,
    };
    const image = `${discord.largeImage ?? ""}`.trim();
    if (image && image !== DEFAULT_DISCORD_IMAGE) vars.largeImage = image;
    const applicationId = `${discord.applicationId ?? ""}`.replace(/\D/g, "");
    if (applicationId) vars.applicationId = applicationId;
    enable(plugins, "discordPresence", vars);
  }

  // Auto Join was a button of the room list, always there in 1.3.
  enable(plugins, "autoJoin");

  return {
    ...player,
    addons: { ...(player.addons ?? {}), plugins },
    legacyFeaturesMigrated: true,
  };
}
