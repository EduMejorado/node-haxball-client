export default function UtilitiesContent({ player, setPlayerField }) {
  const utilities = player.utilities || {};
  const instantReplay = utilities.instantReplay || { enabled: false, bufferSeconds: 30 };
  const saveInstantReplay = (values) => setPlayerField("utilities", {
    ...utilities,
    instantReplay: { ...instantReplay, ...values },
  });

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
    </div>
  );
}
