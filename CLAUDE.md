# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

"The Silent Curator" — a **personal sharing blog** (个人分享博客) with an "Editorial Scholasticism" design system. Despite the parent folder name "VLOG", this is a **text-only blog** with no video functionality. The site includes: article listing, article detail, category browsing, about page, and an admin/editor for writing articles. All data is hardcoded or stored in `localStorage` — no backend.

The editor (`admin.html`) and dashboard (`manage.html`) are owner tools and are **not linked** from the public navigation; they carry `noindex`. The only public entrance is a small lock button in the footer of every public page, which opens a passcode dialog; the same dialog also guards direct visits to the owner pages (`sessionStorage.ownerOk` marks an unlocked tab, and the lock button in their nav clears it). This is a courtesy lock, not security: the check runs in the visitor's browser against `OWNER_ACCESS` in `script.js` (SHA-256 of salt + password — never store the plain password), so anyone technical can bypass it. It does not need to be stronger, because these pages write nothing but the visitor's own `localStorage`. Publishing still requires a push to the repo. To change the passcode, recompute the hash and update `OWNER_ACCESS`.

**Content positioning:** everyday-life sharing written in first person, in five categories — 生活随笔 (life essays), 旅行手记 (travel notes), 人间食味 (food), 读书观影 (books & films), 短篇故事 (short fiction). The site owner explicitly moved away from a tech/design/dev-blog tone, so keep new sample content non-technical and in this voice. The author name ("陈默"), avatar, bio and contact links are placeholders for the owner to replace.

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

Source files are checked out with **CRLF** line endings (`core.autocrlf=true`); keep CRLF when rewriting a file so diffs stay limited to the lines that actually changed.

## Architecture

**Pure static HTML multi-page app** — no framework, no bundler for the main app. Each page is a standalone HTML file that shares `script.js` and `data.js` via `<script>` tags.

### Key Files in `blog/`

| File | Role |
|------|------|
| `data.js` | Blog post data (9 hardcoded posts in `BLOG_POSTS` array) + helper functions (`getPostById`, `getPostsByCategory`, `searchPosts`, etc.). Merges user-created posts from `localStorage` on load. |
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

### Content Is Duplicated — Keep It in Sync

Each built-in post exists in three places:

1. `data.js` — the source of truth (`BLOG_POSTS`: metadata + full `content` HTML)
2. `post.html` — every post is pre-rendered as `<article class="post-instance" id="post-N">` for SEO; `script.js` shows the one matching `?id=N`
3. `index.html` — post 1 is the hand-written featured card; every other post is a "最新文章" card

Editing a title / excerpt / date in `data.js` therefore requires the same edit in `post.html` and `index.html`.

`BLOG_POSTS` is ordered newest-first and list pages render in that order. Ids are stable strings and do not have to follow it (id `'7'` sits above id `'1'`); never renumber a published id, since `post.html?id=` URLs depend on it.

Category names must match **exactly** (string equality) across: `category` in `data.js`, the `data-category` cards in `categories.html`, the `?cat=` links in `index.html` / `about.html`, and the `<select id="categoryInput">` options in `admin.html`.

## Design System: Minimal Gallery (极简画廊风)

The visual direction has been updated from the earlier 0px Editorial Scholasticism prototype to a clean **Minimal Gallery** system:

- **Pure neutral palette** — Light mode uses pure white (`#ffffff`) surface, `#f5f6f8` soft container, `#111111` primary ink, `#717680` muted copy, and `#eceef2` hairline borders. Dark mode uses pure minimal noir (`#09090b` surface, `#141417` container, `#fafafa` ink, `#222227` hairlines) without muddy warm or tinted greys.
- **Gallery image framing** — Photos are displayed in full color (no forced `grayscale`) inside `.gallery-img-wrap` containers with `18px` rounded corners and a subtle hover scale (`1.03`).
- **Rounded surfaces & pills** — Cards use `rounded-2xl` with subtle `1px` `border-outline-variant`; tags, search inputs, and primary action buttons use `rounded-full`.
- **Typography** — `Inter` + `Noto Sans SC` for clean modern UI and body reading (`line-height: 1.95`), with `Noto Serif SC` kept available for optional literary accents.
- **Glass navigation** — Compact `h-16` sticky header using `bg-surface/85` + `backdrop-blur-md` + `border-b border-outline-variant`.

## Tailwind v4 Setup

Uses Tailwind CSS v4 (not v3). Configuration is done via `@theme` in `css/input.css`, not a `tailwind.config.js`. The `@import "tailwindcss"` syntax replaces the old `@tailwind` directives. Custom prose styles for article content are defined directly in `input.css`.

Build output (`css/output.css`, `js/pretext-layout.js`) is gitignored and produced by `npm run build` — locally before previewing, and in CI by `.github/workflows/deploy.yml`.

## Known Issues

- Only the 9 built-in posts are pre-rendered in `post.html`. User posts (in `localStorage`, or exported into `data.js`) render through the JS fallback `#post-dynamic`, so their content is not in the static HTML for crawlers.
- "导出到 data.js" in `manage.html` only copies the post object to the clipboard; it does not update `post.html` / `index.html`.
- `EVALUATION_REPORT.md` (dated 2026-04-14) is a historical audit — most of its P0 items (routing, search, Tailwind build, dark mode) have since been fixed.

## Directory Map

- `blog/` — the live application
- `stitch/` — design iteration mockups (8 versions, each with `screen.png` + `code.html`), not part of the build
