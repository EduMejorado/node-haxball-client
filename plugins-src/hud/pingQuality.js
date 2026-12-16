// How good a ping (or connection) is, as a color every player can read at a glance.
// Levels: 0 green, 1 yellow, 2 orange, 3 red.

export const PING_LEVEL_COLORS = ["#4ade80", "#facc15", "#fb923c", "#f87171"];

// Upper bound of each level, in ms: up to 50 green, 100 yellow, 150 orange, above red.
export const PING_LIMITS = [50, 100, 150];
// Same idea for jitter (ms of variation) and packet loss (%).
const JITTER_LIMITS = [5, 10, 20];
const LOSS_LIMITS = [0, 1, 3];

// Red from here on: the lag notice fires when the ping stays above it.
export const LAG_PING = PING_LIMITS[2];

const levelFor = (value, limits) => {
  if (!Number.isFinite(value)) return null;
  const index = limits.findIndex((limit) => value <= limit);
  return index === -1 ? limits.length : index;
};

export const pingLevel = (ping) => levelFor(ping, PING_LIMITS);

// The worst of ping, jitter and packet loss; missing values are left out.
export const connectionLevel = ({ ping, jitter, packetLoss }) => {
  const levels = [levelFor(ping, PING_LIMITS), levelFor(jitter, JITTER_LIMITS), levelFor(packetLoss, LOSS_LIMITS)].filter((level) => level != null);
  return levels.length ? Math.max(...levels) : null;
};

const TEXT = {
  english: {
    levels: ["Excellent", "Good", "Fair", "Bad"],
    status: "STATUS", connection: "CONNECTION", host: "HOST", hostNote: "You are the host: you have no ping.",
    ping: "Ping to host", players: "Ping in the player list", transport: "Transport (WebRTC)",
    jitter: "Jitter (variation)", loss: "Packet loss", na: "N/A",
    lag: (ping) => `⚠ Lag: your ping is at ${ping} ms.`,
  },
  spanish: {
    levels: ["Excelente", "Bueno", "Regular", "Malo"],
    status: "ESTADO", connection: "CONEXIÓN", host: "HOST", hostNote: "Sos el host: no tenés ping.",
    ping: "Ping al host", players: "Ping en la lista de jugadores", transport: "Transporte (WebRTC)",
    jitter: "Jitter (variación)", loss: "Pérdida de paquetes", na: "N/D",
    lag: (ping) => `⚠ Lag: tu ping está en ${ping} ms.`,
  },
  portuguese: {
    levels: ["Excelente", "Bom", "Regular", "Ruim"],
    status: "ESTADO", connection: "CONEXÃO", host: "HOST", hostNote: "Você é o host: não tem ping.",
    ping: "Ping para o host", players: "Ping na lista de jogadores", transport: "Transporte (WebRTC)",
    jitter: "Jitter (variação)", loss: "Perda de pacotes", na: "N/D",
    lag: (ping) => `⚠ Lag: seu ping está em ${ping} ms.`,
  },
  turkish: {
    levels: ["Mükemmel", "İyi", "Orta", "Kötü"],
    status: "DURUM", connection: "BAĞLANTI", host: "HOST", hostNote: "Host sensin: pingin yok.",
    ping: "Host'a ping", players: "Oyuncu listesindeki ping", transport: "Taşıma (WebRTC)",
    jitter: "Jitter (dalgalanma)", loss: "Paket kaybı", na: "Yok",
    lag: (ping) => `⚠ Lag: pingin ${ping} ms.`,
  },
};

export const pingText = (language) => TEXT[language] || TEXT.english;
