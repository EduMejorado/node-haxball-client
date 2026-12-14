import { useEffect, useRef, useState } from "react";
import { createHudStore } from "./hudStore.js";

const TELEMETRY_INTERVAL_MS = 500;
const SYSTEM_INTERVAL_MS = 2000;
const NETWORK_INTERVAL_MS = 2000;
const GPU_SAMPLE_SECONDS = 5;

const DEFAULT_TEAM_COLORS = {
  red: { colors: ["#E56E56"], text: "#FFFFFF", angle: 0 },
  blue: { colors: ["#5689E5"], text: "#FFFFFF", angle: 0 },
};

const INITIAL_VALUES = {
  fps: null, inputLag: null, renderTime: null, jitter: null,
  transportPing: null, packetLoss: null, choke: null,
  latency: null, hostPing: null,
  playerName: null, playerAvatar: null, playerPing: null,
  matchRed: 0, matchBlue: 0, matchTime: 0,
  possessionRed: 0, possessionBlue: 0,
  map: "--",
  teamColors: DEFAULT_TEAM_COLORS,
  cpu: null, gpu: null, memory: null, processMemory: null, vram: null, temperature: null, battery: null,
};

// Values are rounded to the precision the HUD displays, so the store can skip updates that
// would not change a single pixel on screen.
const round = (value, digits = 0) => {
  if (!Number.isFinite(value)) return null;
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};

function standardDeviation(values) {
  if (values.length < 2) return null;
  let sum = 0;
  for (const value of values) sum += value;
  const average = sum / values.length;
  let variance = 0;
  for (const value of values) variance += (value - average) ** 2;
  return Math.sqrt(variance / values.length);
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

const paletteKey = (palette) => `${palette.colors.join(",")}|${palette.text}|${palette.angle}`;

const callMetric = (renderer, name) => {
  try {
    const value = renderer?.[name]?.();
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
};

/**
 * Collects HUD telemetry into an external store instead of React state.
 * Returns a stable store; each widget subscribes to its own keys with useHudValue, so a
 * changing value only re-renders the widget that shows it.
 */
export default function useHudTelemetry(roomRef, latency, enabled, systemEnabled) {
  const [store] = useState(() => createHudStore(INITIAL_VALUES));
  const latencyRef = useRef(latency);
  const samplesRef = useRef([]);
  const possessionRef = useRef({ red: 0, blue: 0 });
  const gameTimeRef = useRef(0);
  const teamColorsKeyRef = useRef("");
  const cpuRef = useRef(null);

  useEffect(() => {
    latencyRef.current = latency;
    store.set("latency", Number.isFinite(latency) ? latency : null);
  }, [latency, store]);

  useEffect(() => {
    if (!enabled) return undefined;
    const tick = () => {
      const room = roomRef.current;
      const gameState = room?.gameState;
      const elapsed = gameState?.timeElapsed || 0;
      if (elapsed < gameTimeRef.current) possessionRef.current = { red: 0, blue: 0 };
      gameTimeRef.current = elapsed;

      const latencySample = latencyRef.current;
      if (Number.isFinite(latencySample)) {
        const samples = samplesRef.current;
        samples.push(latencySample);
        if (samples.length > 30) samples.shift();
      }

      const ball = gameState?.physicsState?.discs?.[0];
      if (ball) {
        let nearestTeam = 0;
        let nearestDistance = Infinity;
        for (const candidate of gameState.players || room.players || []) {
          const teamId = candidate.team?.id;
          if (!candidate.disc || !teamId) continue;
          const distance = Math.hypot(candidate.disc.pos.x - ball.pos.x, candidate.disc.pos.y - ball.pos.y);
          if (distance < nearestDistance) { nearestDistance = distance; nearestTeam = teamId; }
        }
        if (nearestTeam && nearestDistance <= (ball.radius || 10) + 22) {
          if (nearestTeam === 1) possessionRef.current.red++;
          if (nearestTeam === 2) possessionRef.current.blue++;
        }
      }
      const possession = possessionRef.current;
      const possessionTotal = possession.red + possession.blue;

      const current = room?.currentPlayer;
      const renderer = room?.renderer;
      const transportPing = store.get("transportPing");
      const currentLatency = latencyRef.current;

      const patch = {
        fps: round(callMetric(renderer, "fps")),
        inputLag: round(callMetric(renderer, "inputLag"), 1),
        renderTime: round(callMetric(renderer, "renderTime"), 2),
        jitter: round(standardDeviation(samplesRef.current), 1),
        playerName: current?.name ?? null,
        playerAvatar: current ? (current.avatar || current.avatarNumber || null) : null,
        playerPing: Number.isFinite(current?.ping) ? current.ping : null,
        hostPing: room?.isHost
          ? 0
          : Number.isFinite(transportPing)
            ? Math.round(transportPing)
            : Number.isFinite(current?.ping)
              ? current.ping
              : Number.isFinite(currentLatency) ? Math.round(currentLatency) : null,
        map: gameState?.stadium?.name || room?.stadium?.name || store.get("map"),
      };
      if (gameState) {
        patch.matchRed = gameState.redScore;
        patch.matchBlue = gameState.blueScore;
        patch.matchTime = Math.max(0, Math.floor(gameState.timeElapsed || 0));
      }
      if (possessionTotal) {
        patch.possessionRed = Math.round(possession.red * 100 / possessionTotal);
        patch.possessionBlue = Math.round(possession.blue * 100 / possessionTotal);
      }

      const colors = room?.state?.teamColors || room?.teamColors;
      const red = readTeamPalette(colors?.[1], "#E56E56");
      const blue = readTeamPalette(colors?.[2], "#5689E5");
      const key = `${paletteKey(red)}/${paletteKey(blue)}`;
      if (key !== teamColorsKeyRef.current) {
        teamColorsKeyRef.current = key;
        patch.teamColors = { red, blue };
      }

      store.patch(patch);
    };
    tick();
    const interval = setInterval(tick, TELEMETRY_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [enabled, roomRef, store]);

  useEffect(() => {
    if (!enabled || !systemEnabled) return undefined;
    let cancelled = false;
    let battery;
    const sumTimes = (cpus) => {
      let idle = 0; let total = 0;
      for (const cpu of cpus) {
        for (const key in cpu.times) total += cpu.times[key];
        idle += cpu.times.idle;
      }
      return { idle, total };
    };
    const readSystem = () => {
      try {
        const os = window.require?.("os");
        if (!os) return;
        const current = sumTimes(os.cpus());
        let cpu = null;
        if (cpuRef.current) {
          const total = current.total - cpuRef.current.total;
          const idle = current.idle - cpuRef.current.idle;
          if (total > 0) cpu = Math.max(0, Math.min(100, 100 * (1 - idle / total)));
        }
        cpuRef.current = current;
        const memory = 100 * (1 - os.freemem() / os.totalmem());
        const processMemory = window.process?.memoryUsage ? window.process.memoryUsage().rss / 1048576 : null;
        if (!cancelled) store.patch({ cpu: round(cpu), memory: round(memory), processMemory: round(processMemory) });
      } catch { /* system metrics are best effort */ }
    };
    const updateBattery = () => store.set("battery", battery ? round(battery.level * 100) : null);
    navigator.getBattery?.().then((value) => {
      if (cancelled) return;
      battery = value;
      updateBattery();
      battery.addEventListener("levelchange", updateBattery);
    }).catch(() => {});
    readSystem();
    const interval = setInterval(readSystem, SYSTEM_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
      battery?.removeEventListener("levelchange", updateBattery);
    };
  }, [enabled, systemEnabled, store]);

  useEffect(() => {
    if (!enabled || !systemEnabled || window.process?.platform !== "win32" || !window.require) return undefined;
    // One long-lived, idle-priority PowerShell instead of spawning a new process every 10 s:
    // the process start-up plus Get-Counter were causing periodic frame hitches.
    const script = [
      "try{(Get-Process -Id $PID).PriorityClass='Idle'}catch{}",
      "while($true){",
      "$g=(Get-Counter '\\GPU Engine(*)\\Utilization Percentage' -ErrorAction SilentlyContinue).CounterSamples|Measure-Object CookedValue -Sum;",
      "$v=(Get-Counter '\\GPU Adapter Memory(*)\\Dedicated Usage' -ErrorAction SilentlyContinue).CounterSamples|Measure-Object CookedValue -Sum;",
      "$t=Get-CimInstance -Namespace root/wmi -Class MSAcpi_ThermalZoneTemperature -ErrorAction SilentlyContinue|Select-Object -First 1;",
      "[Console]::Out.WriteLine(([pscustomobject]@{gpu=[math]::Min(100,[double]$g.Sum);vram=[double]$v.Sum/1MB;temperature=if($t){($t.CurrentTemperature/10)-273.15}else{$null}}|ConvertTo-Json -Compress));",
      `Start-Sleep -Seconds ${GPU_SAMPLE_SECONDS}`,
      "}",
    ].join("");
    let child;
    let buffer = "";
    try {
      child = window.require("child_process").spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], { windowsHide: true, stdio: ["ignore", "pipe", "ignore"] });
      child.stdout.setEncoding("utf8");
      child.stdout.on("data", (chunk) => {
        buffer += chunk;
        let newline;
        while ((newline = buffer.indexOf("\n")) >= 0) {
          const line = buffer.slice(0, newline).trim();
          buffer = buffer.slice(newline + 1);
          if (!line) continue;
          try {
            const result = JSON.parse(line);
            store.patch({ gpu: round(result.gpu), vram: round(result.vram), temperature: round(result.temperature) });
          } catch { /* optional Windows counters may be absent */ }
        }
      });
      child.on("error", () => {});
    } catch { /* node integration may be disabled */ }
    return () => { try { child?.kill(); } catch { /* already gone */ } };
  }, [enabled, systemEnabled, store]);

  useEffect(() => {
    if (!enabled || !window.getHaxNetworkStats) return undefined;
    let cancelled = false;
    const readNetwork = async () => {
      try {
        const network = await window.getHaxNetworkStats();
        if (!cancelled) store.patch({ transportPing: round(network.transportRtt), packetLoss: round(network.packetLoss, 1), choke: round(network.choke, 1) });
      } catch { /* WebRTC stats can be unavailable before connecting */ }
    };
    readNetwork();
    const interval = setInterval(readNetwork, NETWORK_INTERVAL_MS);
    return () => { cancelled = true; clearInterval(interval); };
  }, [enabled, store]);

  return store;
}
