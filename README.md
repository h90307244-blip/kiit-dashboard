# Aarav Sharma — Engineering Portfolio

A dark, bento-grid portfolio for a B.Tech CSE student: part **product engineering showcase**, part **systems engineering cockpit**. Built with Next.js App Router, TypeScript, Tailwind CSS v4, GSAP, Prisma, and a zero-setup JSON fallback.

> **This is a designed placeholder.** Name, university, links, resume, and all four projects live in editable config/data files. See [Customise](#customise-your-portfolio) before publishing.

---

## Table of contents

1. [What is included](#what-is-included)
2. [Tech stack](#tech-stack)
3. [Project structure](#project-structure)
4. [Quick start](#quick-start)
5. [Customise your portfolio](#customise-your-portfolio)
6. [Environment variables](#environment-variables)
7. [Database setup (PostgreSQL + Prisma)](#database-setup-postgresql--prisma)
8. [API reference](#api-reference)
9. [Architecture](#architecture)
10. [Motion system](#motion-system)
11. [Accessibility & security](#accessibility--security)
12. [Deployment](#deployment)
13. [Scripts](#scripts)
14. [Pre-launch checklist](#pre-launch-checklist)

---

## What is included

- **Sticky command bar** with brand initials, section jump links, live `/api/health` indicator, and a resume download CTA.
- **Asymmetric hero bento** with engineering headline, academic identity tile, internship availability, and a live backend tile showing round-trip latency, process uptime, last-check time and a latency sparkline.
- **Filterable project showcase** (`All`, `Industry & Full-Stack`, `College & Systems`) using GSAP **Flip** for layout transitions.
- **Expandable project case studies** in an accessible modal: problem, architecture, metrics, engineering highlights, key decisions, hard parts, tradeoffs and stack.
- **Campus & hackathon timeline** with a scroll-scrubbed progress line and staggered milestone reveals.
- **Stack bento** and **contact section** with an accessible, validated form.
- **Contact pipeline**: Zod validation → same-origin check → honeypot → per-IP rate limit → PostgreSQL/Prisma **or** local JSON storage → structured JSON responses.
- **Four seeded, realistic projects**: two full-stack product builds and two core systems builds.
- SEO metadata, Open Graph image, sitemap, robots, JSON-LD Person schema, favicon, and a 404 page.
- Strict `prefers-reduced-motion` handling, keyboard focus management, skip link, semantic landmarks, and `aria-live` status updates.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Route Handlers) |
| Language | TypeScript (strict) |
| UI | Tailwind CSS v4, custom design tokens, Lucide icons |
| Motion | GSAP 3 + `@gsap/react`, ScrollTrigger, Flip |
| Fonts | Inter + JetBrains Mono via `next/font` |
| Validation | Zod 4 |
| Database | PostgreSQL 16 + Prisma 6 (optional) |
| Fallback store | Local JSON file, no setup required |
| Rate limiting | In-memory fixed window (single process) |

---

## Project structure

```text
.
├─ data/
│  ├─ projects.json               # Single source of truth for seeded projects
│  └─ contact-submissions.json    # Local inbox (created/ignored automatically)
├─ prisma/
│  ├─ schema.prisma               # Project + ContactMessage models
│  └─ seed.ts                     # Upserts data/projects.json into Postgres
├─ public/
│  └─ resume.pdf                  # Placeholder — replace with your real resume
├─ src/
│  ├─ app/
│  │  ├─ api/
│  │  │  ├─ contact/route.ts      # POST /api/contact
│  │  │  ├─ health/route.ts       # GET  /api/health
│  │  │  └─ projects/route.ts     # GET  /api/projects?category=
│  │  ├─ globals.css              # Design tokens, utilities, reduced motion
│  │  ├─ icon.svg                 # Favicon
│  │  ├─ layout.tsx               # Fonts, metadata, providers, app shell
│  │  ├─ not-found.tsx
│  │  ├─ opengraph-image.tsx      # Generated social card
│  │  ├─ page.tsx                 # Server page composition
│  │  ├─ robots.ts
│  │  └─ sitemap.ts
│  ├─ components/
│  │  ├─ campus/campus-timeline.tsx
│  │  ├─ contact/contact-form.tsx
│  │  ├─ contact/contact-section.tsx
│  │  ├─ hero/backend-status-tile.tsx
│  │  ├─ hero/hero-section.tsx
│  │  ├─ projects/project-card.tsx
│  │  ├─ projects/project-diagram.tsx
│  │  ├─ projects/project-modal.tsx
│  │  ├─ projects/projects-section.tsx
│  │  ├─ providers/api-health-provider.tsx
│  │  ├─ site/health-pill.tsx
│  │  ├─ site/site-footer.tsx
│  │  ├─ site/site-header.tsx
│  │  ├─ stack/stack-section.tsx
│  │  └─ ui/{brand-icons,button,section-heading,tech-pill}.tsx
│  ├─ hooks/use-scroll-reveal.ts
│  └─ lib/
│     ├─ api-response.ts          # Structured success/error envelopes
│     ├─ db/prisma.ts             # Lazy Prisma client (only when DATABASE_URL exists)
│     ├─ gsap.ts                  # Plugin registration
│     ├─ rate-limit.ts
│     ├─ repositories/            # Data-source boundary (JSON ↔ Prisma)
│     ├─ request.ts               # IP hashing, same-origin check
│     ├─ services/                # Business logic (projects, contact)
│     ├─ site.ts                  # ⚠️ Identity, links, stats, availability
│     ├─ stack.ts                 # Stack section content
│     ├─ timeline.ts              # Campus / hackathon milestones
│     ├─ types.ts                 # Domain types + shared constants
│     ├─ utils.ts
│     └─ validation/              # Zod schemas shared by client & server
├─ .env.example
├─ eslint.config.mjs
├─ next.config.ts
├─ package.json
├─ postcss.config.mjs
└─ tsconfig.json
```

---

## Quick start

**Requirements:** Node.js 20.9+ (tested on Node 22), npm 10+.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

No database, no `.env` file, and no external services are required. The app runs on the JSON fallback immediately:

- Projects load from `data/projects.json`.
- Contact submissions append to `data/contact-submissions.json`.
- `/api/health` reports process uptime.

### Production build

```bash
npm run build
npm start
```

`npm run build` runs `prisma generate` first, then `next build`.

---

## Customise your portfolio

### 1. Identity and links — `src/lib/site.ts`

Change:

- `name`, `firstName`, `initials`
- `role`, `university`, `graduation`, `location`
- `email`, `resumeUrl`
- `availability`, `availabilityNote`
- `headline`, `bio`, `shortBio`
- GitHub / LinkedIn / LeetCode URLs
- hero stats and focus points

This object drives the navbar, hero, footer, metadata, Open Graph image, robots and JSON-LD.

### 2. Projects — `data/projects.json`

Each project supports:

```json
{
  "id": "prj_example",
  "slug": "example",
  "title": "Project name",
  "category": "industry",
  "year": "2026",
  "role": "Your role",
  "tagline": "One sharp sentence.",
  "problem": "The real problem, with constraints.",
  "architecture": "How the system is put together.",
  "stack": ["TypeScript", "PostgreSQL"],
  "repoUrl": "https://github.com/you/repo",
  "demoUrl": "https://example.com",
  "demoLabel": "Live demo",
  "featured": true,
  "order": 1,
  "glyph": "flow",
  "metrics": [{ "label": "p95", "value": "42 ms" }],
  "highlights": ["Engineering detail"],
  "designNotes": {
    "overview": "Design overview.",
    "decisions": [{ "title": "Decision", "detail": "Why." }],
    "challenges": ["What was hard."],
    "tradeoffs": "What you gave up."
  }
}
```

- `category`: `industry` or `college`.
- `glyph`: `flow`, `ledger`, `kernel`, or `raft` (controls the generated architecture schematic).
- `featured: true` renders the wide bento card.
- Keep 4+ projects, or adjust category counts automatically in the UI.
- JSON is validated by Zod at read time (`src/lib/validation/project.ts`), so malformed data fails loudly instead of rendering broken cards.

If you use PostgreSQL, re-run `npm run db:seed` after editing.

### 3. Timeline and stack

- `src/lib/timeline.ts` — hackathons, clubs, open source, academic milestones.
- `src/lib/stack.ts` — stack groups and supporting tools.

### 4. Resume

Replace `public/resume.pdf` with your real PDF (same filename, or update `siteConfig.resumeUrl`).

### 5. Colours and type

Design tokens live in `src/app/globals.css` under `@theme inline`:

```css
--color-obsidian: #0b0d10;
--color-surface: #12161c;
--color-line: rgba(255, 255, 255, 0.08);
--color-accent: #10b981;
```

Change the accent in one place; every control, glow, chart and focus ring follows.

---

## Environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | No | Enables PostgreSQL/Prisma. Omit for JSON fallback. |
| `CONTACT_IP_SALT` | Recommended | Salt for SHA-256 IP hashing. |
| `CONTACT_STORE_PATH` | No | Override JSON inbox path. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata, sitemap, robots. |

Generate a salt:

```bash
openssl rand -hex 32
```

---

## Database setup (PostgreSQL + Prisma)

### Option A — Docker (fastest)

```bash
docker run --name portfolio-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=portfolio \
  -p 5432:5432 \
  -d postgres:16
```

Add to `.env.local`:

```dotenv
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/portfolio?schema=public"
```

Then:

```bash
npm run db:generate
npm run db:push        # create tables directly (prototyping)
npm run db:seed        # upsert the four projects
npm run dev
```

The app automatically prefers Prisma whenever `DATABASE_URL` is set. No code changes needed.

### Option B — Migrations (recommended for real deployments)

```bash
npm run db:generate
npm run db:migrate -- --name init
npm run db:seed
```

Commit the generated `prisma/migrations` directory. With migrations, deploy using:

```bash
npx prisma migrate deploy
```

### Schema

- `Project` — mirrors `data/projects.json`, with indexed `(category, order)` and JSON fields for metrics/design notes.
- `ContactMessage` — name, email, inquiry type, message, hashed IP, user agent, status (`NEW`/`READ`/`ARCHIVED`), timestamp.

Inspect data:

```bash
npm run db:studio
```

### Switching back to JSON

Remove `DATABASE_URL` from your environment and restart. The repository layer falls back automatically.

### Serverless warning

The JSON fallback writes to the local filesystem. That is perfect for local development, but **ephemeral on Vercel/Lambda**. Use PostgreSQL for any deployed environment that accepts contact messages.

---

## API reference

All responses are JSON and include an `ok` boolean. Errors use a consistent envelope.

### `GET /api/health`

```json
{
  "status": "ok",
  "timestamp": "2026-12-01T10:24:31.402Z",
  "uptime": 1843.27,
  "service": "portfolio-api",
  "version": "1.0.0"
}
```

- `uptime` is Node process uptime in seconds.
- `Cache-Control: no-store`.
- Polled by the navbar pill and hero status tile every 30 seconds; measured latency is client round-trip time.

### `GET /api/projects?category=`

`category` is optional: `all` (default), `industry`, or `college`.

```json
{
  "ok": true,
  "data": [{ "id": "prj_placementos", "title": "PlacementOS" }],
  "meta": {
    "total": 1,
    "category": "industry",
    "categories": [
      { "value": "all", "label": "All", "count": 4 },
      { "value": "industry", "label": "Industry & Full-Stack", "count": 2 },
      { "value": "college", "label": "College & Systems", "count": 2 }
    ]
  }
}
```

Invalid categories return `400 INVALID_CATEGORY`. Successful responses are CDN-cacheable for 5 minutes with stale-while-revalidate.

### `POST /api/contact`

Request:

```json
{
  "name": "Priya Nair",
  "email": "priya@example.com",
  "inquiryType": "internship",
  "message": "We are hiring backend interns for summer 2027. Here is the role..."
}
```

`inquiryType`: `internship` | `collaboration` | `campus` | `general`. Message must be 20–2,000 characters.

Success — `201`:

```json
{
  "ok": true,
  "data": {
    "id": "4a34f1a8-...",
    "receivedAt": "2026-12-01T10:26:04.120Z"
  }
}
```

Validation failure — `422`:

```json
{
  "ok": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the highlighted fields and try again.",
    "fields": { "email": "Enter a valid email address." }
  }
}
```

Rate limit — `429` with `Retry-After`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` headers.

Protections:

- Zod validation (client + server).
- Same-origin check (`Origin` must match `Host` when present).
- JSON content-type requirement and 16 KB body cap.
- Hidden honeypot field; filled submissions get a fake `201` and are not stored.
- Per-IP rate limit: **5 submissions / 10 minutes**.
- IPs stored as salted SHA-256 prefixes, never raw.
- User agent truncated to 300 characters.

Test with PowerShell:

```powershell
Invoke-RestMethod http://localhost:3000/api/health
Invoke-RestMethod "http://localhost:3000/api/projects?category=college"

$body = @{
  name = "Priya Nair"
  email = "priya@example.com"
  inquiryType = "internship"
  message = "We are hiring backend interns for summer 2027 and would love to talk."
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/contact `
  -ContentType "application/json" -Body $body
```

---

## Architecture

The backend follows a thin-controller → service → repository flow:

```text
Route Handler (HTTP concerns)
  └─ Zod parsing, status codes, headers, logging
       ↓
Service (business logic)
  └─ filtering, category metadata, rate limiting, record construction
       ↓
Repository (data source boundary)
  └─ Prisma when DATABASE_URL exists
  └─ JSON file otherwise
```

Why this shape:

- **Route handlers stay dumb.** They never know whether Postgres or JSON is active.
- **Services are testable without HTTP** and enforce invariants (rate limits, timestamps, hashing).
- **Repositories hide persistence.** Adding Redis, Drizzle or an email outbox only touches one layer.
- **The frontend shares validation schemas** with the API, so client hints match server rules exactly.

The home page is a React Server Component. It loads projects through the service layer at build/revalidation time and passes serialisable data into interactive client sections. Only the sections that need browser APIs (GSAP, forms, live health) ship client JavaScript.

Health polling is centralised in `ApiHealthProvider`, so the navbar and hero tile share one request cycle, pause when the tab is hidden, refetch on focus, time out after 6 seconds, and keep the last 12 latency samples for the sparkline.

---

## Motion system

All motion follows four rules:

1. **`useGSAP()` with cleanup.** Every animation lives inside a GSAP context or `gsap.matchMedia()` that is reverted on unmount.
2. **Reduced motion is a hard gate.** Animations are registered only under `(prefers-reduced-motion: no-preference)`. CSS transitions/animations are also neutralised in `globals.css`.
3. **GPU-only properties.** GSAP animates `transform` (x/y/scale/scaleY) and `opacity`; no layout properties are tweened.
4. **Interaction is never blocked.** Entrance animations do not overlay the page or intercept pointer events. Project modals lock scroll intentionally and restore focus on close.

Where motion appears:

- **Hero** — 0.5s staggered `opacity`/`y` entrance.
- **Project cards** — `ScrollTrigger` with `once: true`; GSAP **Flip** on category changes with enter/leave fades.
- **Campus timeline** — scroll-scrubbed `scaleY` progress line and per-milestone reveals.
- **Stack & contact** — shared `useScrollReveal` hook.
- **Project modal** — transform/opacity entrance and exit; native focus trap implemented manually, with the app shell marked `inert`.

---

## Accessibility & security

- Skip-to-content link and semantic landmarks (`header`, `nav`, `main`, `footer`).
- Visible `:focus-visible` rings on every interactive element.
- Project modal: `role="dialog"`, `aria-modal`, labelled heading, Escape to close, Tab loop, background `inert`, focus restoration, body scroll lock.
- Filters use `aria-pressed`; status changes and result counts use `aria-live`.
- Form errors are linked with `aria-describedby` / `aria-invalid`; the first invalid field receives focus on failed submit.
- No motion for reduced-motion users; no auto-playing content.
- `X-Frame-Options: DENY`, `nosniff`, strict referrer policy, restrictive permissions policy, no `X-Powered-By`.
- Contact endpoints are same-origin, validated, size-capped, rate-limited and honeypotted.
- Secrets stay server-side; only `NEXT_PUBLIC_SITE_URL` is exposed.

Production additions worth considering:

- Replace the in-memory limiter with Redis/Upstash for multi-instance deployments.
- Add a CSP (nonce-based) once your deployment scripts are settled.
- Add a transactional email notification (Resend/Postmark) after a message is stored.
- Add Plausible/Umami analytics if desired (none is included by default).

---

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub.
2. Import it into Vercel.
3. Add environment variables:
   - `DATABASE_URL` (Neon, Supabase, RDS, etc.)
   - `CONTACT_IP_SALT`
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`)
4. Run migrations + seed against the production database:
   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```
5. Deploy. The build script runs `prisma generate && next build`.

### Any Node host

```bash
npm ci
npm run db:generate
npm run build
npm start
```

`next start` listens on `PORT` (default 3000). Put it behind a reverse proxy with TLS.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Generate Prisma client + production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (flat config) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Sync schema without migrations |
| `npm run db:migrate` | Create/apply a dev migration |
| `npm run db:seed` | Seed projects from JSON |
| `npm run db:studio` | Open Prisma Studio |

---

## Pre-launch checklist

- [ ] Replace name, university, location, email, and social URLs in `src/lib/site.ts`.
- [ ] Replace `public/resume.pdf`.
- [ ] Replace GitHub/demo URLs and project copy in `data/projects.json`.
- [ ] Replace timeline entries in `src/lib/timeline.ts` and stack in `src/lib/stack.ts`.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain.
- [ ] Set `CONTACT_IP_SALT` to a long random value.
- [ ] Seed Postgres and verify a contact submission lands in the DB.
- [ ] Run `npm run lint`, `npm run typecheck`, `npm run build`.
- [ ] Test keyboard-only navigation, Escape/Tab in the project modal, and the form error path.
- [ ] Test with OS "reduce motion" enabled.
- [ ] Check the Open Graph card at `/opengraph-image`.
- [ ] Replace placeholder metrics (“1.2k students”, “p95 42 ms”, etc.) with numbers you can defend.

---

Built with care. If you change the accent colour, the whole cockpit follows.
