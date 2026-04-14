# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

"The Silent Curator" — a personal static blog with an "Editorial Scholasticism" design system. Despite the parent folder name "VLOG", this is a **text-only blog** with no video functionality. The site includes: article listing, article detail, category browsing, about page, and an admin/editor for writing articles. All data is hardcoded or stored in `localStorage` — no backend.

## Build Commands

All commands run from `blog/`:

```bash
cd blog
npm run build          # Build both CSS and Pretext JS
npm run build:css      # Compile Tailwind CSS (minified) → css/output.css
npm run dev:css        # Watch & recompile Tailwind CSS on changes
npm run build:pretext  # Bundle Pretext layout engine (esbuild IIFE) → js/pretext-layout.js
```

There are no tests, no linter, and no formatter configured.

## Architecture

**Pure static HTML multi-page app** — no framework, no bundler for the main app. Each page is a standalone HTML file that shares `script.js` and `data.js` via `<script>` tags.

### Key Files in `blog/`

| File | Role |
|------|------|
| `data.js` | Blog post data (6 hardcoded posts in `BLOG_POSTS` array) + helper functions (`getPostById`, `getPostsByCategory`, `searchPosts`, etc.). Merges user-created posts from `localStorage` on load. |
| `script.js` | All page interaction logic — navigation, post rendering, search, pagination, back-to-top. Each HTML page calls the init functions it needs via `DOMContentLoaded`. |
| `admin.html` | Split-pane article editor with live preview using the Pretext layout engine. Saves to `localStorage`. |
| `manage.html` | Article management dashboard — list/filter/delete posts. |
| `src/pretext-layout.js` | ES module source for the Pretext text measurement engine. Built to `js/pretext-layout.js` as IIFE. |
| `css/input.css` | Tailwind v4 input with `@theme` block defining ~50 design tokens. |

### Data Flow

1. `data.js` defines `BLOG_POSTS` globally and merges `localStorage.userBlogPosts` into it
2. Each page's HTML calls init functions from `script.js` on `DOMContentLoaded`
3. `script.js` reads URL params (e.g. `?id=2`) and populates the DOM using `data-field` attributes
4. Admin saves new posts to `localStorage` as JSON

## Design System: Editorial Scholasticism

The design is documented in `stitch/scholar_s_ink/DESIGN.md`. These rules are **mandatory** for any UI change:

- **No rounded corners** — all `border-radius` must be `0px`. No exceptions.
- **No borders or HR lines** — section boundaries use tonal shifts (`surface-container-low` vs `surface`) and whitespace only. If a visual guide is absolutely necessary, use `outline-variant` at 15% opacity.
- **No standard drop shadows** — depth comes from "tonal stacking" (layering different surface colors). Floating elements use ambient shadows: 32-48px blur, 4-6% opacity, tinted with `on-surface` (#2d3435).
- **Typography hierarchy** — Noto Serif SC for headlines, Work Sans for body/labels. Headlines significantly larger than body to create editorial hierarchy.
- **Color palette** — desaturated charcoal: Surface `#f9f9f9`, On-Surface `#2d3435`, Primary `#5f5e5e`. No bright accents; use weight changes or `primary-container` background shifts for emphasis.
- **Glass overlays** — navigation overlays use `surface-container-lowest` + 20px `backdrop-blur`.

## Tailwind v4 Setup

Uses Tailwind CSS v4 (not v3). Configuration is done via `@theme` in `css/input.css`, not a `tailwind.config.js`. The `@import "tailwindcss"` syntax replaces the old `@tailwind` directives. Custom prose styles for article content are defined directly in `input.css`.

## Known Issues (from EVALUATION_REPORT.md)

The project has a comprehensive evaluation at `EVALUATION_REPORT.md` (dated 2026-04-14). Key P0 issues:
- `post.html?id=X` routing — the `id` parameter is used in `script.js` to look up posts from `data.js`, but only works for posts that exist in the `BLOG_POSTS` array
- Article data is hardcoded — the "24 articles" category counts in HTML are fake; real counts come from `getCategoryStats()`
- No real search — `searchPosts()` searches the in-memory `BLOG_POSTS` array, which only includes the 6 hardcoded posts plus localStorage user posts

## Directory Map

- `blog/` — the live application
- `stitch/` — design iteration mockups (8 versions, each with `screen.png` + `code.html`), not part of the build
