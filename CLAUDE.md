@AGENTS.md

# space-sheep

A personal site with two content domains: **essays** (posts on varied topics) and **projects** (posts about projects the author is working on or has built). Posts are Markdown files stored in this repository, rendered to static HTML at build time, and hosted on GitHub Pages. There is no backend, no database, and no runtime server — the deployed artifact is purely static files.

## Tech stack

- Next.js 16 (App Router) with static export (`output: 'export'`)
- TypeScript (strict)
- React 19
- Tailwind CSS v4
- npm, Node 22

## Architecture

The app is organized around the two content domains, each with its own routes and colocated components:

```
src/app/
├── essays/
│   ├── components/          # essay-specific components (not routable — no page.tsx)
│   ├── [slug]/
│   │   └── page.tsx         # one essay, statically generated via generateStaticParams
│   └── page.tsx             # /essays — listing
├── projects/
│   ├── components/
│   ├── [slug]/
│   │   └── page.tsx         # /projects/<slug>
│   └── page.tsx             # /projects — listing
├── fonts.ts
├── globals.css
├── layout.tsx
└── page.tsx                 # / — landing page, links into both domains
src/components/              # components shared across domains
src/lib/                     # content layer
content/
├── essays/                  # one .md file per essay
└── projects/                # one .md file per project post
```

- **Content layer** (`src/lib/`): reads and parses `.md` files from `content/` at build time. One shared module parameterized by domain (essays/projects), not two copies. All filesystem access lives here — pages never touch `fs` directly.
- **Presentation layer** (`src/app/`): App Router pages/layouts that consume the content layer. Dynamic routes are enumerated with `generateStaticParams`. Components used by a single domain live in that domain's `components/` folder; anything shared moves to `src/components/`.
- **Content** (`content/<domain>/`): one `.md` file per post with YAML frontmatter. Adding a post is a git commit — no code changes required.

### Frontmatter schema

Both domains use the same minimal schema. All fields are required; the build fails on a post that is missing any of them:

```yaml
---
title: string
date: YYYY-MM-DD
description: string
---
```

Domain-specific fields may be added later only when a real need appears.

### Hard constraint: static export

Everything must work under `output: 'export'`. This means:

- No Server Actions, Route Handlers with dynamic behavior, middleware, ISR, or anything requiring a Node server at runtime.
- `next/image` requires `images.unoptimized: true`.
- All dynamic route params must be known at build time via `generateStaticParams`.

## Commands

- `npm run dev` — dev server
- `npm run build` — production build + static export (output in `out/`)
- `npm run lint` — ESLint
- `npm run format` / `npm run format:check` — Prettier

## Code practices

- TypeScript strict mode; no `any`.
- **Functional paradigm**: pure functions and composition over classes and mutation. No classes.
- **Single Responsibility Principle** applies at every granularity — a file, function, or component should have exactly ONE reason to change. Split things that accumulate a second reason.
- **Avoid nullable/undefined** in signatures and data models. Prefer making invalid states unrepresentable (discriminated unions, defaults, narrowing at the boundary). In the content layer, fail the build on invalid input rather than propagate `undefined`.
- **State sharing**: prop drilling is fine up to ~3 layers; beyond that, use React Context.
- **No code comments** — code must make its intent clear through naming and structure. If a comment feels necessary, restructure instead.
- ESLint (`eslint-config-next`) + Prettier. Formatting is Prettier's job — don't hand-format.
- No test suite, by decision: solo project, no sensitive data, small surface. Don't add testing infrastructure.
- Trunk-based development: small, focused commits directly on `main`. `main` must always build.
- Deploy is CI-driven: GitHub Actions builds and publishes to GitHub Pages on push to `main`.

## Markdown pipeline

`gray-matter` extracts frontmatter (`src/lib/frontmatter.ts`); `unified` + `remark-parse` + `remark-gfm` + `remark-rehype` + `rehype-stringify` render markdown to HTML at build time (`src/lib/markdown.ts`). Rendered HTML is styled with `@tailwindcss/typography` (`prose` classes).

## Deployment

The site is a GitHub Pages **user page** served at the root of `https://heitorhellou.github.io/`. No `basePath` is needed; all URLs are root-relative. `trailingSlash: true` makes every route export as `<route>/index.html`, which static hosts serve without rewrites. The workflow in `.github/workflows/deploy.yml` checks formatting, lints, builds, and publishes `out/` to Pages on every push to `main`.

One-time setup still pending (manual, in GitHub repo settings): rename the repo from `space-sheep` to `HeitorHellou.github.io`, and set Pages "Source" to "GitHub Actions".
