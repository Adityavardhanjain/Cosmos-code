import { useEffect, useRef } from "react";

/**
 * The COSMOS painting: a night sky in swirling brush strokes, paper cut-out stars and a rising moon.
 * Everything is drawn in code from a fixed seed, so it is the same picture on every visit, and it
 * never moves. Each canvas is painted once and reused.
 */

type Ctx = CanvasRenderingContext2D;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth value noise in 0..1, three octaves. */
function noise(x: number, y: number) {
  const h = (i: number, j: number) => { const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return n - Math.floor(n); };
  const one = (px: number, py: number) => {
    const i = Math.floor(px), j = Math.floor(py), fx = px - i, fy = py - j;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
  };
  return one(x, y) * 0.55 + one(x * 2.1 + 9, y * 2.1) * 0.3 + one(x * 4.3, y * 4.3 + 5) * 0.15;
}

const SKY_W = 1800, SKY_H = 1000;
/** x, y, radius, direction of each swirl. */
const SWIRLS = [[1130, 330, 170, 1], [1420, 610, 130, -1], [760, 520, 120, -1], [330, 250, 150, 1], [1640, 190, 110, -1], [420, 760, 130, 1], [1050, 800, 110, 1]];

function flow(x: number, y: number) {
  let vx = 1, vy = 0.45 * Math.sin(x / 230 + y / 310);
  for (const [sx, sy, r, dir] of SWIRLS) {
    const dx = x - sx, dy = y - sy, d = Math.hypot(dx, dy) || 1;
    const k = 4.2 * dir * Math.exp(-(d * d) / (2 * r * r));
    vx += (-dy / d) * k; vy += (dx / d) * k;
  }
  return Math.atan2(vy, vx);
}

function paintSky(c: Ctx) {
  const r = rng(7);
  const pick = (a: string[]) => a[Math.floor(r() * a.length)];
  const DARK = ["#0a1428", "#0d1a33", "#101d38", "#14203a"], BLUE = ["#14305a", "#193a6b", "#1d437a", "#17355f"], TEAL = ["#223f52", "#2b4b5c", "#1e3a50"];
  c.fillStyle = "#0e1b35"; c.fillRect(0, 0, SKY_W, SKY_H);
  c.lineCap = "round"; c.lineJoin = "round";
  const trail = (x: number, y: number, steps: number, step: number) => {
    c.beginPath(); c.moveTo(x, y);
    for (let i = 0; i < steps; i++) { const a = flow(x, y); x += Math.cos(a) * step; y += Math.sin(a) * step; c.lineTo(x, y); }
    c.stroke();
  };
  for (let i = 0; i < 8500; i++) {
    const x = r() * SKY_W * 1.1 - 90, y = r() * SKY_H, n = noise(x / 330, y / 300) + (r() - 0.5) * 0.16;
    c.strokeStyle = n < 0.42 ? pick(DARK) : n < 0.66 ? pick(BLUE) : pick(TEAL);
    c.globalAlpha = 0.45 + r() * 0.45; c.lineWidth = 3 + r() * 6;
    trail(x, y, 5 + Math.floor(r() * 9), 7);
  }
  // lighter paint caught on the ridges of the swirls
  for (const [sx, sy, rad] of SWIRLS) for (let i = 0; i < 46; i++) {
    const a = r() * 6.283, d = rad * (0.15 + r() * 1.15);
    c.strokeStyle = pick(["#34628f", "#42719a", "#58809a", "#7d8f92"]); c.globalAlpha = 0.16 + r() * 0.26; c.lineWidth = 1.5 + r() * 3;
    trail(sx + Math.cos(a) * d, sy + Math.sin(a) * d, 7 + Math.floor(r() * 12), 6);
  }
  // dry ink lines over the top
  for (let i = 0; i < 520; i++) {
    c.strokeStyle = "#060d1c"; c.globalAlpha = 0.35 + r() * 0.4; c.lineWidth = 0.8 + r() * 1.5;
    c.setLineDash([20 + r() * 50, 4 + r() * 10]);
    trail(r() * SKY_W, r() * SKY_H, 10 + Math.floor(r() * 18), 6);
  }
  c.setLineDash([]);
  // spatter
  for (let i = 0; i < 420; i++) {
    c.fillStyle = pick(["#dfe6ea", "#a9c4d8", "#e6dcb8"]); c.globalAlpha = 0.2 + r() * 0.55;
    c.beginPath(); c.arc(r() * SKY_W, r() * SKY_H, 0.5 + r() * r() * 1.9, 0, 6.283); c.fill();
  }
}

const MOON_W = 1800, MOON_H = 430, R = 1150, CX = 900, CY = R + 34;

function paintMoon(c: Ctx) {
  const r = rng(21);
  const pick = (a: string[]) => a[Math.floor(r() * a.length)];
  const TAN = ["#b39c7a", "#a48d6d", "#c2ad8b", "#93806a"], SLATE = ["#46606b", "#3b5463", "#54696d", "#334a5c"], MID = ["#7b7a6b", "#6b7270", "#87806c"];
  c.lineCap = "round";
  c.fillStyle = "#070e1d"; c.beginPath(); c.arc(CX, CY, R + 20, 0, 6.283); c.fill();
  c.save(); c.beginPath(); c.arc(CX, CY, R, 0, 6.283); c.clip();
  c.fillStyle = "#77766a"; c.fillRect(0, 0, MOON_W, MOON_H);
  for (let i = 0; i < 22000; i++) {
    const x = r() * MOON_W, y = r() * MOON_H, n = noise(x / 340 + 3, y / 170 + 8) + (r() - 0.5) * 0.07;
    c.strokeStyle = n < 0.43 ? pick(SLATE) : n < 0.55 ? pick(MID) : pick(TAN);
    c.globalAlpha = 0.18 + r() * 0.34; c.lineWidth = 1.5 + r() * 5;
    const a = Math.atan2(x - CX, CY - y) + (r() - 0.5) * 1.1, l = 5 + r() * 15;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
  }
  // bright impact rays
  for (const [x, y, size] of [[1010, 330, 210], [470, 250, 110], [1370, 270, 95]]) {
    for (let i = 0; i < 90; i++) {
      const a = r() * 6.283, s = size * (0.08 + r() * 0.2), e = s + size * r() * 0.8;
      c.strokeStyle = "#dccdb0"; c.globalAlpha = 0.08 + r() * 0.24; c.lineWidth = 0.8 + r() * 2.6;
      c.beginPath(); c.moveTo(x + Math.cos(a) * s, y + Math.sin(a) * s * 0.6); c.lineTo(x + Math.cos(a) * e, y + Math.sin(a) * e * 0.6); c.stroke();
    }
    c.fillStyle = "#e8dcc2"; c.globalAlpha = 0.6; c.beginPath(); c.ellipse(x, y, size * 0.08, size * 0.05, 0, 0, 6.283); c.fill();
  }
  // craters: a shadow on one lip, light on the other
  for (let i = 0; i < 80; i++) {
    const x = r() * MOON_W, y = 40 + r() * MOON_H, s = 3 + r() * r() * 24;
    if (Math.hypot(x - CX, y - CY) > R - s * 1.5) continue;
    c.lineWidth = 1 + s * 0.12;
    c.fillStyle = "#2c3c46"; c.globalAlpha = 0.28; c.beginPath(); c.ellipse(x, y, s, s * 0.55, 0, 0, 6.283); c.fill();
    c.strokeStyle = "#222f3a"; c.globalAlpha = 0.6; c.beginPath(); c.ellipse(x, y, s, s * 0.55, 0, 2.8, 5.6); c.stroke();
    c.strokeStyle = "#ddceb0"; c.globalAlpha = 0.6; c.beginPath(); c.ellipse(x, y, s, s * 0.55, 0, 5.9, 8.7); c.stroke();
  }
  c.restore();
  // the hand-cut paper edge
  c.globalAlpha = 0.75; c.strokeStyle = "#cfd0c6"; c.lineWidth = 1.6; c.beginPath();
  for (let a = -2.55; a <= -0.58; a += 0.135) { const rr = R + 14 + r() * 5, x = CX + Math.cos(a) * rr, y = CY + Math.sin(a) * rr; a < -2.5 ? c.moveTo(x, y) : c.lineTo(x, y); }
  c.stroke();
}

const cache = new Map<string, HTMLCanvasElement>();
function Painting({ id, w, h, paint, className }: { id: string; w: number; h: number; paint: (c: Ctx) => void; className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let src = cache.get(id);
    if (!src) {
      src = document.createElement("canvas"); src.width = w; src.height = h;
      const c = src.getContext("2d");
      if (!c) return;
      paint(c); cache.set(id, src);
    }
    ref.current?.getContext("2d")?.drawImage(src, 0, 0);
  }, [id, w, h, paint]);
  return <canvas ref={ref} width={w} height={h} aria-hidden className={className} />;
}

export const SkyPainting = ({ className = "" }: { className?: string }) =>
  <Painting id="sky" w={SKY_W} h={SKY_H} paint={paintSky} className={`h-full w-full object-cover ${className}`} />;
export const MoonPainting = ({ className = "" }: { className?: string }) =>
  <Painting id="moon" w={MOON_W} h={MOON_H} paint={paintMoon} className={className} />;

/** An uneven star, as if cut from paper with scissors. */
export function CutStar({ points = 5, seed = 1, fill, edge, scribble, inner = 0.45, className = "" }: {
  points?: number; seed?: number; fill: string; edge: string; scribble?: string; inner?: number; className?: string;
}) {
  const r = rng(seed), turn = r() * 6.283;
  const at = (a: number, d: number) => `${(50 + Math.cos(a) * d).toFixed(1)},${(50 + Math.sin(a) * d).toFixed(1)}`;
  const pts = Array.from({ length: points * 2 }, (_, i) => {
    const a = turn + (i * Math.PI) / points + (r() - 0.5) * 0.16;
    return at(a, i % 2 ? 47 * inner * (0.9 + r() * 0.2) : 38 + r() * 10);
  });
  const marks = scribble ? Array.from({ length: points * 3 }, () => { const a = r() * 6.283, d = r() * 16; return `M${at(a, d)}L${at(a + 0.25, d + 5 + r() * 8)}`; }).join("") : "";
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <polygon points={pts.join(" ")} fill={fill} stroke={edge} strokeWidth="1.6" strokeLinejoin="round" />
      {scribble && <path d={marks} stroke={scribble} strokeWidth="1.3" strokeLinecap="round" fill="none" />}
    </svg>
  );
}
