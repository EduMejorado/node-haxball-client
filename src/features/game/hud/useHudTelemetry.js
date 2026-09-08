import { useEffect, useRef, useState } from "react";

const EMPTY_SYSTEM = { cpu: null, gpu: null, memory: null, processMemory: null, vram: null, temperature: null, battery: null };

function standardDeviation(values) {
  if (values.length < 2) return null;
  const average = values.reduce((sum, value) => sum + value, 0) / values.length;
  return Math.sqrt(values.reduce((sum, value) => sum + ((value - average) ** 2), 0) / values.length);
}

function colorToHex(value, fallback) {
  return Number.isFinite(value) ? `#${value.toString(16).padStart(6, "0").slice(-6).toUpperCase()}` : fallback;
}

function readTeamPalette(teamColors, fallback) {
  const rawColors = teamColors?.inner ?? teamColors?.colors ?? (Array.isArray(teamColors) ? teamColors : []);
  const colors = rawColors.filter(Number.isFinite).map((value) => colorToHex(value, fallback));
  return {
    colors: colors.length ? colors : [fallback],
    text: colorToHex(teamColors?.text, "#FFFFFF"),
    angle: Number.isFinite(teamColors?.angle) ? teamColors.angle : 0,
  };
}

export default function useHudTelemetry(roomRef, latency, enabled, systemEnabled) {
  const [data, setData] = useState({
    fps: null, inputLag: null, renderTime: null, jitter: null,
    transportPing: null, packetLoss: null, choke: null,
    match: { red: 0, blue: 0, time: 0 }, possession: { red: 0, blue: 0 },
    player: null, hostPing: null, map: "--",
    teamColors: {
      red: { colors: ["#E56E56"], text: "#FFFFFF", angle: 0 },
      blue: { colors: ["#5689E5"], text: "#FFFFFF", angle: 0 },
    },
    system: EMPTY_SYSTEM,
  });
  const samplesRef = useRef([]);
  const possessionRef = useRef({ red: 0, blue: 0 });
  const gameTimeRef = useRef(0);
  const cpuRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const interval = setInterval(() => {
      const room = roomRef.current;
      const gameState = room?.gameState;
      if ((gameState?.timeElapsed || 0) < gameTimeRef.current) possessionRef.current = { red: 0, blue: 0 };
      gameTimeRef.current = gameState?.timeElapsed || 0;
      const sample = Number(latency);
      if (Number.isFinite(sample)) {
        samplesRef.current = [...samplesRef.current.slice(-29), sample];
      }
      if (gameState?.physicsState?.discs?.[0]) {
        const ball = gameState.physicsState.discs[0];
        let nearest = null;
        (gameState.players || room.players || []).forEach((candidate) => {
          if (!candidate.disc || !candidate.team?.id) return;
          const dx = candidate.disc.pos.x - ball.pos.x;
          const dy = candidate.disc.pos.y - ball.pos.y;
          const distance = Math.hypot(dx, dy);
          if (!nearest || distance < nearest.distance) nearest = { teamId: candidate.team.id, distance };
        });
        if (nearest && nearest.distance <= (ball.radius || 10) + 22) {
          if (nearest.teamId === 1) possessionRef.current.red++;
          if (nearest.teamId === 2) possessionRef.current.blue++;
        }
      }
      const total = possessionRef.current.red + possessionRef.current.blue;
      const current = room?.currentPlayer;
      const colors = room?.state?.teamColors || room?.teamColors;
      setData((previous) => ({
        ...previous,
        fps: Number.isFinite(room?.renderer?.fps?.()) ? Math.round(room.renderer.fps()) : null,
        inputLag: Number.isFinite(room?.renderer?.inputLag?.()) ? room.renderer.inputLag() : null,
        renderTime: Number.isFinite(room?.renderer?.renderTime?.()) ? room.renderer.renderTime() : null,
        jitter: standardDeviation(samplesRef.current),
        match: gameState ? { red: gameState.redScore, blue: gameState.blueScore, time: gameState.timeElapsed } : previous.match,
        possession: total ? { red: possessionRef.current.red * 100 / total, blue: possessionRef.current.blue * 100 / total } : previous.possession,
        player: current ? { name: current.name, avatar: current.avatar, avatarNumber: current.avatarNumber, ping: current.ping } : null,
        hostPing: room?.isHost
          ? 0
          : Number.isFinite(previous.transportPing)
            ? Math.round(previous.transportPing)
            : Number.isFinite(current?.ping)
              ? current.ping
              : Number.isFinite(latency) ? Math.round(latency) : null,
        map: gameState?.stadium?.name || room?.stadium?.name || previous.map,
        teamColors: { red: readTeamPalette(colors?.[1], "#E56E56"), blue: readTeamPalette(colors?.[2], "#5689E5") },
      }));
    }, 500);
    return () => clearInterval(interval);
  }, [enabled, latency, roomRef]);

  useEffect(() => {
    if (!enabled || !systemEnabled) return undefined;
    let cancelled = false;
    let battery;
    const readSystem = async () => {
      try {
        const os = window.require?.("os");
        if (!os) return;
        const cpus = os.cpus();
        const current = cpus.reduce((totals, cpu) => {
          Object.entries(cpu.times).forEach(([key, value]) => { totals[key] = (totals[key] || 0) + value; });
          return totals;
        }, {});
        let cpu = null;
        if (cpuRef.current) {
          const total = Object.values(current).reduce((sum, value) => sum + value, 0) - cpuRef.current.total;
          const idle = current.idle - cpuRef.current.idle;
          if (total > 0) cpu = Math.max(0, Math.min(100, 100 * (1 - idle / total)));
        }
        cpuRef.current = { idle: current.idle, total: Object.values(current).reduce((sum, value) => sum + value, 0) };
        const memory = 100 * (1 - os.freemem() / os.totalmem());
        const processMemory = window.process?.memoryUsage ? window.process.memoryUsage().rss / 1048576 : null;
        if (!cancelled) setData((previous) => ({ ...previous, system: { ...previous.system, cpu, memory, processMemory } }));
      } catch { /* system metrics are best effort */ }
    };
    const updateBattery = () => setData((previous) => ({ ...previous, system: { ...previous.system, battery: battery ? battery.level * 100 : null } }));
    navigator.getBattery?.().then((value) => {
      battery = value;
      updateBattery();
      battery.addEventListener("levelchange", updateBattery);
    }).catch(() => {});
    readSystem();
    const interval = setInterval(readSystem, 2000);
    return () => {
      cancelled = true;
      clearInterval(interval);
      battery?.removeEventListener("levelchange", updateBattery);
    };
  }, [enabled, systemEnabled]);

  useEffect(() => {
    if (!enabled || !systemEnabled || window.process?.platform !== "win32" || !window.require) return undefined;
    let cancelled = false;
    const command = "$g=(Get-Counter '\\GPU Engine(*)\\Utilization Percentage' -ErrorAction SilentlyContinue).CounterSamples|Measure-Object CookedValue -Sum;$v=(Get-Counter '\\GPU Adapter Memory(*)\\Dedicated Usage' -ErrorAction SilentlyContinue).CounterSamples|Measure-Object CookedValue -Sum;$t=Get-CimInstance -Namespace root/wmi -Class MSAcpi_ThermalZoneTemperature -ErrorAction SilentlyContinue|Select-Object -First 1;[pscustomobject]@{gpu=[math]::Min(100,$g.Sum);vram=$v.Sum/1MB;temperature=if($t){($t.CurrentTemperature/10)-273.15}else{$null}}|ConvertTo-Json -Compress";
    const readGpu = () => {
      try {
        window.require("child_process").execFile("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", command], { timeout: 5000 }, (error, stdout) => {
          if (error || cancelled) return;
          try {
            const result = JSON.parse(stdout);
            setData((previous) => ({ ...previous, system: { ...previous.system, gpu: Number.isFinite(result.gpu) ? result.gpu : null, vram: Number.isFinite(result.vram) ? result.vram : null, temperature: Number.isFinite(result.temperature) ? result.temperature : null } }));
          } catch { /* optional Windows counters may be absent */ }
        });
      } catch { /* node integration may be disabled */ }
    };
    readGpu(); const interval = setInterval(readGpu, 10000);
    return () => { cancelled = true; clearInterval(interval); };
  }, [enabled, systemEnabled]);

  useEffect(() => {
    if (!enabled || !window.getHaxNetworkStats) return undefined;
    let cancelled = false;
    const readNetwork = async () => {
      try {
        const network = await window.getHaxNetworkStats();
        if (!cancelled) setData((previous) => ({ ...previous, ...network, transportPing: network.transportRtt }));
      } catch { /* WebRTC stats can be unavailable before connecting */ }
    };
    readNetwork();
    const interval = setInterval(readNetwork, 2000);
    return () => { cancelled = true; clearInterval(interval); };
  }, [enabled]);

  return data;
}
