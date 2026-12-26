import { Link } from "react-router-dom";
import { CutStar, MoonPainting, SkyPainting } from "../components/cosmic/PaintedSky";
import { DomainArt } from "../components/cosmic/Illustrations";
import { CountryTable } from "../components/research/CountryTable";
import { EmergingTopicCard, PaperCard } from "../components/research/cards";
import { TopicConstellation } from "../components/research/TopicConstellation";
import { SearchBar } from "../components/ui/SearchBar";
import { AsyncView, GlassCard, SectionHeader, StatCard } from "../components/ui/primitives";
import { photoFor, photoUrl } from "../lib/spacecraftPhotos";
import { IndiaFlag } from "../components/ui/IndiaFlag";
import { useAsync } from "../hooks/useAsync";
import { api } from "../services";

const EXAMPLES = [
  "What are researchers working on in autonomous spacecraft?",
  "How is AI being used in space missions?",
  "Which countries are leading research in spacecraft propulsion?",
  "What research connects robotics and planetary exploration?",
];
/** Questions for the research assistant (answered with citations). */
const ASK = [
  "What's new in the last month?",
  "How are geomagnetic storms forecast?",
  "Space debris removal papers since 2024",
  "What has Juno revealed about Jupiter?",
];

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

/** Small yellow stars: left %, top %, size in px. Kept to the right and the edges, clear of the text. */
const SMALL_STARS = [[2, 9, 26], [52, 5, 24], [58, 20, 34], [67, 8, 28], [94, 12, 36], [73, 50, 38], [60, 57, 28], [90, 58, 30], [97, 40, 24], [81, 68, 26], [3, 74, 30], [54, 40, 22]];

function QuestionList({ title, items, to }: { title: string; items: string[]; to: string }) {
  return (
    <div>
      <p className="font-display text-lg italic text-[#e2c860]">{title}</p>
      <ul className="mt-1.5 space-y-1.5">
        {items.map((q) => (
          <li key={q}><Link to={`${to}?q=${encodeURIComponent(q)}`} className="text-[#dbe3ea] underline decoration-[#5d7c9c] underline-offset-4 hover:text-[#ffffff] hover:decoration-[#e2c860]">{q}</Link></li>
        ))}
      </ul>
    </div>
  );
}

/** The painting is always a night sky, so its colours are fixed rather than taken from the theme. */
function Hero() {
  return (
    <section className="relative isolate mb-14 overflow-hidden bg-[#0e1b35] pb-[max(14rem,24vw)] pt-14 sm:pt-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <SkyPainting className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1528]/80 via-[#0b1528]/45 to-transparent" />
        <MoonPainting className="absolute bottom-0 left-1/2 w-[max(100%,56rem)] max-w-none -translate-x-1/2" />
        <div className="absolute inset-0 hidden md:block">
          {SMALL_STARS.map(([x, y, s], i) => (
            <span key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%`, width: s }}><CutStar seed={i + 3} fill="#c9c274" edge="#5e6440" /></span>
          ))}
          <CutStar points={6} seed={12} inner={0.4} fill="#dcb84a" edge="#f0dc94" scribble="#c4965a" className="absolute right-[9%] top-[15%] w-44 lg:w-52" />
          <CutStar points={8} seed={5} inner={0.4} fill="#a9adab" edge="#d5d7d2" scribble="#8b908f" className="absolute right-[29%] top-[32%] w-28 lg:w-32" />
          <CutStar points={8} seed={9} inner={0.5} fill="#124052" edge="#7fa3a8" scribble="#7f9a86" className="absolute right-[13%] top-[49%] w-28 lg:w-36" />
        </div>
      </div>
      <div className="container-cosmos">
        <h1 className="max-w-2xl text-5xl font-semibold leading-[1.02] text-[#f6f0dc] sm:text-7xl">Explore humanity's knowledge beyond Earth</h1>
        <p className="mt-5 max-w-xl text-lg text-[#dbe3ea]">
          Research papers transformed into an interactive map of space science, spacecraft technology and discovery.
        </p>
        <div className="mt-8 max-w-xl"><SearchBar /></div>
        <div className="mt-8 grid max-w-3xl gap-x-10 gap-y-6 sm:grid-cols-[3fr_2fr] md:max-w-2xl">
          <QuestionList title="Search for" items={EXAMPLES} to="/search" />
          <QuestionList title="Ask the assistant" items={ASK} to="/assistant" />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const s = useAsync(() => api.getStats(), []);
  return (
    <section className="container-cosmos" aria-labelledby="universe-h">
      <h2 id="universe-h" className="eyebrow mb-4">Research Universe</h2>
      <AsyncView state={s} loading="Counting the stars…">
        {(st) => (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <StatCard value={st.papers} label="Research papers" />
            <StatCard value={st.countries} label="Countries" />
            <StatCard value={st.topics} label="Research topics" />
            <StatCard value={st.organizations} label="Organizations" />
            <StatCard value={st.missions} label="Missions" />
            {st.updated_at && (
              <p className="col-span-full text-sm text-navy-500">
                Papers updated <span className="font-medium text-navy-700">{fmtDate(st.updated_at)}</span>
                {st.new_papers ? <> · <span className="tabular-nums">{st.new_papers.toLocaleString()}</span> papers added in that update</> : null}
                {" "}· refreshed every Sunday
              </p>
            )}
          </div>
        )}
      </AsyncView>
    </section>
  );
}

function Signals() {
  const s = useAsync(() => api.getEmerging(6), []);
  return (
    <section className="container-cosmos mt-20">
      <SectionHeader eyebrow="Research signals" title="Emerging in this corpus"
        description="Topics whose share of papers rose in the last three years, beyond the corpus's own growth. A corpus signal, not a judgement of importance."
        action={<Link to="/trends" className="text-sm font-medium text-violet-600 hover:underline">All trends →</Link>} />
      <AsyncView state={s} loading="Analyzing research…">
        {(sig) => <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{sig.map((x) => <EmergingTopicCard key={x.topic_id} s={x} />)}</div>}
      </AsyncView>
    </section>
  );
}

function Constellation() {
  const s = useAsync(() => Promise.all([api.getDomains(), api.getTopics(), api.getTopicLinks(45)]), []);
  return (
    <section className="container-cosmos mt-20">
      <SectionHeader eyebrow="Explore the research universe" title="Topic constellation"
        description="Each star is a research topic, sized by paper count. Lines join topics that frequently appear on the same paper."
        action={<Link to="/map" className="text-sm font-medium text-violet-600 hover:underline">Open Research Map →</Link>} />
      <AsyncView state={s} loading="Mapping connections…">
        {([d, t, l]) => <TopicConstellation domains={d} topics={t} links={l} />}
      </AsyncView>
    </section>
  );
}

function Domains() {
  const s = useAsync(() => api.getDomains(), []);
  return (
    <section className="container-cosmos mt-20">
      <SectionHeader eyebrow="Explore by domain" title="Areas of space research" />
      <AsyncView state={s}>
        {(ds) => (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {ds.map((d) => (
              <Link key={d.id} to={`/topics?domain=${d.id}`}
                className="glass group p-4 transition hover:-translate-y-0.5 hover:bg-white/80">
                <DomainArt domain={d.id} className="h-12 w-12 transition group-hover:scale-110" />
                <p className="mt-2 font-semibold leading-tight text-navy-900 group-hover:text-violet-600">{d.name}</p>
                <p className="mt-1 text-xs tabular-nums text-navy-500">{d.paper_count.toLocaleString()} papers · {d.topics.length} topics</p>
              </Link>
            ))}
          </div>
        )}
      </AsyncView>
    </section>
  );
}

function Global() {
  const s = useAsync(() => Promise.all([api.getCountries(), api.getStats()]), []);
  return (
    <section className="container-cosmos mt-20">
      <SectionHeader eyebrow="Global research" title="Where the research comes from"
        description="Country is taken from author affiliation metadata, never inferred from paper text."
        action={<Link to="/countries" className="text-sm font-medium text-violet-600 hover:underline">All countries →</Link>} />
      <AsyncView state={s}>{([c, st]) => <CountryTable countries={c.slice(0, 8)} total={st.papers} />}</AsyncView>
    </section>
  );
}

function NewThisWeek() {
  const s = useAsync(() => Promise.all([api.getNewPapers(30, 6), api.getStats()]), []);
  if (s.status === "ready" && s.data[0].length === 0) return null; // demo corpus, or nothing new this time
  return (
    <section className="container-cosmos mt-20">
      <SectionHeader eyebrow="New in COSMOS" title="Added in the latest weekly update"
        description="Papers published in the last 30 days that the latest update brought in. New papers are indexed with some delay, so the newest weeks fill in over time."
        action={<Link to={`/assistant?q=${encodeURIComponent("What's new in the last month?")}`} className="text-sm font-medium text-violet-600 hover:underline">Ask what's new →</Link>} />
      <AsyncView state={s}>{([ps]) => <div className="grid gap-4 lg:grid-cols-2">{ps.map((p) => <PaperCard key={p.paper_id} paper={p} />)}</div>}</AsyncView>
    </section>
  );
}

function SpacecraftGallery() {
  const s = useAsync(() => api.getMissions(), []);
  if (s.status !== "ready") return null;
  const items = s.data.flatMap((m) => { const p = photoFor(m.name); return p ? [{ m, p }] : []; }).slice(0, 10);
  if (items.length === 0) return null;
  return (
    <section className="container-cosmos mt-20">
      <SectionHeader eyebrow="Spacecraft" title="The spacecraft behind this research"
        description="Missions with the most papers in this corpus. Photos: NASA Image and Video Library (public domain)."
        action={<Link to="/quiz" className="text-sm font-medium text-violet-600 hover:underline">Play the Cosmic Lab puzzles →</Link>} />
      <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-3">
        {items.map(({ m, p }) => (
          <Link key={m.id} to={`/missions/${m.id}`} className="group w-56 shrink-0 snap-start overflow-hidden rounded-2xl bg-white/70 shadow-glass transition hover:-translate-y-1">
            <img src={photoUrl(p)} alt={p.caption} loading="lazy" referrerPolicy="no-referrer" className="h-36 w-full object-cover transition group-hover:scale-105" />
            <div className="p-3">
              <p className="font-semibold text-navy-900">{m.name}</p>
              <p className="text-xs text-navy-500">{m.paper_count.toLocaleString()} papers · photo {p.credit}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function IndiaBanner() {
  return (
    <section className="container-cosmos mb-12">
      <Link to="/india" className="group flex flex-wrap items-center justify-between gap-4 glass p-6 transition hover:border-lavender-300">
        <div className="flex items-center gap-4">
          <IndiaFlag className="h-9 w-[3.25rem] shrink-0" />
          <div>
            <p className="eyebrow">India in space research</p>
            <p className="text-lg font-semibold text-navy-900">Indian institutes, ISRO missions and every paper with an Indian affiliation</p>
          </div>
        </div>
        <span className="rounded-md bg-violet-500 px-5 py-2.5 font-medium text-white group-hover:bg-violet-600">Explore India →</span>
      </Link>
    </section>
  );
}

function Recent() {
  const s = useAsync(() => api.getRecentPapers(4), []);
  return (
    <section className="container-cosmos mt-20">
      <SectionHeader eyebrow="Featured research" title="Recently published"
        action={<Link to="/papers" className="text-sm font-medium text-violet-600 hover:underline">Research explorer →</Link>} />
      <AsyncView state={s}>{(ps) => <div className="grid gap-4 lg:grid-cols-2">{ps.map((p) => <PaperCard key={p.paper_id} paper={p} />)}</div>}</AsyncView>
    </section>
  );
}

export function ExplorePage() {
  return (
    <>
      <Hero />
      <IndiaBanner />
      <Stats />
      <NewThisWeek />
      <Signals />
      <Constellation />
      <Domains />
      <SpacecraftGallery />
      <Global />
      <Recent />
      <section className="container-cosmos mt-20">
        <GlassCard className="flex flex-wrap items-center justify-between gap-4 p-8">
          <div>
            <p className="eyebrow">Research opportunities</p>
            <p className="mt-1 max-w-xl text-lg font-semibold text-navy-900">Find small but growing topic intersections worth a closer human look.</p>
          </div>
          <Link to="/opportunities" className="rounded-md bg-violet-500 px-5 py-2.5 font-medium text-white hover:bg-violet-600">Explore signals</Link>
        </GlassCard>
      </section>
    </>
  );
}
