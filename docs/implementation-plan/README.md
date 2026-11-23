# MindMedix AI — Repository Audit & Implementation Plan

**Status:** inspection complete · plan proposed · **no application files changed**
**Date:** 23 November 2026
**Scope:** `MindMedix-AI-Landing` (Next.js marketing site)
**Target positioning:** Hospital Workforce Intelligence & Orchestration Platform

---

## 1. What this document set is

This is the pre-implementation review you asked for. It is based on:

- a full read of `src/`, `content/`, `public/`, config, CI and package metadata;
- a production build (`npm run build`, exit 0);
- a lint run (`npm run lint`, warnings only);
- the rendered site at 1440×900 across all routes (captured earlier in `docs/design-study/`);
- the reference-site study in `docs/design-study/`.

It deliberately does **not** contain new site code. The four files are:

| File | Purpose |
|------|---------|
| `README.md` | Verdict, baseline numbers, phases, decisions needed |
| `01-repository-audit.md` | Stack, architecture, routes, components, i18n, assets, forms, SEO, a11y, performance, CI |
| `02-reuse-refactor-replace.md` | What to keep, refactor, replace, delete; missing pages; claim register; risk register |
| `03-file-by-file-plan.md` | Exact file-by-file actions, phased, with acceptance criteria |

The earlier `docs/design-study/` remains the **visual reference**. This plan is the **engineering contract**.

---

## 2. Verdict

**Do not rewrite the project.** The foundation is sound: Next.js 14 App Router, TypeScript, Tailwind, working CMS, working careers pipeline, working blog, security headers, a real product demo, and a build that passes.

The problem is concentrated in three places:

1. **The visual layer is generic.** 13 one-off home sections, 38 `font-semibold` declarations, 14 `rounded-xl`, 16 `border-white/5`, two blue glow blobs, zero videos, zero product visuals. This is the part to replace.
2. **The information architecture is too thin for the new positioning.** The site sells "predictive workforce intelligence" on one long page. The new positioning has five capabilities and needs dedicated pages for platform, evidence, hospitals, pilot and contact.
3. **The content layer is a single 678-line object with unresolved claims.** The same file powers 13 components, mixes marketing copy with model claims, and contains at least one factual inconsistency (`34 wards` vs `34 hospitals`), one unsubstantiated certification (`SOC 2 Ready`), and one broken social image.

The correct move is a **layered upgrade**:

- keep the framework, CMS, forms, blog, careers and legal content;
- introduce a token + component layer;
- rebuild the homepage and add five pages from that layer;
- migrate the remaining pages onto it;
- fix SEO, i18n, accessibility and form reliability in the same pass.

---

## 3. Baseline numbers

| Metric | Current |
|--------|---------|
| Framework | Next.js **14.2.35** (App Router) |
| React / TypeScript | 18.3.1 / 5.9.3 |
| Styling | Tailwind **3.4.19** + 7 CSS variables |
| Package manager | npm (`package-lock.json`) |
| Node in CI | 20 (no `.nvmrc`, no `engines`) |
| Build | **passes**, 16 routes, no warnings |
| Lint | passes with 8 `<img>` warnings |
| Tests | **0** (no test runner, no test script) |
| Home page | 13 content sections + footer, **10,218px** at 1440 |
| Routes | 8 page routes + 2 dynamic slug routes + 4 API + feed/sitemap/robots |
| Components | 24 app components + 7 MDX components, **1,956 lines** |
| Marketing copy | 1 file, **678 lines**, 2 locales |
| Videos | **0** |
| Product visuals | **0** (the demo is a separate static HTML page) |
| First Load JS | 111–123 kB per route |
| Middleware | 26.6 kB |
| Rendering | Marketing routes are **dynamic** (`ƒ`), not statically generated |
| Analytics | **none implemented** (env var and privacy text only) |
| Broken OG image | `https://mindmedixai.health/mindmedix_ai_cover.jpeg` — **file does not exist** |

---

## 4. The six findings that change the plan

### 4.1 The OG image is broken on every page

`src/app/[locale]/layout.tsx:27`, `src/app/[locale]/page.tsx:32`, `src/app/[locale]/blog/[slug]/page.tsx:26,83`, `src/app/[locale]/careers/page.tsx:25`, `src/app/[locale]/careers/[slug]/page.tsx:13` all reference `https://mindmedixai.health/mindmedix_ai_cover.jpeg`.

`public/mindmedix_ai_cover.jpeg` does not exist. Every LinkedIn, Slack, WhatsApp and X share currently shows no image. This is a one-hour fix and a launch blocker.

### 4.2 Contact leads can be lost silently

`src/app/api/contact/route.ts` writes to SQLite via `src/lib/db.ts`, then sends email via Resend. On Vercel:

- the filesystem is ephemeral, so `data/contacts.db` is not durable;
- if `RESEND_API_KEY` is unset, the route still returns `{ success: true, id: -1 }`;
- `saveContact()` swallows every error and returns `-1`.

The result is a form that says "sent" while nothing was stored or delivered. The careers route already solved this correctly with Vercel Blob + an explicit `storage: 'none'` failure path. Contact should follow the same pattern.

### 4.3 The site claims more than it can currently prove

`src/components/Transparency.tsx` contains the strongest evidence on the site (Ceschia et al. 2023, 34 wards, 170 samples, 28/29 crises, F1 0.97). It is also the only place where the claim is precise.

Elsewhere the same facts drift:

- `34 real hospital wards` → `34 Italian hospitals` (`Solution.tsx`, EN copy);
- `founded January 2026` (`translations.ts`) vs `foundingDate: 2024` (`JsonLd.tsx`) vs README "Started 2024";
- `SOC 2 Ready` (`HowItWorks` badges) with no audit;
- `4–8 weeks implementation` (`JsonLd` FAQ) vs `48 hours` (demo and HowItWorks);
- `GDPR Art. 89 compliant` used as a product badge;
- `Institutionally trusted` (`Trust` title) with no named institution.

A healthcare enterprise buyer will test these. The plan includes a **claim register** (`02-reuse-refactor-replace.md` §6) that must be signed off before copy is written.

### 4.4 i18n has two sources of truth

- URL segment (`/[locale]`) is the real locale.
- `LanguageContext` mirrors it in React state.
- `localStorage` is written on switch but **never read** on load.
- `middleware` picks `it` or `en` from `Accept-Language`, defaulting to Italian.
- Switching locale uses `router.push` and drops the query string.
- Several pages hardcode English strings (`About`, `Team`, breadcrumbs, `LinkedIn Profile`).
- `about/page.tsx` links to `/?request=paper#contact` without a locale, so middleware can send the user to the wrong language.

This must be fixed before adding five pages, or the new pages will multiply the inconsistency.

### 4.5 The marketing pages are server-rendered on every request for no reason

`next build` reports `ƒ /[locale]`, `ƒ /[locale]/about`, `ƒ /[locale]/careers`, etc. There is no `generateStaticParams` for locales. The content is static. This costs TTFB and serverless invocations, and it makes caching harder.

Adding `generateStaticParams` for `['en','it']` and moving copy to server components is a low-risk, high-value change.

### 4.6 The repository has uncommitted work that must not be disturbed

`git status` shows a complete careers feature (untracked `content/careers/`, `src/app/[locale]/careers/`, `src/app/api/careers/`, `CareerApplicationForm.tsx`, `JobCard.tsx`, `src/lib/careers*.ts`, `application-store.ts`, `scripts/prune-careers.mjs`) plus modifications to `Header`, `Footer`, `translations`, `legal`, `sitemap`, `package.json`, `.env.example`, Decap config and `llms*.txt`.

**Do not start the redesign on top of a dirty tree.** Commit or stash this work first, on a branch, and verify the careers flow end-to-end before rebasing the redesign onto it.

---

## 5. What the upgrade actually requires

### 5.1 Pages

Current: 8 routes, 5 templates.
Target: 11 routes, 7 templates.

| Route | Status | Template |
|-------|--------|----------|
| `/` | rebuild | cinematic home |
| `/platform` | **new** | product |
| `/evidence` | **new** | editorial + data |
| `/hospitals` | **new** | industry |
| `/pilot` | **new** | offer + form |
| `/contact` | **new** | split form |
| `/about` | rebuild | editorial |
| `/team` | **redirect** → `/about#team` | — |
| `/careers` | restyle | editorial |
| `/careers/[slug]` | restyle | detail |
| `/blog` | restyle | index |
| `/blog/[slug]` | restyle | article |
| `/demo` | restyle chrome | product demo |
| `/privacy`, `/terms` | restyle | legal |
| `/cookies` | **new** (if analytics) | legal |
| `not-found` | **new** | 404 |

Keep `/blog` (not `/insights`) to avoid a needless redirect and loss of any existing equity. Use "Insights" as the nav label if preferred.

### 5.2 Components

Build **12 shared sections** and **8 primitives**. Every page composes from them. No page defines its own card.

Sections: `Nav`, `Footer`, `HeroCinematic`, `HeroEditorial`, `CredentialSlab`, `StatementReveal`, `StatTrio`, `FeatureRows`, `CaseStrip`, `TabbedFeature`, `ProductPanel`, `ClosingCTA`.

Primitives: `Button`, `Pill`, `Tab`, `Hairline`, `Eyebrow`, `Field`, `SectionHeader`, `Grain`.

### 5.3 Content

The new positioning adds five capabilities. They are approved as **messaging**, but not all of them have a visual artefact in the repository today:

| Capability | Evidence in repo | Visual approach |
|------------|------------------|-----------------|
| Predictive workforce intelligence | `demo.html`, `Transparency`, model facts | Real chart + risk states |
| Aggregate workforce resilience monitoring | `demo.html` overview, ward table | Ward grid / aggregate view |
| Workforce capacity & scenario optimization | **not visible in repo** | Diagram or labelled capability row; **no fake UI** |
| Hospital & approved agency coordination | **not visible in repo** | Diagram / workflow; **no fake integrations** |
| Operational outcome measurement | **not visible in repo** | Metric definition block; **no invented outcomes** |

**Rule:** if a capability has no artefact, represent it as a diagram or a text row — never as a fabricated screenshot or a customer story.

---

## 6. Phases

| Phase | Scope | Outcome |
|-------|-------|---------|
| **0 — Safety** | Commit careers work, branch, baseline screenshots, claim sign-off, redirect map | Clean starting point |
| **1 — Foundation** | Tokens, fonts, layout, i18n, nav, footer, primitives, SEO helpers | A system every page can use |
| **2 — Homepage** | 10 sections rebuilt on the system | The flagship page |
| **3 — New pages** | Platform, Evidence, Hospitals, Pilot, Contact | Complete IA |
| **4 — Migration** | About, Careers, Blog, Demo, Legal, 404, redirects | No page left on the old system |
| **5 — Reliability** | Contact storage, consent, forms, accessibility, performance | Launch-grade |
| **6 — Launch** | QA matrix, Lighthouse, redirects, sitemap, monitoring | Shipped |

Detailed file actions and acceptance criteria are in `03-file-by-file-plan.md`.

---

## 7. Decisions needed before Phase 1

These are genuine forks. Each one changes files.

1. **Domain:** `mindmedixai.health` or `www.mindmedixai.health`? Pick one canonical host and use it in metadata, sitemap, robots, feed, Decap and OAuth. (Current code mixes both.)
2. **Contact storage:** keep SQLite for local only + Blob/email in production, move to a hosted DB, or make email the only store? Recommendation: **Blob + Resend, with an explicit failure state**, matching careers.
3. **Claims:** which of these are approved for publication? 97% recall · 97.1% LOWO accuracy · 34 wards · 170 samples · 28/29 crises · F1 0.97 · €2,400 per crisis · 175,000 nurses · €2.4bn · 59% stress · April 2026 strike. Each needs a source and an owner.
4. **Capabilities:** which of the five are live today, which are roadmap, and which may be described as "in pilot"? This determines page copy and diagrams.
5. **Proof assets:** do we have written permission for any hospital names, logos, quotes or case studies? If not, the site launches without a logo slab and without customer stories.
6. **Team:** is the Pietro Coletta / Asma Taba content approved, current and consented? The `/team` page currently states a clinical validation role.
7. **Analytics:** none, Plausible, or GA4? If analytics, the cookie banner needs reject/manage and the privacy policy needs updating.
8. **Primary CTA:** "Book a demo", "Request a pilot", or "Talk to the team"? One primary action everywhere.
9. **Brand type:** keep IBM Plex Sans, or adopt Instrument Sans 300 + Inter + IBM Plex Mono as proposed in `docs/design-study/03-design-tokens.md`?
10. **Video:** is there budget and a partner site for the 28-second hero loop? If not, launch with a graded still and add video later — do not ship an 18 MB stock loop.
11. **Legal entity:** registered name, address, VAT, DPO/contact, hosting region. The privacy policy currently says "MindMedix AI, Ancona, Italia" only.
12. **CMS scope:** marketing copy stays in code (recommended for this redesign) or moves into Decap? If it stays in code, say so explicitly so the client does not expect to edit the homepage.

---

## 8. What will not happen

- No framework change.
- No rewrite from scratch.
- No deletion of the careers, blog, CMS or legal flows.
- No invented endpoints.
- No invented testimonials, logos, partnerships or customer names.
- No invented capabilities, integrations or certifications.
- No invented model statistics.
- No stock "doctor with tablet" photography.
- No new dependency unless it replaces more code than it adds.

---

## 9. Approval

Reply with:

1. **Approved** — proceed to Phase 0/1.
2. **Approved with changes** — list the decisions from §7 you want changed.
3. **Hold** — name the section that needs more evidence.

Until then, the repository stays untouched.
