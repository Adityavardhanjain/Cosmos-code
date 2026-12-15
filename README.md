<h1 align="center">COSMOS</h1>
<p align="center"><b>Space Research Intelligence Platform</b><br/>
Search, map and question space-science research, with every answer traced back to its source.</p>

<p align="center">
  <a href="https://cosmos-code-frontend.vercel.app"><img src="https://img.shields.io/badge/Live_demo-cosmos--code--frontend.vercel.app-111827?style=flat-square&logo=vercel&logoColor=white" alt="Live demo"/></a>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI"/>
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python"/>
</p>

## Why COSMOS

Space research is spread across thousands of papers, missions and institutions. COSMOS makes it something you can explore: find papers by meaning instead of keywords, see how topics, missions and countries connect, spot what is growing, and ask questions that get answers with citations.

## Features

| Feature | What it does |
|---|---|
| **Hybrid semantic search** | Dense embeddings plus TF-IDF, reranked with a transparent score you can inspect |
| **Research Map** | An interactive knowledge graph of topics, missions, countries, methods and organisations (`/map`) |
| **Paper pages** | A connected-knowledge map and three kinds of recommendations: very similar, related, adjacent |
| **Trends** | Research evolution and statistically tested emerging-topic signals (`/trends`) |
| **Research Opportunities** | Topic pairs that are close in meaning but under-explored together (`/opportunities`) |
| **Research Assistant** | Grounded Q&A that may only use retrieved sources, cites them as `[n]`, and says so when evidence is thin (`/assistant`) |
| **Library & export** | Reading list, saved searches, and CSV / BibTeX export |

## Usage

Open the [live demo](https://cosmos-code-frontend.vercel.app) and type a question such as *"How is AI being used in space missions?"*. Results show why each paper matched.
- Click a paper for its summary, connected topics and recommendations; save it to your **Library** or export results as CSV / BibTeX.
- Explore connections on the **Research Map**, rising topics on **Trends**, and under-explored topic pairs on **Opportunities**.
- Ask the **Research Assistant** in plain English, including time questions like "what's new last month?"; every answer cites its sources.

## Run

**Frontend only:**

```
cd frontend
npm install
npm run dev          # http://localhost:5173
```

**Full stack (FastAPI backend):**

```
cd backend
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m uvicorn app.main:app --port 8010
```

```
cd frontend
npm run dev:api      # http://localhost:5174, talks to the API on :8010
```

Backend tests: `cd backend && .venv\Scripts\python -m pytest -q`

## Search (backend)

`backend/app/search/` runs hybrid retrieval with transparent reranking:

1. **Interpret**: map the query to taxonomy topics by embedding similarity plus term overlap.
2. **Retrieve**: take the union of dense top-k (embeddings) and sparse top-k (TF-IDF with a light stemmer).
3. **Rerank**: `overall = 0.5·semantic + 0.2·keyword + 0.2·topic + 0.1·entity`. Each part is returned to the UI.

Embedders (`EMBEDDER=auto|lsa|sentence-transformers`):
- **neural**: sentence-transformers (`pip install -r requirements-ml.txt`, which pulls in PyTorch). With `auto`, it's used when installed.
- **lsa**: TF-IDF plus truncated SVD. It has no heavy dependencies and is the fallback.

The vector index uses FAISS when it's installed and NumPy otherwise.

## Recommendations

`backend/app/recommend.py` (ported to `frontend/src/services/mockRecommend.ts` for demo mode) returns three disjoint groups:

- **Very similar**: shares at least half of the paper's topics, ranked mostly by semantic similarity.
- **Related**: shares a topic or entity but uses a different research method.
- **Adjacent**: no shared topic, but in a topic that often co-occurs with this paper's topics.

Each recommendation reports its semantic, topic, entity and time signals, plus plain-language reasons.

The "In brief" summary on paper pages is extractive (the first sentences of the abstract), so it can't add claims the paper doesn't make.

## Knowledge graph

`backend/app/graph.py` (ported to `frontend/src/services/mockGraph.ts`) links any two entities by the number of papers they share. Entities are domains, topics, countries, missions, technologies, methods and organizations.

`GET /graph/entity/{id}` returns one entity's neighbourhood. IDs look like `topic:computer-vision`, or `root` for the starting view. To avoid an unreadable hairball:

- each kind is capped at its 4 strongest neighbours;
- a domain expands into exactly its own topics;
- the map holds at most 90 nodes.

The Research Map page (`/map`) expands nodes one click at a time. Its side panel has an accessible list of connections, and `?focus=` deep links open the map at a given entity.

## Trends

`backend/app/trends.py` (ported to `frontend/src/services/mockTrends.ts`) splits the years into a recent window (default 3 years) and a baseline.

Topic growth is measured relative to the whole corpus, so only a rising *share* of papers counts as a signal:
- **growth ×** = (topic recent rate ÷ baseline rate) ÷ (corpus recent rate ÷ baseline rate).
- **z** = (recent − expected) ÷ √expected, where "expected" comes from the topic's baseline share (a Poisson approximation).
- **slope** = least-squares papers per year across all years.

Status bands:
- **emerging**: ≥1.5×, z ≥ 2 and at least 5 recent papers
- **growing**: ≥1.15× and z ≥ 1
- **declining**: ≤0.75× and z ≤ −1.5
- **stable**: everything else

The home page's emerging cards use the same method. Entity pages measure growth relative to that entity's own papers.

The page explains this method and its limits: testing many topics at once can produce a few signals by chance, and the last year may be incomplete.

## Research Opportunities

`backend/app/opportunities.py` (ported to `frontend/src/services/mockOpportunities.ts`) scores every pair of topics that each have at least 20 papers. There are four components:

- **closeness**: cosine similarity of the two topics' embedding centroids, computed from papers *outside* their overlap.
- **gap**: how far the overlap falls below what's typical for pairs this close. A regression across all pairs fits `log((overlap+½)/independence)` against closeness; the gap measures the shortfall in residual standard deviations.
- **momentum**: recent growth of the overlap relative to the corpus. It's zero below 3 papers and gets full weight from 8.
- **foundation**: how large the smaller parent topic is.

`score = 0.4·closeness + 0.35·gap + 0.15·momentum + 0.1·foundation`

Two lenses:
- **Under-explored**: the overlap is below typical for its closeness. Pairs with fewer than 3 papers are marked "thin evidence".
- **Growing**: at least 3 papers, rising or newly appearing, and still small.

Every card and the page itself state: *"This is a corpus-derived discovery signal, not a validated research gap."*

## Research Assistant

`POST /ask {question, paper_id?, top_k?}` runs `backend/app/rag/`:

1. **Interpret**: map the question to taxonomy topics.
2. **Retrieve**: hybrid search with reranking.
3. **Gate**: if the best source scores below 35, answer *"The corpus does not contain enough evidence to answer this."*
4. **Generate**: the answer may use only the numbered sources and must cite them as `[n]`.
5. **Verify**: citations to sources that don't exist are removed and reported. An answer left with no valid citation is downgraded to "insufficient evidence". The response reports how many sentences carry a citation.

Answer generators are pluggable (`backend/app/rag/providers.py`, set with `LLM_PROVIDER`):

| Provider | What it does | Setup |
|---|---|---|
| `extractive` (default) | Quotes the best-matching sentences from the retrieved abstracts. No LLM, no cost, can't invent claims. | none |
| `anthropic` | Claude writes the answer from the sources, under strict grounding rules. | `pip install anthropic`, credentials (`ANTHROPIC_API_KEY` or `ant auth login`), optional `LLM_MODEL` (default `claude-opus-5-5`) |

The Anthropic provider turns on the API's server-side refusal fallback: if the request is declined, the API retries on a fallback model it chooses (beta `server-side-fallback-2026-07-01`, `fallbacks="default"`). If the final answer is still a refusal, the assistant reports insufficient evidence.

To add another provider, implement `generate(question, passages) -> str`. The demo frontend (`mockAssistant.ts`) uses the extractive provider in the browser.

## Layout

```
frontend/src/
  types/            production schema (metadata vs NLP-derived fields kept separate)
  services/         DataSource contract + mock / http adapters
  components/       cosmic/, ui/, research/, tables/, charts/
  layouts/          AppShell
  pages/            Explore, Search, Papers, EntityPage (topic/country/mission), IndexPages, ComingSoon
backend/app/
  main.py           FastAPI routes
  schemas.py        Pydantic models
  analytics.py      stats, trends, profiles, facets, paper queries
  search/           embedders, vector index, hybrid engine, text normalisation
  vectors.py        saved/cached/computed embedding selection
  rag/              grounded assistant + answer providers
backend/tests/      API + search tests
```

## Learning guide

A step-by-step course that rebuilds COSMOS from zero lives in [`learning-guide/`](learning-guide/00_START_HERE.md): 22 lessons, from setting up your computer to semantic search, recommendations, the knowledge graph, trends, research opportunities and the grounded assistant, and finally deploying it (including a click-by-click Vercel lesson).

To learn the NLP ideas hands-on, open the companion notebook [`learning-guide/notebooks/NLP_BASICS.ipynb`](learning-guide/notebooks/NLP_BASICS.ipynb).

---

Made by [Palak Jain](https://github.com/palakjain04) · [LinkedIn](https://www.linkedin.com/in/palak-jain-06a75a218)
