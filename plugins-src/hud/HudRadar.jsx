import { useEffect, useRef } from "react";
import { useHudValue } from "./hudStore.js";

// FIFA-style radar: a small top-down map of the pitch with every player and the ball.
// The pitch (background, lines, walls, goals) is drawn once per stadium into an offscreen canvas;
// each tick only copies it and draws the dots, at a capped rate so the HUD stays cheap.

const MARGIN = 12; // world units around the field
const FALLBACK = { red: "#E56E56", blue: "#5689E5" };

function boundsOf(stadium) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const add = (x, y) => { if (Number.isFinite(x) && Number.isFinite(y)) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); } };
  if (stadium.bgType && stadium.bgWidth > 0 && stadium.bgHeight > 0) { add(-stadium.bgWidth, -stadium.bgHeight); add(stadium.bgWidth, stadium.bgHeight); }
  for (const segment of stadium.segments || []) if (segment.vis) { add(segment.v0?.pos?.x, segment.v0?.pos?.y); add(segment.v1?.pos?.x, segment.v1?.pos?.y); }
  for (const goal of stadium.goals || []) { add(goal.p0?.x, goal.p0?.y); add(goal.p1?.x, goal.p1?.y); }
  if (!Number.isFinite(minX)) { const w = stadium.width || 420, h = stadium.height || 200; return { minX: -w, maxX: w, minY: -h, maxY: h }; }
  return { minX: minX - MARGIN, maxX: maxX + MARGIN, minY: minY - MARGIN, maxY: maxY + MARGIN };
}

// Curved segments: an arc through both ends, bulging on the side of the arc centre's opposite.
function strokeSegment(context, segment, toX, toY, scale) {
  const a = segment.v0.pos, b = segment.v1.pos;
  const center = segment.arcCenter, radius = segment.arcRadius;
  context.beginPath();
  if (center && Number.isFinite(center.x) && Number.isFinite(radius) && radius > 0 && Number.isFinite(segment.curveF)) {
    const a0 = Math.atan2(a.y - center.y, a.x - center.x);
    const a1 = Math.atan2(b.y - center.y, b.x - center.x);
    const mid = { x: (a.x + b.x) / 2 - center.x, y: (a.y + b.y) / 2 - center.y };
    const midAngle = Math.atan2(mid.y, mid.x);
    const sweep = (from, to) => ((to - from) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    // Draw the arc that passes through the chord's side of the circle (the minor arc).
    const clockwise = sweep(a0, midAngle) < sweep(a0, a1);
    context.arc(toX(center.x), toY(center.y), radius * scale, a0, a1, !clockwise);
  } else {
    context.moveTo(toX(a.x), toY(a.y));
    context.lineTo(toX(b.x), toY(b.y));
  }
  context.stroke();
}

function drawPitch(stadium, width, height, dpr, palette) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
  const context = canvas.getContext("2d");
  context.scale(dpr, dpr);
  const bounds = boundsOf(stadium);
  const scale = Math.min(width / (bounds.maxX - bounds.minX), height / (bounds.maxY - bounds.minY));
  const offsetX = (width - (bounds.maxX - bounds.minX) * scale) / 2 - bounds.minX * scale;
  const offsetY = (height - (bounds.maxY - bounds.minY) * scale) / 2 - bounds.minY * scale;
  const toX = (x) => offsetX + x * scale; const toY = (y) => offsetY + y * scale;

  context.lineCap = "round";
  if (stadium.bgType && stadium.bgWidth > 0 && stadium.bgHeight > 0) {
    const w = stadium.bgWidth, h = stadium.bgHeight;
    context.fillStyle = "rgba(70, 120, 70, .35)";
    context.fillRect(toX(-w), toY(-h), w * 2 * scale, h * 2 * scale);
    context.strokeStyle = "rgba(255, 255, 255, .45)";
    context.lineWidth = 1;
    context.strokeRect(toX(-w), toY(-h), w * 2 * scale, h * 2 * scale);
    context.beginPath(); context.moveTo(toX(0), toY(-h)); context.lineTo(toX(0), toY(h)); context.stroke();
    if (stadium.bgKickOffRadius > 0) { context.beginPath(); context.arc(toX(0), toY(0), stadium.bgKickOffRadius * scale, 0, Math.PI * 2); context.stroke(); }
  }
  context.strokeStyle = "rgba(255, 255, 255, .7)";
  context.lineWidth = 1.2;
  for (const segment of stadium.segments || []) if (segment.vis && segment.v0?.pos && segment.v1?.pos) strokeSegment(context, segment, toX, toY, scale);
  context.lineWidth = 3;
  for (const goal of stadium.goals || []) {
    if (!goal.p0 || !goal.p1) continue;
    context.strokeStyle = goal.team?.id === 1 ? palette.red : palette.blue;
    context.beginPath(); context.moveTo(toX(goal.p0.x), toY(goal.p0.y)); context.lineTo(toX(goal.p1.x), toY(goal.p1.y)); context.stroke();
  }
  return { canvas, toX, toY, scale };
}

export default function RadarWidget({ store, roomRef, options = {} }) {
  const canvasRef = useRef(null);
  const teamColors = useHudValue(store, "teamColors");
  const width = options.size || 220;
  const fps = options.fps || 30;
  const showBall = options.showBall !== false;
  const highlightMe = options.highlightMe !== false;
  const red = teamColors?.red?.colors?.[0] || FALLBACK.red;
  const blue = teamColors?.blue?.colors?.[0] || FALLBACK.blue;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!context) return undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pitch = null; let pitchStadium = null; let height = Math.round(width * 0.55);

    const draw = () => {
      const room = roomRef?.current;
      const gameState = room?.gameState;
      const stadium = gameState?.stadium;
      if (!stadium) { context.clearRect(0, 0, canvas.width, canvas.height); return; }
      if (stadium !== pitchStadium) {
        const bounds = boundsOf(stadium);
        height = Math.max(40, Math.round(width * (bounds.maxY - bounds.minY) / (bounds.maxX - bounds.minX)));
        canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
        pitch = drawPitch(stadium, width, height, dpr, { red, blue });
        pitchStadium = stadium;
      }
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(pitch.canvas, 0, 0);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const { toX, toY, scale } = pitch;

      const teamById = new Map();
      for (const player of room.players || []) if (player.team?.id) teamById.set(player.id, player.team.id);
      const discs = gameState.physicsState?.discs || [];
      let me = null;
      for (const disc of discs) {
        if (disc.playerId == null || !disc.pos) continue;
        const team = teamById.get(disc.playerId);
        if (!team) continue;
        if (highlightMe && disc.playerId === room.currentPlayerId) { me = disc; continue; }
        context.fillStyle = team === 1 ? red : blue;
        context.beginPath(); context.arc(toX(disc.pos.x), toY(disc.pos.y), Math.max(3, disc.radius * scale), 0, Math.PI * 2); context.fill();
      }
      if (me) {
        const team = teamById.get(me.playerId);
        const radius = Math.max(4, me.radius * scale * 1.15);
        context.fillStyle = team === 1 ? red : blue;
        context.beginPath(); context.arc(toX(me.pos.x), toY(me.pos.y), radius, 0, Math.PI * 2); context.fill();
        context.strokeStyle = "#ffffff"; context.lineWidth = 1.6; context.stroke();
      }
      const ball = discs[0];
      if (showBall && ball?.pos && ball.playerId == null) {
        context.fillStyle = "#ffffff";
        context.strokeStyle = "rgba(0, 0, 0, .7)"; context.lineWidth = 1;
        context.beginPath(); context.arc(toX(ball.pos.x), toY(ball.pos.y), Math.max(2.4, ball.radius * scale), 0, Math.PI * 2); context.fill(); context.stroke();
      }
    };
    draw();
    const interval = setInterval(draw, Math.round(1000 / fps));
    return () => clearInterval(interval);
  }, [roomRef, width, fps, showBall, highlightMe, red, blue]);

  return <canvas ref={canvasRef} className="hud-radar" width={width} height={Math.round(width * 0.55)} aria-label="Radar" />;
}
