# space-sheep

Personal site with essays and project write-ups. Posts are Markdown files in
`content/`, rendered to static HTML at build time with Next.js static export
and deployed to GitHub Pages.

## Writing a post

Add a `.md` file to `content/essays/` or `content/projects/` with the
required frontmatter:

```yaml
---
title: "Post title"
date: 2026-07-12
description: "One-line summary shown in listings."
---
```

The filename (minus `.md`) becomes the URL slug. Commit and push to `main` —
the GitHub Actions workflow builds and deploys automatically.

## Development

```
npm run dev          # dev server
npm run build        # static export into out/
npm run lint         # ESLint
npm run format       # Prettier
```

See `CLAUDE.md` for architecture and conventions.
