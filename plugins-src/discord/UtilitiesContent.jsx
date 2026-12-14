import { DEFAULT_DISCORD_LARGE_IMAGE, getDefaultDiscordApplicationId } from "../../features/discord/useDiscordPresence.js";

export default function UtilitiesContent({ player, setPlayerField }) {
  const utilities = player.utilities || {};
  const discordRpc = player.discordRpc || {
    enabled: false,
    applicationId: "",
    largeImage: DEFAULT_DISCORD_LARGE_IMAGE,
    showRoomName: true,
    showPlayerCount: true,
    showElapsedTime: true,
  };
  const instantReplay = utilities.instantReplay || { enabled: false, bufferSeconds: 30 };
  const saveInstantReplay = (values) => setPlayerField("utilities", {
    ...utilities,
    instantReplay: { ...instantReplay, ...values },
  });
  const saveDiscordRpc = (values) => setPlayerField("discordRpc", { ...discordRpc, ...values });
  const defaultApplicationId = getDefaultDiscordApplicationId();
  const effectiveApplicationId = discordRpc.applicationId || defaultApplicationId;
  const applicationIdValid = /^\d{17,20}$/.test(effectiveApplicationId);

  return (
    <div className="section selected utilities-settings">
      <div className="utilities-settings__replay">
        <strong>Repetición instantánea</strong>
        <label>
          <input type="checkbox" checked={Boolean(instantReplay.enabled)} onChange={(event) => saveInstantReplay({ enabled: event.target.checked })} />
          Mantener una grabación temporal del juego en memoria
        </label>
        <label>
          Duración del buffer
          <input
            type="number"
            min="5"
            max="120"
            step="5"
            value={instantReplay.bufferSeconds}
            onChange={(event) => saveInstantReplay({ bufferSeconds: Math.min(120, Math.max(5, Number(event.target.value) || 5)) })}
          />
          segundos
        </label>
        <p>“Replay” guarda los últimos X segundos configurados. Los clips se descargan en formato WebM.</p>
      </div>
      <div className="utilities-settings__discord">
        <strong>Discord Rich Presence</strong>
        <label>
          <input type="checkbox" checked={Boolean(discordRpc.enabled)} onChange={(event) => saveDiscordRpc({ enabled: event.target.checked })} />
          Mostrar mi actividad de HaxBall en Discord
        </label>
        <label className="utilities-settings__discord-image">
          Imagen
          <input
            type="text"
            maxLength="512"
            placeholder={DEFAULT_DISCORD_LARGE_IMAGE}
            value={discordRpc.largeImage || ""}
            onChange={(event) => saveDiscordRpc({ largeImage: event.target.value })}
          />
        </label>
        <div className="utilities-settings__discord-options">
          <label><input type="checkbox" checked={discordRpc.showRoomName !== false} onChange={(event) => saveDiscordRpc({ showRoomName: event.target.checked })} />Nombre de la sala</label>
          <label><input type="checkbox" checked={discordRpc.showPlayerCount !== false} onChange={(event) => saveDiscordRpc({ showPlayerCount: event.target.checked })} />Cantidad de jugadores</label>
          <label><input type="checkbox" checked={discordRpc.showElapsedTime !== false} onChange={(event) => saveDiscordRpc({ showElapsedTime: event.target.checked })} />Tiempo transcurrido</label>
        </div>
        <details className="utilities-settings__discord-advanced">
          <summary>Configuración avanzada</summary>
          <label className="utilities-settings__discord-id">
            Application ID personalizado
            <input
              type="text"
              inputMode="numeric"
              maxLength="20"
              placeholder={defaultApplicationId || "123456789012345678"}
              value={discordRpc.applicationId || ""}
              onChange={(event) => saveDiscordRpc({ applicationId: event.target.value.replace(/\D/g, "") })}
            />
          </label>
          <p>{defaultApplicationId ? "Se está usando el Application ID general del proyecto mientras este campo quede vacío." : "El proyecto todavía no tiene configurado un Application ID general."}</p>
        </details>
        <p className={discordRpc.enabled && !applicationIdValid ? "utilities-settings__warning" : ""}>
          {discordRpc.enabled && !applicationIdValid
            ? "Falta configurar el Application ID general del proyecto o uno personalizado."
            : "La imagen puede ser una URL pública HTTPS o la clave de un asset subido a Discord. No se usa ningún token ni contraseña."}
        </p>
      </div>
    </div>
  );
}
