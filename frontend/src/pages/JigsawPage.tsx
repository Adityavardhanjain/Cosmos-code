import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { CosmicCelebration } from "../components/cosmic/CosmicCelebration";
import { GlassCard } from "../components/ui/primitives";
import { BOARD, coverRect, CUTS, cutPieces, isTopic, JIGSAW_TOPICS, jigsawUrl, PICTURES, shuffled, type Cut, type JigsawPicture } from "../lib/jigsaw";
import { JIGSAW_LEARN } from "../lib/jigsawFacts";
import { nasaPage } from "../lib/spacecraftPhotos";

/** Mystery jigsaw: pick a size and a topic, build a picture you haven't been shown, then say what it is. */

const primary = "rounded-md bg-violet-500 px-5 py-2.5 font-medium text-white hover:bg-violet-600";
const secondary = "rounded-md bg-white/70 px-4 py-2 text-sm font-medium text-navy-700 hover:bg-white disabled:opacity-50";
const SEEN_KEY = "cosmos.jigsaw.seen";
const BEST_KEY = "cosmos.jigsaw.best";

function load<T>(key: string, fallback: T): T {
  try { return (JSON.parse(localStorage.getItem(key) ?? "null") as T) ?? fallback; } catch { return fallback; }
}
function save(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/* ---------- 1. choose ---------- */

export function JigsawSetupPage() {
  const navigate = useNavigate();
  const [pieces, setPieces] = useState<number | null>(null);
  const outlines = useMemo(() => CUTS.map((c) => cutPieces(c)), []);
  const topicsRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (pieces) topicsRef.current?.scrollIntoView({ block: "end", behavior: "smooth" }); }, [pieces]);
  const start = (topic: string) => navigate(`/quiz/jigsaw/play?pieces=${pieces}&topic=${topic}`);

  return (
    <div className="container-cosmos max-w-4xl py-12">
      <p className="eyebrow"><Link to="/quiz" className="hover:underline">Cosmic Lab</Link></p>
      <h1 className="mt-1 text-4xl font-bold text-navy-900">Mystery jigsaw</h1>
      <p className="mt-2 max-w-2xl text-navy-500">You won't see the picture first. Build it piece by piece, then tell us what it shows and where it came from.</p>

      <GlassCard as="section" className="mt-8 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-navy-900">How many pieces?</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CUTS.map((c, i) => (
            <button key={c.pieces} type="button" aria-pressed={pieces === c.pieces} onClick={() => setPieces(c.pieces)}
              className={`rounded-md p-4 text-left transition ${pieces === c.pieces ? "bg-lavender-100 ring-2 ring-violet-500" : "bg-white/70 hover:bg-lavender-50"}`}>
              <svg viewBox={`-6 -6 ${BOARD.w + 12} ${BOARD.h + 12}`} aria-hidden className="w-full text-lavender-400">
                {outlines[i].map((d, k) => <path key={k} d={d} fill="none" stroke="currentColor" strokeWidth={9} />)}
              </svg>
              <span className="mt-3 block font-display text-2xl font-bold text-navy-900">{c.pieces}</span>
              <span className="text-sm text-navy-500">{c.label}</span>
            </button>
          ))}
        </div>
      </GlassCard>

      {pieces && (
        <div ref={topicsRef} className="scroll-mb-6">
        <GlassCard as="section" className="mt-6 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-navy-900">Pick a topic</h2>
          <p className="mt-1 text-sm text-navy-500">The picture is chosen at random. Your {pieces}-piece puzzle opens as soon as you pick.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {JIGSAW_TOPICS.map((t) => (
              <button key={t.id} type="button" onClick={() => start(t.id)} className="rounded-md bg-white/70 px-4 py-3 text-left hover:bg-lavender-50">
                <span className="block font-semibold text-navy-900">{t.name}</span>
                <span className="text-sm text-navy-500">{t.blurb}</span>
              </button>
            ))}
            <button type="button" onClick={() => start("any")} className="rounded-md bg-violet-500 px-4 py-3 text-left text-white hover:bg-violet-600 sm:col-span-2 lg:col-span-3">
              <span className="block font-semibold">Surprise me</span>
              <span className="text-sm opacity-90">Any topic at all</span>
            </button>
          </div>
        </GlassCard>
        </div>
      )}
    </div>
  );
}

/* ---------- 2. build ---------- */

/** dx, dy: how far the piece is from its right place. */
interface Piece { id: number; dx: number; dy: number; placed: boolean }
interface Stage { w: number; h: number; tray: { x: number; y: number; w: number; h: number } }
const PAD = 24;
const WIDE: Stage = { w: 2130, h: BOARD.h + 2 * PAD, tray: { x: BOARD.w + 2 * PAD, y: PAD, w: 2130 - BOARD.w - 3 * PAD, h: BOARD.h } };
const TALL: Stage = { w: BOARD.w + 2 * PAD, h: 2060, tray: { x: PAD, y: BOARD.h + 2 * PAD, w: BOARD.w, h: 2060 - BOARD.h - 3 * PAD } };

function scatter(pieces: Piece[], cut: Cut, { tray }: Stage): Piece[] {
  const w = BOARD.w / cut.cols, h = BOARD.h / cut.rows;
  const loose = pieces.filter((p) => !p.placed).length;
  const cols = Math.max(1, Math.ceil(Math.sqrt((loose * tray.w * h) / (tray.h * w)))), rows = Math.max(1, Math.ceil(loose / cols));
  const slots = shuffled(Array.from({ length: loose }, (_, i) => i));
  const room = { w: tray.w - w, h: tray.h - h };
  const at = (i: number, n: number, space: number, size: number) =>
    Math.min(space, Math.max(0, (n > 1 ? (i / (n - 1)) * space : space / 2) + (Math.random() - 0.5) * size * 0.2));
  let k = 0;
  return pieces.map((p) => {
    if (p.placed) return p;
    const s = slots[k++];
    const x = tray.x + at(s % cols, cols, room.w, w), y = tray.y + at(Math.floor(s / cols), rows, room.h, h);
    return { ...p, dx: x - PAD - (p.id % cut.cols) * w, dy: y - PAD - Math.floor(p.id / cut.cols) * h };
  });
}

type Rect = ReturnType<typeof coverRect>;
const PieceView = memo(function PieceView({ p, path, url, rect, held, total, onKey }: {
  p: Piece; path: string; url: string; rect: Rect; held: boolean; total: number; onKey: (id: number, e: KeyboardEvent) => void;
}) {
  return (
    <g transform={`translate(${p.dx} ${p.dy})`} data-piece={p.placed ? undefined : p.id}
      {...(p.placed ? { "aria-hidden": true } : { tabIndex: 0, role: "button", "aria-label": `Loose piece ${p.id + 1} of ${total}. Use the arrow keys to move it.`, onKeyDown: (e: KeyboardEvent) => onKey(p.id, e) })}
      className={p.placed ? "" : "cursor-grab outline-none [&:focus-visible>path]:stroke-[#e2c860] [&:focus-visible>path]:[stroke-width:9]"}
      style={p.placed ? undefined : { touchAction: "none" }}>
      {held && <path d={path} transform="translate(9 13)" fill="#0b1426" opacity={0.35} />}
      <image href={url} {...rect} preserveAspectRatio="none" clipPath={`url(#jig-${p.id})`} style={{ pointerEvents: "none" }} />
      <path d={path} fill="transparent" className={p.placed ? "stroke-[#0b1426]" : "stroke-navy-500"} strokeOpacity={p.placed ? 0.35 : 0.75} strokeWidth={p.placed ? 1.5 : 3} />
    </g>
  );
});

function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia("(min-aspect-ratio: 1/1)").matches);
  useEffect(() => {
    const m = window.matchMedia("(min-aspect-ratio: 1/1)");
    const f = () => setWide(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return wide;
}

function Board({ picture, rect, cut, onSolved }: { picture: JigsawPicture; rect: Rect; cut: Cut; onSolved: (seconds: number, helped: number) => void }) {
  const wide = useWide();
  const stage = wide ? WIDE : TALL;
  const paths = useMemo(() => cutPieces(cut), [cut]);
  const url = jigsawUrl(picture);
  const cell = { w: BOARD.w / cut.cols, h: BOARD.h / cut.rows };
  const [pieces, setPieces] = useState<Piece[]>(() => scatter(shuffled(paths.map((_, id) => ({ id, dx: 0, dy: 0, placed: false }))), cut, stage));
  const [heldId, setHeldId] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [helped, setHelped] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ id: number; pointer: number; x: number; y: number } | null>(null);

  const placed = pieces.filter((p) => p.placed).length;
  const solved = placed === pieces.length;

  useEffect(() => {
    if (solved) return;
    const t = setInterval(() => { if (!document.hidden) setSeconds((s) => s + 1); }, 1000);
    return () => clearInterval(t);
  }, [solved]);
  useEffect(() => { if (solved) onSolved(seconds, helped); }, [solved]); // eslint-disable-line react-hooks/exhaustive-deps

  // Bring the whole table into view, pieces included.
  useEffect(() => { svg.current?.scrollIntoView({ block: "nearest" }); }, []);

  // Turning a phone moves the tray, so lay the loose pieces out again.
  const lastStage = useRef(stage);
  useEffect(() => {
    if (lastStage.current === stage) return;
    lastStage.current = stage;
    drag.current = null; setHeldId(null);
    setPieces((ps) => scatter(ps, cut, stage));
  }, [stage, cut]);

  const point = (e: PointerEvent) => {
    const m = svg.current?.getScreenCTM();
    return m ? new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()) : new DOMPoint();
  };
  const limit = Math.min(cell.w, cell.h) * 0.24;
  const settle = useCallback((p: Piece): Piece => (Math.hypot(p.dx, p.dy) < limit ? { ...p, dx: 0, dy: 0, placed: true } : p), [limit]);
  /** Keep a piece's body on the table. */
  const keepIn = useCallback((id: number, dx: number, dy: number) => {
    const x0 = PAD + (id % cut.cols) * cell.w, y0 = PAD + Math.floor(id / cut.cols) * cell.h;
    return { dx: Math.min(stage.w - cell.w, Math.max(0, x0 + dx)) - x0, dy: Math.min(stage.h - cell.h, Math.max(0, y0 + dy)) - y0 };
  }, [cut.cols, cell.w, cell.h, stage]);

  const down = (e: PointerEvent<SVGSVGElement>) => {
    const raw = (e.target as Element).closest("[data-piece]")?.getAttribute("data-piece");
    if (raw == null || drag.current || e.button !== 0) return;
    const id = Number(raw), pt = point(e), p = pieces.find((x) => x.id === id)!;
    drag.current = { id, pointer: e.pointerId, x: pt.x - p.dx, y: pt.y - p.dy };
    e.currentTarget.setPointerCapture(e.pointerId);
    setHeldId(id);
    setPieces((ps) => [...ps.filter((x) => x.id !== id), p]); // bring to front
  };
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    const pt = point(e), to = keepIn(d.id, pt.x - d.x, pt.y - d.y);
    setPieces((ps) => ps.map((p) => (p.id === d.id ? { ...p, ...to } : p)));
  };
  const up = (e: PointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    drag.current = null; setHeldId(null);
    setPieces((ps) => ps.map((p) => (p.id === d.id ? settle(p) : p)));
  };
  const onKey = useCallback((id: number, e: KeyboardEvent) => {
    const step = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, [number, number]>)[e.key];
    if (!step) return;
    e.preventDefault();
    const by = limit; // small enough that a piece can't step over its place
    setPieces((ps) => ps.map((p) => (p.id === id ? settle({ ...p, ...keepIn(id, p.dx + step[0] * by, p.dy + step[1] * by) }) : p)));
  }, [keepIn, settle, limit]);

  const placeOne = () => {
    const loose = pieces.filter((p) => !p.placed);
    if (!loose.length) return;
    const pick = loose[Math.floor(Math.random() * loose.length)].id;
    setHelped((n) => n + 1);
    setPieces((ps) => ps.map((p) => (p.id === pick ? { ...p, dx: 0, dy: 0, placed: true } : p)));
  };

  const ordered = [...pieces.filter((p) => p.placed), ...pieces.filter((p) => !p.placed)];
  const view = solved ? { w: BOARD.w + 2 * PAD, h: BOARD.h + 2 * PAD } : stage;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-navy-700">
        <span role="status">Placed <b className="tabular-nums">{placed}</b> of {pieces.length}</span>
        <span>Time <b className="tabular-nums">{clock(seconds)}</b></span>
        {!solved && (
          <span className="ml-auto flex flex-wrap gap-2">
            <button type="button" className={secondary} onClick={() => setPieces((ps) => scatter(ps, cut, stage))}>Spread pieces out</button>
            <button type="button" className={secondary} onClick={placeOne}>Place one for me</button>
          </span>
        )}
      </div>
      <div className={`relative mt-4 overflow-hidden rounded-md ${solved ? "mx-auto max-w-3xl" : ""}`}>
        <svg ref={svg} viewBox={`0 0 ${view.w} ${view.h}`} role="group" aria-label={solved ? "Finished jigsaw" : "Jigsaw table"}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          className={`block max-h-[calc(100dvh-7rem)] w-full scroll-mt-24 select-none rounded-md bg-lavender-100 ${heldId !== null ? "cursor-grabbing" : ""}`}>
          <defs>{paths.map((d, i) => <clipPath key={i} id={`jig-${i}`}><path d={d} /></clipPath>)}</defs>
          <g transform={`translate(${PAD} ${PAD})`}>
            <rect width={BOARD.w} height={BOARD.h} className="fill-cream stroke-lavender-300" strokeWidth={3} />
            {ordered.map((p) => <PieceView key={p.id} p={p} path={paths[p.id]} url={url} rect={rect} held={heldId === p.id} total={pieces.length} onKey={onKey} />)}
          </g>
        </svg>
        {solved && (
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-md ring-2 ring-[#e2c860]/70">
            <div className="cosmos-board-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#f4df8c]/45 to-transparent" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- 3. guess ---------- */

function Question({ title, options, answer, picked, onPick }: { title: string; options: string[]; answer: string; picked: string | null; onPick: (o: string) => void }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-navy-900">{title}</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {options.map((o) => {
          const mark = picked === null ? "" : o === answer ? "right" : o === picked ? "wrong" : "dim";
          return (
            <button key={o} type="button" disabled={picked !== null} onClick={() => onPick(o)}
              className={`rounded-md px-4 py-3 text-left text-navy-900 ${{ "": "bg-white/70 hover:bg-lavender-50", right: "bg-mint-100 font-semibold ring-2 ring-mint-300", wrong: "bg-blush-100 line-through ring-2 ring-blush-200", dim: "bg-white/40 opacity-60" }[mark]}`}>
              {o}{mark === "right" && <span className="sr-only"> (right answer)</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Guess({ picture, seconds, helped, best, onAgain }: { picture: JigsawPicture; seconds: number; helped: number; best: boolean; onAgain: () => void }) {
  const [what, setWhat] = useState<string | null>(null);
  const [from, setFrom] = useState<string | null>(null);
  const whats = useMemo(() => shuffled([picture.what, ...shuffled(PICTURES.filter((p) => p.topic === picture.topic && p !== picture).map((p) => p.what)).slice(0, 3)]), [picture]);
  const froms = useMemo(() => shuffled([picture.from, ...picture.notFrom]), [picture]);
  const right = Number(what === picture.what) + Number(from === picture.from);
  const learn = JIGSAW_LEARN[picture.nasaId];
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => { card.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, []);

  return (
    <div ref={card}>
      <CosmicCelebration active={from !== null && right === 2} intensity="mini" />
      <GlassCard className="mx-auto mt-6 max-w-3xl p-6 sm:p-8">
        <p className="eyebrow">Picture complete</p>
        <h2 className="mt-1 text-2xl font-bold text-navy-900">Now, what did you just build?</h2>
        <p className="mt-1 text-sm text-navy-500">
          Finished in {clock(seconds)}{helped > 0 ? `, with ${helped} ${helped === 1 ? "piece" : "pieces"} placed for you` : best ? ". Your best time for this size!" : ""}
        </p>
        <div className="mt-6 space-y-7">
          <Question title="What is in the picture?" options={whats} answer={picture.what} picked={what} onPick={setWhat} />
          {what !== null && <Question title="Where did it come from?" options={froms} answer={picture.from} picked={from} onPick={setFrom} />}
        </div>
        {from !== null && (
          <div role="status" className="mt-7 rounded-xl border border-lavender-200/80 bg-lavender-100/90 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-violet-600">
                {["Mystery revealed", "One out of two — mystery revealed", "Both right! Well spotted ✨"][right]}
              </p>
              {learn && (
                <span className="rounded-full bg-white/80 px-3 py-0.5 text-xs font-medium text-navy-700">
                  {learn.era}
                </span>
              )}
            </div>

            <h3 className="mt-2 text-2xl font-bold text-navy-900">{picture.what}</h3>
            <p className="mt-0.5 text-sm text-navy-500">{picture.from}</p>

            {learn && (
              <ul aria-label="Key facts" className="mt-3 flex flex-wrap gap-2">
                {learn.highlights.map((h) => (
                  <li key={h} className="rounded-full bg-white/75 px-3 py-1 text-xs font-medium text-navy-700">
                    {h}
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-4 leading-relaxed text-navy-900">{picture.fact}</p>
            {learn && <p className="mt-2.5 text-sm leading-relaxed text-navy-700">{learn.details}</p>}

            {learn && (
              <div className="mt-4 rounded-lg border border-blush-200/80 bg-white/70 p-3.5 text-sm text-navy-700">
                <span className="font-semibold text-navy-900">✦ Did you know? </span>
                {learn.didYouKnow}
              </div>
            )}

            <p className="mt-3 text-xs text-navy-500">
              <a
                href={nasaPage({ mission: "", caption: "", size: "medium", nasaId: picture.nasaId, credit: picture.credit })}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-violet-600"
              >
                Explore original NASA archive record ({picture.credit}) ↗
              </a>
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button type="button" onClick={onAgain} className={primary}>Another puzzle</button>
              <Link to="/quiz/jigsaw" className={secondary}>Change size or topic</Link>
              <Link to={`/search?q=${encodeURIComponent(picture.what.replace(/\s*\(.*\)/, ""))}`} className="text-sm font-medium text-violet-600 hover:underline">
                Find related research in COSMOS →
              </Link>
            </div>
          </div>
        )}
      </GlassCard>
    </div>
  );
}

/* ---------- the puzzle page ---------- */

/** Random picture, avoiding ones already seen until the topic runs out. */
function choose(topic: string | null, skip: string[] = []): JigsawPicture | null {
  const pool = PICTURES.filter((p) => (!isTopic(topic) || p.topic === topic) && !skip.includes(p.nasaId));
  if (!pool.length) return null;
  const seen = load<string[]>(SEEN_KEY, []);
  const fresh = pool.filter((p) => !seen.includes(p.nasaId));
  const from = fresh.length ? fresh : pool.filter((p) => p.nasaId !== seen[seen.length - 1]);
  const list = from.length ? from : pool;
  return list[Math.floor(Math.random() * list.length)];
}

function Game({ cut, topic, onAgain }: { cut: Cut; topic: string | null; onAgain: () => void }) {
  const [ready, setReady] = useState<{ picture: JigsawPicture; rect: Rect } | null>(null);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState<{ seconds: number; helped: number; best: boolean } | null>(null);

  // Load the whole picture before cutting it. If one won't load, quietly try others.
  useEffect(() => {
    let live = true;
    const tried: string[] = [];
    const attempt = () => {
      const picture = tried.length < 3 ? choose(topic, tried) : null;
      if (!picture) { setFailed(true); return; }
      tried.push(picture.nasaId);
      const img = new Image();
      img.onload = () => { if (live) setReady({ picture, rect: coverRect(picture, img.naturalWidth, img.naturalHeight) }); };
      img.onerror = () => { if (live) attempt(); };
      img.src = jigsawUrl(picture);
    };
    attempt();
    return () => { live = false; };
  }, [topic]);

  const onSolved = (seconds: number, helped: number) => {
    if (!ready) return;
    save(SEEN_KEY, [...load<string[]>(SEEN_KEY, []).filter((x) => x !== ready.picture.nasaId), ready.picture.nasaId]);
    const bests = load<Record<string, number>>(BEST_KEY, {});
    const best = helped === 0 && seconds < (bests[cut.pieces] ?? Infinity);
    if (best) save(BEST_KEY, { ...bests, [cut.pieces]: seconds });
    setDone({ seconds, helped, best });
  };

  if (failed) {
    return (
      <GlassCard className="p-8">
        <p className="text-navy-700">The pictures come from NASA's image library, and it isn't answering right now. Check your connection and try again.</p>
        <button type="button" onClick={onAgain} className={`${primary} mt-4`}>Try again</button>
      </GlassCard>
    );
  }
  if (!ready) return <p className="animate-pulse py-16 text-center text-navy-500">Cutting your picture into {cut.pieces} pieces…</p>;
  return (
    <>
      <CosmicCelebration active={done !== null} intensity="full" />
      <Board picture={ready.picture} rect={ready.rect} cut={cut} onSolved={onSolved} />
      {done && <Guess picture={ready.picture} {...done} onAgain={onAgain} />}
    </>
  );
}

export function JigsawPlayPage() {
  const [params] = useSearchParams();
  const [game, setGame] = useState(0);
  const cut = CUTS.find((c) => c.pieces === Number(params.get("pieces")));
  const topic = params.get("topic");
  if (!cut) return <Navigate to="/quiz/jigsaw" replace />;
  const name = JIGSAW_TOPICS.find((t) => t.id === topic)?.name ?? "Any topic";
  return (
    <div className="container-cosmos py-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">{name}, {cut.pieces} pieces</p>
          <h1 className="mt-1 text-3xl font-bold text-navy-900">Mystery jigsaw</h1>
          <p className="mt-1 text-sm text-navy-500">Drag each piece onto the board. It clicks into place when it's right.</p>
        </div>
        <Link to="/quiz/jigsaw" className={secondary}>Change size or topic</Link>
      </div>
      <Game key={`${game}-${cut.pieces}-${topic}`} cut={cut} topic={topic} onAgain={() => { setGame((g) => g + 1); window.scrollTo({ top: 0 }); }} />
    </div>
  );
}
