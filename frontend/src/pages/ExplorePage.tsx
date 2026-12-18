import { Link } from "react-router-dom";
import { DomainArt } from "../components/cosmic/Illustrations";
import { OrbitalDecoration } from "../components/cosmic/OrbitalDecoration";
import { CountryTable } from "../components/research/CountryTable";
import { EmergingTopicCard, PaperCard } from "../components/research/cards";
import { TopicConstellation } from "../components/research/TopicConstellation";
import { SearchBar } from "../components/ui/SearchBar";
import { AsyncView, GlassCard, SectionHeader, StatCard } from "../components/ui/primitives";
import { photoFor, photoUrl } from "../lib/spacecraftPhotos";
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

const HERO_IMG = "https://images-assets.nasa.gov/image/carina_nebula/carina_nebula~large.jpg";

function Hero() {
  return (
    <section className="container-cosmos pt-6 sm:pt-10">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#0b0820] shadow-glass">
        <img src={HERO_IMG} alt="The Cosmic Cliffs of the Carina Nebula, photographed by the James Webb Space Telescope"
          fetchPriority="high" referrerPolicy="no-referrer"
          className="absolute inset-0 -z-10 h-full w-full scale-105 object-cover object-[50%_35%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0820]/90 via-[#0b0820]/55 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#0b0820]/80 to-transparent" />
        <div className="px-6 pb-12 pt-16 sm:px-12 sm:pb-16 sm:pt-24 lg:pt-32">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.25em] text-[#d9cffc]">Space Research Intelligence</p>
          <h1 className="mt-3 max-w-3xl animate-rise text-4xl font-bold leading-[1.05] text-[#ffffff] sm:text-6xl">
            Explore humanity's knowledge <span className="bg-gradient-to-r from-[#d9cffc] to-[#ffd1dc] bg-clip-text text-transparent">beyond Earth.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[#ffffff]/80">
            Research papers transformed into an interactive map of space science, spacecraft technology and discovery.
          </p>
          <div className="mt-8 max-w-2xl"><SearchBar /></div>
          <div className="mt-4 flex max-w-3xl flex-wrap gap-2" aria-label="Example questions">
            {EXAMPLES.map((q) => (
              <Link key={q} to={`/search?q=${encodeURIComponent(q)}`}
                className="rounded-full border border-[#ffffff]/25 bg-[#ffffff]/10 px-3 py-1.5 text-sm text-[#ffffff] backdrop-blur transition hover:bg-[#ffffff]/20">
                {q}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex max-w-3xl flex-wrap items-center gap-2" aria-label="Ask the research assistant">
            <span className="text-sm font-medium text-[#ffffff]/70">Ask the assistant:</span>
            {ASK.map((q) => (
              <Link key={q} to={`/assistant?q=${encodeURIComponent(q)}`}
                className="rounded-full bg-[#e4dcff] px-3 py-1.5 text-sm text-[#1b1740] transition hover:bg-[#ffffff]">
                {q}
              </Link>
            ))}
          </div>
          <a href="https://images.nasa.gov/details/carina_nebula" target="_blank" rel="noreferrer"
            className="mt-10 inline-block text-xs text-[#ffffff]/60 hover:text-[#ffffff]">
            Cosmic Cliffs, Carina Nebula · NASA, ESA, CSA, STScI (James Webb Space Telescope)
          </a>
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
                Papers updated <span className="font-medium text-navy-700">{fmtDate(st.updated_at)}</span> from OpenAlex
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
        description="Papers published in the last 30 days that the latest update brought in. OpenAlex adds papers with some delay, so the newest weeks fill in over time."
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
      <Link to="/india" className="group flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#ffe2c6]/80 via-white/70 to-[#d6f5dd]/80 p-6 shadow-glass transition hover:-translate-y-0.5">
        <div className="flex items-center gap-4">
          <span aria-hidden className="text-4xl">🇮🇳</span>
          <div>
            <p className="eyebrow">New · India in space research</p>
            <p className="text-lg font-semibold text-navy-900">Indian institutes, ISRO missions and every paper with an Indian affiliation</p>
          </div>
        </div>
        <span className="rounded-full bg-violet-500 px-5 py-2.5 font-medium text-white group-hover:bg-violet-600">Explore India →</span>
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
      <div className="mt-12" />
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
        <GlassCard className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-lavender-100/80 to-mint-100/80 p-8">
          <div>
            <p className="eyebrow">Research opportunities</p>
            <p className="mt-1 max-w-xl text-lg font-semibold text-navy-900">Find small but growing topic intersections worth a closer human look.</p>
          </div>
          <Link to="/opportunities" className="rounded-full bg-violet-500 px-5 py-2.5 font-medium text-white hover:bg-violet-600">Explore signals</Link>
        </GlassCard>
      </section>
    </>
  );
}
