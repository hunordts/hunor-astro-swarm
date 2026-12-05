# hunor-astro-swarm

Simple **Astro backbone template** for a headless marketing site, inspired by the structure of [swarmdigital.io](https://www.swarmdigital.io/) but intentionally much smaller.

This repo is meant to be a clean starting point ("template 101"):
- static-first Astro site
- small page/layout/component structure
- local content adapter that can be swapped for a real headless CMS/API later
- minimal styling (no UI framework, no heavy dependencies)

> Not a pixel clone. The goal is a practical backbone you can extend into a real headless site.

## What’s included

- **Pages**
  - `src/pages/index.astro` — home page (hero, proof points, services, work placeholders, FAQ, CTA)
  - `src/pages/services/[slug].astro` — dynamic service detail pages (static-generated from data)
  - `src/pages/contact.astro` — simple contact page (form is not wired to a backend)
  - `src/pages/404.astro` — not found page
- **Layout & components**
  - `src/layouts/BaseLayout.astro` — HTML shell, meta/OG tags, header/footer
  - `src/components/Header.astro`, `src/components/Footer.astro`
- **Content layer (headless-ready)**
  - `src/data/site.ts` — local content/data (the only place with hardcoded content today)
  - `src/lib/content.ts` — content adapter used by pages/components (swap this to CMS/API later)
- **Styling/assets**
  - `src/styles/global.css` — small global stylesheet
  - `public/favicon.svg`, `public/og-default.svg`, `public/robots.txt`

## Tech

- [Astro](https://astro.build/) (static output)
- TypeScript (Astro strict TS config)
- No CMS/client framework added yet (by design)

## Local setup

### Option A: Docker (recommended for consistent local testing)

Prerequisites:
- Docker Engine / Docker Desktop with Docker Compose

Run:

```bash
docker compose up --build
```

Then open `http://localhost:4321`.

Notes:
- The compose setup mounts the project into the container for live editing.
- Container `node_modules` are kept inside Docker (avoids Windows/macOS/Linux host conflicts).
- The Astro dev toolbar ("toolbox") is available in dev mode (`astro dev`) for inspecting the app and running built-in audits. It is not included in production builds.
- Stop with `Ctrl+C`, or run `docker compose down`.

### Option B: Node.js (direct)

Prerequisites:

- **Node.js >= 18.17.1** (Astro 4 requirement). Recommended: Node 18.20+ / 20+.
- npm (comes with Node)

If you use `nvm`:

```bash
nvm use
```

(`.nvmrc` is included.)

Install and run:

```bash
npm install
npm run dev
```

Astro dev server will print the local URL (typically `http://localhost:4321`).

Build / preview:

```bash
npm run build
npm run preview
```

Type/content checks (optional):

```bash
npm run check
```

## Environment variables

Copy the example file if you need env vars:

```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

Current vars (see `.env.example` / `src/env.d.ts`):

- `PUBLIC_SITE_NAME` — site name (public)
- `PUBLIC_SITE_URL` — site URL (public)
- `CMS_API_URL` — optional, for future headless source
- `CMS_API_TOKEN` — optional, for future headless source (keep secret; server-only usage)

Only `PUBLIC_*` variables are safe to expose to client-side code in Astro.

## Headless CMS / API: how to connect it

The template is structured so pages do **not** import content directly from a CMS.

1. **Keep page templates stable** — pages call `src/lib/content.ts`.
2. **Replace adapter functions** in `src/lib/content.ts` (`getSite`, `getServices`, `getFaqs`, etc.) with fetch/SDK calls.
3. **Map CMS responses** to the existing shapes (or update types in `src/data/site.ts` / adapter and then the components).
4. **Add secrets** to `.env` (never commit `.env`).

Example direction (pseudo-code):

```ts
export async function getServices() {
  const res = await fetch(`${import.meta.env.CMS_API_URL}/services`, {
    headers: { Authorization: `Bearer ${import.meta.env.CMS_API_TOKEN}` }
  });
  if (!res.ok) throw new Error("Failed to load services");
  return await res.json();
}
```

For a CMS with rich content, consider:
- Astro Content Collections for local/MDX content
- a remote loader / API fetch for headless CMS content
- rendering rich text/blocks with dedicated components

## Project structure

```text
/
├── public/                 # static files (copied as-is)
├── src/
│   ├── components/         # small reusable UI components
│   ├── data/               # local content/data (temporary source of truth)
│   ├── layouts/            # page shells
│   ├── lib/                # content adapter / helpers (CMS swap point)
│   ├── pages/              # file-based routes
│   └── styles/             # global CSS
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── .env.example
```

## Critical information for future AI development

This section is intentionally explicit so future agents can work safely and quickly.

### Core conventions

- **Content access goes through `src/lib/content.ts` only.**
  - Do not fetch CMS data directly inside pages/components (except rare one-off cases).
  - This keeps the headless migration contained.
- **`src/data/site.ts` is the current content source of truth.**
  - When adding a field, update: data shape/type -> adapter return type -> component/page usage.
- **Keep the template simple.** Avoid adding UI frameworks, animation libraries, or complex build tooling unless requested.
- **Static-first by default.** `astro.config.mjs` uses `output: "static"`. Only switch to server/hybrid if a feature truly needs it (and then add an adapter).
- **Styling is plain CSS** in `src/styles/global.css` with CSS variables. Reuse existing classes/tokens before adding new ones.

### Routing/content model

- Home is a single-page marketing layout with section anchors (`#services`, `#work`, `#faq`).
- Services are data-driven and statically generated via `src/pages/services/[slug].astro` + `getStaticPaths()`.
- When moving to a CMS, preserve slugs (or add redirects) to avoid breaking URLs.

### Where to make common changes

- **Site name/tagline/nav/CTA:** `src/data/site.ts` (`site`)
- **Service content:** `src/data/site.ts` (`services`)
- **FAQ/proof/work items:** `src/data/site.ts`
- **SEO/meta defaults:** `src/layouts/BaseLayout.astro`
- **Global styles/design tokens:** `src/styles/global.css`
- **Headless integration point:** `src/lib/content.ts`
- **Env var types:** `src/env.d.ts`

### Safe extension checklist (for future work)

1. Define/update content shape (type) first.
2. Update local data (`src/data/site.ts`) to match.
3. Expose it via `src/lib/content.ts`.
4. Render it in a page/component.
5. Run `npm run check` and `npm run build`.
6. If adding env vars, update `.env.example` and `src/env.d.ts`.

### Known MVP gaps / next steps

- No real CMS integration yet (local data only).
- Contact form has no backend (`action="#"` placeholder).
- No sitemap integration package (only static `robots.txt` placeholder URL).
- No blog/case-study content collection yet.
- No tests/linting setup (keep minimal until needed).
- Brand/design is a neutral placeholder — replace with real brand tokens/assets.

## Deployment notes

This is a static Astro site (`dist/` output). It can be deployed to any static host (Netlify, Vercel static, Cloudflare Pages, GitHub Pages, etc.).

Before deploying:
- set `site` in `astro.config.mjs` to the real production URL
- update `public/robots.txt` sitemap URL (or add Astro sitemap integration)
- wire the contact form to a real endpoint/service

## License

No license specified yet. Add one before public distribution if needed.
