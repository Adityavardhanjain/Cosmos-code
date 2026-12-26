import { Link } from "react-router-dom";
import { SkyPainting } from "../components/cosmic/PaintedSky";
import { YearBars } from "../components/charts/YearBars";
import { EmergingTopicCard } from "../components/research/cards";
import { RankedList } from "../components/research/RankedList";
import { EntityPapers } from "../components/tables/EntityPapers";
import { AsyncView, EmptyState, GlassCard, SectionHeader } from "../components/ui/primitives";
import { IndiaFlag } from "../components/ui/IndiaFlag";
import { useAsync } from "../hooks/useAsync";
import { api } from "../services";
import type { EntityProfile, Ranked } from "../types";

/**
 * India in space research: every paper whose author affiliation is in India (country comes from
 * affiliation metadata only), plus a spotlight on Indian missions.
 */

const COUNTRY = "India";

/** Indian missions; `q` is what we search the corpus for. Descriptions are short, well-established facts. */
const MISSIONS = [
  { name: "Chandrayaan", q: "Chandrayaan", match: /chandrayaan/i, icon: "🌕", text: "ISRO's lunar programme: Chandrayaan-1 found evidence of water on the Moon, and Chandrayaan-3 landed near the lunar south pole in 2023." },
  { name: "Mars Orbiter Mission", q: "Mars Orbiter Mission", match: /mars orbiter mission|mangalyaan/i, icon: "🔴", text: "Mangalyaan, India's first interplanetary mission, reached Mars orbit in 2014." },
  { name: "Aditya-L1", q: "Aditya-L1", match: /aditya[- ]?l1/i, icon: "☀️", text: "India's first dedicated solar observatory, studying the Sun from the Sun–Earth L1 point." },
  { name: "AstroSat", q: "AstroSat", match: /astrosat/i, icon: "🔭", text: "India's first multi-wavelength space observatory, launched in 2015." },
  { name: "NISAR", q: "NISAR", match: /\bnisar\b/i, icon: "🛰️", text: "A joint NASA–ISRO radar satellite for mapping Earth's surface changes." },
  { name: "Gaganyaan", q: "Gaganyaan", match: /gaganyaan/i, icon: "🧑‍🚀", text: "ISRO's human spaceflight programme." },
];

const papersHref = (params: Record<string, string>) => `/papers?${new URLSearchParams(params)}`;

function MissionSpotlight() {
  const s = useAsync(() => Promise.all(MISSIONS.map((m) => api.queryPapers({ q: m.q, page_size: 200 }).then((p) => p.items.filter((r) => m.match.test(`${r.paper.title} ${r.paper.abstract}`)).length).catch(() => 0))), []);
  return (
    <section>
      <SectionHeader eyebrow="Indian missions" title="ISRO missions in the research"
        description="Papers in COSMOS that name each mission in their title or abstract, from any country. Counts are for this corpus only." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MISSIONS.map((m, i) => {
          const n = s.status === "ready" ? s.data[i] : null;
          return (
            <GlassCard key={m.name} className="flex flex-col p-5">
              <div className="flex items-center gap-3">
                <span aria-hidden className="grid h-11 w-11 place-items-center rounded-2xl bg-white/80 text-2xl">{m.icon}</span>
                <h3 className="text-lg font-semibold text-navy-900">{m.name}</h3>
              </div>
              <p className="mt-3 flex-1 text-sm text-navy-700">{m.text}</p>
              <p className="mt-4 text-sm">
                {n === null ? <span className="text-navy-500">Counting…</span>
                  : n > 0 ? <Link to={`/search?q=${encodeURIComponent(m.q)}`} className="font-medium text-violet-600 hover:underline">{n.toLocaleString()} {n === 1 ? "paper mentions" : "papers mention"} it →</Link>
                  : <span className="text-navy-500">No papers in this corpus yet</span>}
              </p>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}

function Body({ p }: { p: EntityProfile }) {
  const cross = (other: string) => (r: Ranked) => papersHref({ country: COUNTRY, [other]: r.value });
  const stats: [string, string][] = [
    [p.paper_count.toLocaleString(), "papers with an Indian affiliation"],
    [`${(p.share * 100).toFixed(1)}%`, "of the corpus"],
    [String(p.organization_count), "organizations"],
  ];
  return (
    <>
      <dl className="container-cosmos mt-4 grid gap-3 sm:grid-cols-3">
        {stats.map(([v, l]) => (
          <GlassCard key={l} className="p-5">
            <dt className="sr-only">{l}</dt>
            <dd><span className="font-display text-3xl font-semibold tabular-nums text-navy-900">{v}</span><br /><span className="text-sm text-navy-500">{l}</span></dd>
          </GlassCard>
        ))}
      </dl>

      <div className="container-cosmos mt-16 space-y-16">
        <section>
          <SectionHeader eyebrow="Leading institutes" title="Where Indian space research comes from"
            description="Organizations named in author affiliations, ranked by papers in this corpus." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <RankedList title="Institutes & organizations" items={p.top_organizations} papersHrefFor={cross("organization")} />
            <RankedList title="Main research topics" items={p.top_topics} hrefFor={(r) => `/topics/${r.id}`} papersHrefFor={cross("topic")} />
            <RankedList title="Missions studied" items={p.top_missions} hrefFor={(r) => `/missions/${r.id}`} papersHrefFor={cross("mission")} />
            <RankedList title="Technologies" items={p.top_technologies} papersHrefFor={cross("technology")} />
            <RankedList title="Research methods" items={p.top_methods} papersHrefFor={cross("method")} />
          </div>
        </section>

        <MissionSpotlight />

        <section>
          <SectionHeader eyebrow="Research activity" title="Indian papers over time" description="Publication counts by year within this corpus." />
          <GlassCard className="p-5"><YearBars data={p.yearly} label="India: papers per year" /></GlassCard>
        </section>

        {p.emerging.length > 0 && (
          <section>
            <SectionHeader eyebrow="Emerging research" title="Growing in Indian research"
              description="Topics whose last three years outpace their earlier baseline in this subset. A corpus signal, not a judgement of importance." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{p.emerging.map((s) => <EmergingTopicCard key={s.topic_id} s={s} />)}</div>
          </section>
        )}

        <section>
          <SectionHeader eyebrow="All papers" title="Every Indian paper in COSMOS"
            description="Newest first. Filter, sort or export them in the research explorer." />
          <EntityPapers filter={{ country: [COUNTRY] }} explorerHref={papersHref({ country: COUNTRY })} />
        </section>
      </div>
    </>
  );
}

export function IndiaPage() {
  const s = useAsync(async () => {
    const countries = await api.getCountries();
    const c = countries.find((x) => x.name === COUNTRY);
    return c ? api.getProfile("country", c.id) : null;
  }, []);

  return (
    <>
      <section className="container-cosmos pt-6 sm:pt-10">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0e1b35]">
          <SkyPainting className="absolute inset-0 -z-10" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1528]/85 via-[#0b1528]/50 to-transparent" />
<div className="px-6 pb-20 pt-14 sm:px-12 sm:pb-24 sm:pt-20">
            <nav aria-label="Breadcrumb" className="text-sm text-[#b9c8d6]">
              <Link to="/countries" className="hover:text-[#ffffff]">Countries</Link> <span aria-hidden>/</span> India
            </nav>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-[#f6f0dc] sm:text-6xl">
              <IndiaFlag className="mr-4 h-9 w-[3.25rem] align-[-0.1em]" />India in space research
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[#dbe3ea]">
              Papers by authors at Indian institutes, from ISRO centres to universities, and the missions they study. Country comes from author affiliations, never guessed from the text.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={papersHref({ country: COUNTRY })} className="rounded-md bg-[#e2c860] px-5 py-2.5 font-medium text-[#101c30] hover:bg-[#f0dc8c]">Browse all Indian papers</Link>
              <Link to={`/assistant?q=${encodeURIComponent("What is India researching in space science?")}`} className="rounded-md border border-[#7f9ab4] px-5 py-2.5 font-medium text-[#f6f0dc] hover:border-[#f6f0dc]">Ask the assistant</Link>
            </div>
          </div>
        </div>
      </section>

      <AsyncView state={s} loading="Gathering Indian research…">
        {(p) => p ? <Body p={p} /> : (
          <div className="container-cosmos py-16"><EmptyState title="No papers with an Indian affiliation in this corpus yet." /></div>
        )}
      </AsyncView>
    </>
  );
}
