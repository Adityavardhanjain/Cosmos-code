import { useEffect, useMemo, useState, type CSSProperties } from "react";

interface Particle {
  id: number;
  kind: "star" | "dot" | "planet" | "moon";
  tx: string;
  ty: string;
  rot: string;
  sc: number;
  size: number;
  color: string;
  dur: string;
  del: string;
}

interface Comet {
  id: number;
  left: string;
  top: string;
  cx: string;
  cy: string;
  ang: string;
  dur: string;
  del: string;
  color: string;
}

const PALETTE = ["#e2c860", "#f4df8c", "#8fd3c8", "#a89cf2", "#f3c1cc", "#ffffff"];

function buildParticles(count: number): Particle[] {
  const kinds: Particle["kind"][] = ["star", "star", "dot", "dot", "planet", "moon"];
  return Array.from({ length: count }, (_, id) => {
    const angle = (id / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
    const dist = 160 + Math.random() * 340;
    return {
      id,
      kind: kinds[id % kinds.length],
      tx: `${Math.round(Math.cos(angle) * dist)}px`,
      ty: `${Math.round(Math.sin(angle) * dist - 40)}px`,
      rot: `${Math.round((Math.random() - 0.5) * 320)}deg`,
      sc: Number((0.75 + Math.random() * 0.85).toFixed(2)),
      size: 10 + Math.round(Math.random() * 14),
      color: PALETTE[id % PALETTE.length],
      dur: `${(1.8 + Math.random() * 1.4).toFixed(2)}s`,
      del: `${(Math.random() * 0.45).toFixed(2)}s`,
    };
  });
}

function buildComets(): Comet[] {
  return [
    { id: 0, left: "8%", top: "16%", cx: "420px", cy: "220px", ang: "27deg", dur: "1.25s", del: "0.08s", color: "#e2c860" },
    { id: 1, left: "82%", top: "12%", cx: "-460px", cy: "240px", ang: "152deg", dur: "1.35s", del: "0.32s", color: "#8fd3c8" },
    { id: 2, left: "14%", top: "68%", cx: "440px", cy: "-210px", ang: "-25deg", dur: "1.3s", del: "0.55s", color: "#a89cf2" },
    { id: 3, left: "78%", top: "64%", cx: "-420px", cy: "-200px", ang: "-154deg", dur: "1.25s", del: "0.75s", color: "#f3c1cc" },
  ];
}

function Glyph({ p }: { p: Particle }) {
  if (p.kind === "dot") {
    return (
      <span
        className="block rounded-full"
        style={{ width: p.size * 0.55, height: p.size * 0.55, background: p.color, boxShadow: `0 0 10px ${p.color}` }}
      />
    );
  }
  if (p.kind === "planet") {
    return (
      <svg width={p.size * 1.35} height={p.size} viewBox="0 0 28 20" aria-hidden>
        <ellipse cx="14" cy="10" rx="12" ry="3.8" fill="none" stroke={p.color} strokeWidth="1.6" opacity="0.85" transform="rotate(-16 14 10)" />
        <circle cx="14" cy="10" r="5.5" fill={p.color} />
      </svg>
    );
  }
  if (p.kind === "moon") {
    return (
      <svg width={p.size} height={p.size} viewBox="0 0 24 24" aria-hidden>
        <path d="M16.5 14.5A7.5 7.5 0 0 1 9.5 4a7.5 7.5 0 1 0 10.5 10.5 7.4 7.4 0 0 1-3.5 0Z" fill={p.color} />
      </svg>
    );
  }
  return (
    <svg width={p.size} height={p.size} viewBox="0 0 24 24" aria-hidden style={{ filter: `drop-shadow(0 0 6px ${p.color})` }}>
      <path d="M12 1.5 14.6 9.4 22.5 12 14.6 14.6 12 22.5 9.4 14.6 1.5 12 9.4 9.4Z" fill={p.color} />
    </svg>
  );
}

/**
 * Space-themed celebration overlay: expanding orbital rings, supernova starlight burst,
 * tiny ringed planets/moons, and streaking comets. Non-interactive and auto-clears.
 */
export function CosmicCelebration({ active, intensity = "full" }: { active: boolean; intensity?: "full" | "mini" }) {
  const [visible, setVisible] = useState(false);
  const particles = useMemo(() => (active ? buildParticles(intensity === "full" ? 42 : 22) : []), [active, intensity]);
  const comets = useMemo(() => (active && intensity === "full" ? buildComets() : []), [active, intensity]);

  useEffect(() => {
    if (!active) {
      setVisible(false);
      return;
    }
    setVisible(true);
    const t = setTimeout(() => setVisible(false), intensity === "full" ? 4200 : 2800);
    return () => clearTimeout(t);
  }, [active, intensity]);

  if (!visible) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Expanding orbital rings from center */}
      <div
        className="cosmos-ring-expand absolute left-1/2 top-[44%] h-44 w-44 rounded-full border-2 border-[#e2c860]/80"
        style={{ boxShadow: "0 0 28px rgba(226, 200, 96, 0.35)" }}
      />
      {intensity === "full" && (
        <div
          className="cosmos-ring-expand absolute left-1/2 top-[44%] h-36 w-36 rounded-full border border-[#8fd3c8]/75"
          style={{ animationDelay: "0.22s" }}
        />
      )}

      {/* Supernova starlight, planets & crescent moons */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="cosmos-star-burst absolute left-1/2 top-[44%]"
          style={
            {
              "--tx": p.tx,
              "--ty": p.ty,
              "--rot": p.rot,
              "--sc": p.sc,
              "--dur": p.dur,
              "--del": p.del,
            } as CSSProperties
          }
        >
          <Glyph p={p} />
        </div>
      ))}

      {/* Streaking comets */}
      {comets.map((c) => (
        <div
          key={c.id}
          className="cosmos-comet absolute flex items-center"
          style={
            {
              left: c.left,
              top: c.top,
              "--cx": c.cx,
              "--cy": c.cy,
              "--ang": c.ang,
              "--dur": c.dur,
              "--del": c.del,
            } as CSSProperties
          }
        >
          <span
            className="block h-[2.5px] w-24 rounded-full"
            style={{ background: `linear-gradient(90deg, transparent, ${c.color})` }}
          />
          <span
            className="-ml-1 block h-2.5 w-2.5 rounded-full"
            style={{ background: "#ffffff", boxShadow: `0 0 12px 3px ${c.color}` }}
          />
        </div>
      ))}
    </div>
  );
}
