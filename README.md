# omerharmankaya.com

My personal site. A landing page, a works index, and one page per project.

**Live:** [omerharmankaya.com](https://www.omerharmankaya.com)

Two of the project pages are wired directly to the running systems they describe:

- **EPİAŞ LoadCast** (`src/components/demos/EpiasLiveEmbed.jsx`) — the electricity demand chart and accuracy table fetch live from `loadcast.omerharmankaya.com/api/embed/*`, comparing the model's current hourly forecast against actual consumption.
- **RAG Assistant** (`src/components/demos/RagLiveWidget.jsx`) — posts questions through a Vercel serverless function (`api/vera-qa.ts`) that attaches a shared secret and forwards requests to the local RAG backend so the browser never holds the credential.

The site is bilingual (Turkish / English); `LangContext` updates `document.documentElement.lang` and persists the selection in `localStorage`.

## Stack

Single-page React + Vite application deployed on Vercel, with self-hosted typography (`STIX Two Text`, `Instrument Sans`, `IBM Plex Mono`) and lazy-loaded Recharts for the live EPİAŞ embed.

```
index.html                 SPA entry & Open Graph metadata
src/
  App.jsx                  client router (/ , /works , /project-*)
  context/LangContext.jsx  bilingual TR / EN state
  data/                    bilingual copy & photographic/project media
  components/              Bauhaus left rail, SVG posters, dither sphere, live demos
  pages/                   HomePage, WorksPage, ProjectDetailPage, NotFoundPage
  styles/                  design tokens, layout shell, component styles
public/
  roomerang-app/           standalone embedded Roomerang prototype
  favicon.png, og-image.png, robots.txt, sitemap.xml
api/
  vera-qa.ts               serverless proxy to the RAG backend
vercel.json                SPA rewrites, /api & /roomerang-app preservation, cache headers
```

## Development

```bash
npm install
npm run dev       # Vite dev server, proxies /api/vera-qa to the RAG backend
npm run build     # production bundle into dist/
npm run preview   # local preview of dist/
```

The RAG Q&A widget uses two environment variables on Vercel (and `.env.local` in development); without them the rest of the site runs normally and only the live Q&A widget is unavailable.

| Variable | Description |
|---|---|
| `VERA_QA_BACKEND_URL` | RAG backend endpoint |
| `VERA_QA_SHARED_SECRET` | Sent as `X-Vera-QA-Secret` |

## Licence

The code is here to be read. The written content, photographs, and CV are mine — please don't reuse them as your own.
