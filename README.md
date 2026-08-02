# Atlas

> A portfolio that sounds like you, not your last intern.

Atlas is an AI-powered portfolio builder that turns a plain-language description of your work into a published, multi-page portfolio website in minutes. Describe your background in a chat-style builder, and Atlas drafts the copy, designs the layout, generates context-aware imagery, and produces a complete HTML site you can export or publish to a shareable URL.

Built for designers, engineers, writers, and consultants who have strong work but lack the time, design skill, or copywriting bandwidth to present that work compellingly.

---

## Table of Contents

- [What Atlas actually is](#what-atlas-actually-is)
- [Why use Atlas](#why-use-atlas)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Environment Variables](#environment-variables)
- [How It Works](#how-it-works)
- [Use Cases](#use-cases)
- [AI Integration](#ai-integration)
- [Branding & Assets](#branding--assets)
- [Roadmap](#roadmap)
- [License](#license)

---

## What Atlas actually is

Atlas is a **full-stack Next.js 16 application** with three primary surfaces:

1. **Landing page (`/`)** — A marketing site that explains the product, showcases example portfolios, and routes visitors into the builder.
2. **Builder (`/builder`)** — A chat-driven editor where users describe their work, refine the AI-generated draft inline, pick a template and theme, and export or publish.
3. **Published portfolio viewer (`/p/[slug]`)** — A read-only rendering of a saved portfolio at a shareable URL.

Under the hood, Atlas uses an LLM (via `z-ai-web-dev-sdk`) to draft portfolio copy from a user's plain-language prompt, a custom parser to structure that draft into typed data, a Zustand store with undo/redo history to manage editing state, and a Prisma + SQLite database to persist portfolios.

## Why use Atlas

A Google Doc or generic template undermines the credibility of the actual projects. Atlas exists to close the gap between **doing good work** and **being perceived as someone who does good work** — replacing weeks of tweaking in Figma or WordPress with a guided conversation that produces editorial-quality case studies, SEO-ready metadata, and accessible, responsive pages.

The platform is opinionated: it favors editorial typography, restrained motion, and copy that sounds like a real person wrote it. It does not try to be a generic website builder. It builds one thing — portfolios — and tries to build them better than anything else.

---

## Features

### Builder experience
- **Chat-style AI drafting** — Describe your work in plain language; Atlas drafts the entire portfolio.
- **Inline editing** — Click any text in the preview to edit it directly; AI rewrite is one keystroke away.
- **Undo / redo history** — Full history stack with `Cmd/Ctrl+Z` and `Cmd/Ctrl+Shift+Z` support.
- **Autosave** — Drafts persist to SQLite as you work; resume on refresh.
- **Guided onboarding** — A short modal walks first-time users through the flow.
- **Import from text** — Paste a resume, LinkedIn export, or existing bio; Atlas parses it into structured fields.
- **Command palette** — `Cmd/Ctrl+K` opens a palette for quick navigation and actions.

### Portfolio output
- **Multi-page architecture** — Home, Work index, individual Case Study, About, and Contact pages with client-side routing.
- **Rich case studies** — Each project includes problem, role, timeline, process, approach, key decisions, gallery, metrics, outcome, and reflection.
- **11 custom section types** — Experience timeline, skills matrix, currently building, writing, side projects, awards, speaking, press, education, and custom.
- **Template system** — Editorial, Grid, Minimal, Brutalist, Magazine, Portfolio Classic, Startup Landing, Photographer Gallery, Developer Terminal, Writer Minimal.
- **Theme system** — Vermillion (default), Ink, Indigo, Teal, Rose — each with light/dark variants.
- **Tone presets** — Confident, Conversational, Technical, Witty, Minimal — adjusts AI copy style.
- **Hero styles** — Multiple hero layout variants (typographic, image-led, statement).
- **Font pairs** — Curated pairings (serif + sans, mono + sans, etc.).
- **Density controls** — Compact, comfortable, spacious.

### Export & publishing
- **One-click HTML export** — Downloads a complete standalone SPA with hash routing, all pages, SEO meta, JSON-LD, sitemap, contact form, print styles, and accessibility attributes baked in.
- **Publish to URL** — Get a shareable `/p/your-slug` link on the live domain.
- **OG image generator** — Generates a branded social card per portfolio.
- **Sitemap & robots** — SEO-ready output on export.

### Landing page
- **Editorial design system** — Instrument Serif + Inter + JetBrains Mono, vermillion `#FF5C39` accent.
- **CSS-based motion** — Custom lightweight motion shim (no framer-motion dependency) for memory-safe animations.
- **Custom cursor**, **magnetic buttons**, **scroll progress**, **boot loader**.
- **Animated SVG social icons** in the footer.
- **Sections** — Hero, Capabilities, Process, Showcase Gallery, Pricing, FAQ, Comparison, Manifesto, Testimonials.

### Technical depth
- **Skill suggestions** — AI suggests relevant skills based on the user's description.
- **AI rewrite** — Select any text and have the AI rewrite it in a different tone.
- **Context-aware image generation** — SVG generator with 8 domain patterns (design, engineering, fintech, health, education, media, commerce, generic).
- **Version history** — Track changes across editing sessions.
- **Analytics pill** — Lightweight telemetry on the landing page.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack, React 19) |
| Language | **TypeScript** |
| Styling | **Tailwind CSS 4** + CSS variables |
| UI components | **shadcn/ui** + **Radix UI** primitives |
| State | **Zustand** (with undo/redo middleware) |
| Database | **Prisma ORM** + **SQLite** |
| AI | **z-ai-web-dev-sdk** (chat, vision, image generation) |
| Fonts | Instrument Serif, Inter, JetBrains Mono (via `next/font/google`) |
| Motion | Custom CSS-based shim (`src/components/atlas/motion.tsx`) |
| Drag & drop | `@dnd-kit/core`, `@dnd-kit/sortable` |
| Icons | `lucide-react` |
| Markdown editor | `@mdxeditor/editor` |

> **Note on motion:** framer-motion was removed due to memory constraints in the sandbox. A lightweight CSS-based shim (`motion.tsx`) provides the same API surface (`motion.div`, `Reveal`, `AnimatePresence`) without the runtime cost.

---

## Project Structure

```
Atlas/
├── public/                          # Static assets
│   ├── logo.svg                     # 32px primary mark
│   ├── logo-mark.svg                # 64px squircle mark
│   ├── logo-horizontal.svg          # Mark + "Atlas" wordmark (light bg)
│   ├── logo-horizontal-dark.svg     # Mark + "Atlas" wordmark (dark bg)
│   ├── logo-white.svg               # Monochrome white mark
│   ├── og-image.png                 # 1200×630 social card
│   ├── favicon.ico                  # Multi-size ICO (16/32/48)
│   ├── manifest.json                # PWA manifest
│   └── icons/                       # PNG icons (16/32/192/512/maskable)
├── scripts/
│   └── generate-atlas-icons.py      # Regenerates all brand assets from SVG sources
├── prisma/
│   └── schema.prisma                # Portfolio model (~30 fields)
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout, metadata, icons, manifest
│   │   ├── page.tsx                 # Landing page
│   │   ├── globals.css              # Design tokens, base styles
│   │   ├── icon.svg                 # Next.js auto-detected favicon
│   │   ├── apple-icon.png           # Next.js auto-detected apple-touch icon
│   │   ├── builder/
│   │   │   └── page.tsx             # Builder route
│   │   ├── p/[slug]/
│   │   │   └── page.tsx             # Published portfolio viewer
│   │   └── api/atlas/
│   │       ├── chat/route.ts        # AI drafting endpoint
│   │       ├── rewrite/route.ts     # AI rewrite endpoint
│   │       ├── import/route.ts      # Text import + parse endpoint
│   │       ├── image/route.ts       # Context-aware SVG image generator
│   │       ├── suggest-skills/route.ts
│   │       ├── publish/route.ts
│   │       └── portfolios/          # CRUD endpoints
│   ├── components/
│   │   ├── ui/                      # shadcn/ui primitives
│   │   └── atlas/                   # 39 Atlas-specific components
│   │       ├── builder-ui.tsx       # Full builder interface
│   │       ├── multi-page-preview.tsx
│   │       ├── export-button.tsx    # Generates standalone HTML SPA
│   │       ├── motion.tsx           # CSS-based motion shim
│   │       ├── hero-scene.tsx       # CSS-based hero (replaces WebGL)
│   │       ├── navbar.tsx
│   │       ├── footer.tsx
│   │       ├── guided-onboarding.tsx
│   │       ├── command-palette.tsx
│   │       ├── og-image-generator.tsx
│   │       └── ... (29 more)
│   ├── store/
│   │   └── portfolio-store.ts       # Zustand store with undo/redo
│   ├── lib/atlas/
│   │   ├── types.ts                 # All TypeScript types + constants
│   │   └── parse-portfolio.ts       # AI response parser
│   └── hooks/                       # React hooks
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js 18+** (Node 20 recommended)
- **npm** or **bun**
- A valid `z-ai-web-dev-sdk` configuration (the SDK is pre-installed; no API key needed in supported environments)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/abdullahrahmani347/Atlas.git
cd Atlas

# 2. Install dependencies
npm install
# or: bun install

# 3. Set up the database
cp .env.example .env   # then edit .env if needed
npx prisma generate
npx prisma db push

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page. Navigate to [http://localhost:3000/builder](http://localhost:3000/builder) to open the builder.

### Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="file:./dev.db"
```

That's the only required variable. The `z-ai-web-dev-sdk` reads its configuration from the environment automatically.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server with Turbopack on port 3000 |
| `npm run build` | Production build (outputs to `.next/standalone`) |
| `npm run start` | Start the production server (requires build first) |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push schema changes to SQLite |
| `npm run db:generate` | Regenerate the Prisma client |
| `npm run db:migrate` | Create and apply a migration |
| `npm run db:reset` | Reset the database (destructive) |

---

## How It Works

### The drafting flow

1. **User lands on `/builder`** and is greeted by a guided onboarding modal.
2. **User describes their work** in the chat panel — e.g. *"I'm a product designer who spent 4 years at Stripe working on checkout flows, then freelanced for fintech startups."*
3. **The `/api/atlas/chat` endpoint** sends the prompt to the LLM with a system prompt that instructs it to return a structured JSON portfolio (hero headline, about, philosophy, process, projects with full case studies, skills, sections, contact info).
4. **The `parse-portfolio.ts` parser** validates and normalizes the LLM response into the typed `Portfolio` shape, auto-generates slug/tags, and assigns stable IDs to all sections and items.
5. **The Zustand store** receives the parsed portfolio via `setFromParsed`, which selectively merges fields (without wiping published slug or sections).
6. **The preview pane** re-renders the multi-page portfolio in real time.

### The editing flow

- **Inline edit** — Click any text in the preview to edit it in place. Changes flow back to the store.
- **AI rewrite** — Select text, press the rewrite shortcut, and `/api/atlas/rewrite` returns a fresh version in the chosen tone.
- **Add/remove/reorder sections** — Drag-and-drop via `@dnd-kit`.
- **Undo/redo** — Every change pushes to the history stack; `Cmd/Ctrl+Z` reverts.
- **Autosave** — Debounced save to SQLite via `/api/atlas/portfolios/[id]`.

### The export flow

1. User clicks **Export** in the builder header.
2. `export-button.tsx` reads the entire portfolio state from the store.
3. It generates a single standalone HTML file containing:
   - All 5 pages (Home, Work, Case Study, About, Contact) with hash-based routing
   - Inline CSS (with the chosen theme, template, font pair, density)
   - Inline JS for navigation, search, filtering, contact form
   - SEO meta tags, Open Graph tags, JSON-LD structured data
   - An inline sitemap and robots directive
   - Print styles and accessibility attributes
4. The file downloads as `atlas-portfolio-{slug}.html` — fully functional offline.

### The publish flow

1. User clicks **Publish**.
2. `/api/atlas/publish` marks the portfolio as published in the database and returns the URL `/p/{slug}`.
3. The `/p/[slug]` route renders the portfolio in read-only mode at that URL.

---

## Use Cases

Atlas is built for anyone whose work deserves better presentation than a Google Doc:

- **Recent graduates** — Building a first professional portfolio without design experience.
- **Freelancers** — Pitching clients who want to see case studies before hiring.
- **Mid-career professionals** — Refreshing an outdated site that no longer reflects their current work.
- **Agency teams** — Standardizing how they present work across multiple team members.
- **Career-switchers** — Translating past experience into a new domain's vocabulary (e.g. teacher → UX researcher).
- **Bootcamp or course participants** — Shipping a portfolio on a deadline.
- **Consultants & strategists** — Presenting engagements that lack visual deliverables but have rich outcomes.
- **Writers & journalists** — Showcasing bylines with context, not just links.
- **Open-source maintainers** — Framing contributions as case studies rather than commit logs.

Each use case benefits from Atlas's ability to generate tailored copy, structure multi-page case studies, and export a polished, SEO-optimized site without writing code.

---

## AI Integration

Atlas uses the `z-ai-web-dev-sdk` across several endpoints:

| Endpoint | SDK Method | Purpose |
|---|---|---|
| `/api/atlas/chat` | `chat.completions.create` | Draft the full portfolio from a user prompt |
| `/api/atlas/rewrite` | `chat.completions.create` | Rewrite selected text in a different tone |
| `/api/atlas/import` | `chat.completions.create` | Parse pasted resume/bio into structured fields |
| `/api/atlas/suggest-skills` | `chat.completions.create` | Suggest relevant skills from the user's description |
| `/api/atlas/image` | (SVG generation) | Context-aware SVG images for project thumbnails |

The image generator is **not** an AI image model — it is a deterministic SVG generator with 8 domain patterns (design, engineering, fintech, health, education, media, commerce, generic). This keeps generation fast, free, and on-brand.

---

## Branding & Assets

Atlas has a complete custom brand identity:

- **The mark** — A vermillion rounded squircle containing a white geometric "A" with a small ink-black sphere at the apex, referencing Atlas the Titan holding up the celestial sphere.
- **Color palette** — Vermillion `#FF5C39` (primary), Ink `#0A0A0A` (foreground), Paper `#FAFAF7` (background).
- **Typography** — Instrument Serif (display), Inter (body), JetBrains Mono (labels).
- **Asset set** — 5 SVGs + 7 PNGs + 1 ICO + 1 OG image + web manifest.

To regenerate all brand assets:

```bash
python3 scripts/generate-atlas-icons.py
```

This re-renders every PNG and ICO from the SVG sources. Edit the SVGs in `public/` to change the mark, then re-run the script.

---

## Roadmap

- [ ] More templates (8–12 total)
- [ ] Animated background options (gradient mesh, particle field, grid pulse, noise texture)
- [ ] Multi-language generation (Spanish, French, German, Japanese)
- [ ] Video embed support in case studies (YouTube, Vimeo, Loom)
- [ ] Before/after image slider component
- [ ] Multi-user accounts with auth
- [ ] Custom domain support for published portfolios
- [ ] Analytics dashboard for published portfolios

---

## License

This project is private and proprietary. All rights reserved.

---

**Built by Atlas Labs** · Brooklyn · Lagos · Berlin · 2026
