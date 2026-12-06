# 03 — File-by-File Implementation Plan

This is the engineering contract. It lists, for every area of the repository, exactly what changes, in what phase, and what must not change.

Companion documents:
- `README.md` — verdict, phases, decisions needed.
- `01-repository-audit.md` — findings.
- `02-reuse-refactor-replace.md` — decisions per file group.

No application source file is modified by this document.

---

## 1. Conventions

### 1.1 Target folder structure

```
src/
├─ app/
│  ├─ admin/route.ts
│  ├─ api/{contact,careers/apply,decap/*}/route.ts
│  ├─ {locale}/
│  │  ├─ layout.tsx            (root layout + metadata + fonts)
│  │  ├─ page.tsx              (home)
│  │  ├─ globals.css
│  │  ├─ platform/page.tsx
│  │  ├─ evidence/page.tsx
│  │  ├─ hospitals/page.tsx
│  │  ├─ pilot/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ about/{layout,page}.tsx
│  │  ├─ careers/{page,[slug]}...
│  │  ├─ blog/{page,[slug]}...
│  │  ├─ demo/{page}.tsx
│  │  ├─ privacy/{page}.tsx
│  │  ├─ terms/{page}.tsx
│  │  ├─ cookies/page.tsx      (optional)
│  │  ├─ not-found.tsx
│  │  ├─ opengraph-image.tsx
│  │  └─ robots.ts / sitemap.ts  (these live at app root: see below)
├─ components/
│  ├─ ui/                       Button, Pill, Tab, Hairline, Eyebrow, Field, SectionHeader, Grain, Container
│  ├─ layout/                   Nav, MobileMenu, Footer, SkipLink, CookieBanner, AnnouncementBar
│  ├─ hero/                     HeroCinematic, HeroEditorial, HeroIndustry
│  ├─ sections/                 CredentialSlab, ComplianceStrip, StatementReveal, StatTrio,
│  │                             ProblemStats, ProductPanel, ForecastChart, MechanismFlow,
│  │                             EvidenceBlock, FeatureRows, CapabilityGrid, TabbedFeature,
│  │                             CaseStrip, PilotTimeline, FounderStory, TeamGrid, ClosingCTA, ContactSection
│  ├─ motion/                   Reveal, WordReveal, ScrollProgressText, CountUp, Accordion, Filmstrip, Tabs, useReducedMotion
│  ├─ JsonLd.tsx
│  └─ ... (existing untouched: BlogCard, BlogSidebar, JobCard, CareerApplicationForm, mdx/*)
├─ content/                     site.ts, claims.ts, en/*.ts, it/*.ts, blog/, careers/, authors/
├─ hooks/                       useReducedMotion, useInView
├─ lib/                         seo.ts, translations stays (compat), legal, posts, careers...
└─ context/                     LanguageContext.tsx (refactored)
```

Notes:

- MDX lives under `src/app/[locale]/blog/[slug]/`; MDX renderers stay in `src/components/mdx/`.
- Legal content stays in `src/lib/legal.ts` (edited) — it is prose, not design.
- Blog/careers content stays in `content/**` (files) — not a design change.

### 1.2 Token changes (design study source of truth)

The repo's current tokens (`#0a1929`, `#0d2137`, `#2d8cff`, `#94a3b8`, `#64748b`) are **replaced** by the healthcare-enterprise token system defined in `docs/design-study/03-design-tokens.md` and proposed here:

| Layer | Light (`--paper`) | Dark (`--void`) | Ink | Clinical signal |
|-------|--------------------|-----------------|-----|-----------------|
| bg | `#fafafa` | `#0a0b0a` | `#141614` | critical `#e5484d` |
| signal | warning `#e8a33d` | stable `#2f9e6e` | — | — |
| text | `#2f2f2f` | `#f2f2f2` | `#4a4a4a` | — |
| muted | `#6d716d` | `#9aa09a` | — | — |

Implementation files: `src/app/[locale]/globals.css`, `tailwind.config.ts`.

### 1.3 Typography

Proposed (from design study; subject to sign-off): **Instrument Sans 300/400**, **Inter 400/500**, **IBM Plex Mono 400**. Fallback to current IBM Plex Sans. Font files via `next/font/google` with subsets latin, latin-ext; `display: swap`; reduced-weight set to 300/400 (+ mono 400).

Files: `src/app/[locale]/layout.tsx`, `tailwind.config.ts`.

---

## 2. Phase 0 — Safety & sign-off (no design work)

| File / area | Action | Acceptance |
|---|---|---|
| git working tree | create branch `feat/site-relaunch`; commit pre-existing uncommitted work (`.env.example`, `package.json`, `Header`, `Footer`, `translations`, `legal`, `sitemap`, `public/admin/config.yml`, `llms*.txt`, `content/careers/`, careers src, `scripts/prune-careers.mjs`) as a separate commit | tree clean before code changes |
| claims | open sign-off on the claim register (§6 of `02-reuse-refactor-replace.md`) | approved list locked in `src/content/claims.ts` |
| content copy | freeze marketing copy for home before edits | copy source file chosen |
| env | decide canonical host (apex vs `www`), analytics, contact storage, primary CTA | decisions recorded in `docs/implementation-plan/README.md` §7 |
| baseline | re-run `npm run build`, `npm run lint`, capture screenshots at 1440×900 + 390×844 | all green before changes |

**Do not begin Phase 1 until Phase 0 is signed off.**

---

## 3. Phase 1 — Foundation

### 3.1 Design tokens & typography

| File | Change | Why |
|------|--------|-----|
| `src/app/[locale]/globals.css` | replace `:root` tokens with new system; add `--ease-out`, `--ease-in-out`, `--ease-linear`, `--d-fast`, `--d-base`, `--d-slow`, `--d-cinema`; motion utilities (`.reveal`, `.word`, `.grain`, `.signal`); `prefers-reduced-motion` block; focus ring; `text-wrap`; container classes; section rhythm helpers | design system source of truth |
| `tailwind.config.ts` | add `colors.semantic.*`, `colors.signal.critical/warning/stable`, `borderRadius: { card: 12, control: 8, pill: 50 }`, `fontFamily.display/mono`, `keyframes` (fade-up, word, pulse-soft, grain), `transitionDuration` | single source for Tailwind |
| `src/app/[locale]/layout.tsx` | font weights `['300','400','500']` + mono; metadata from `src/lib/seo.ts`; `generateStaticParams: [{locale:'en'},{locale:'it'}]`; body classes from tokens | static generation + token correctness |

### 3.2 Content layer

| File | Change | Why |
|------|--------|-----|
| new `src/content/site.ts` | site-level data: name, url, locales, emails, nav labels, socials | one source for SEO/nav/footer |
| new `src/content/claims.ts` | typed approved claims: label, value, source, status, appliesTo | claim register |
| new `src/content/en/home.ts`, `it/home.ts` etc. | per-page dictionaries for the new pages and the home rebuild | remove 678-line monolith |

**Compatibility rule:** keep exporting `translations` from `src/lib/translations.ts` during migration so not-yet-migrated components keep compiling; remove it in Phase 4.

### 3.3 UI primitives & motion

| File | Action | Notes |
|------|--------|-------|
| new `src/components/ui/Button.tsx` | pill + solid + ghost + text; variants | replaces inline classes |
| new `src/components/ui/Pill.tsx` | 50px radius pill, 1px border, active state | replaces radius drift |
| new `src/components/ui/Tab.tsx` | tab primitive | for industry tabs |
| new `src/components/ui/Hairline.tsx` | 1px hairline | replaces `border-white/5` |
| new `src/components/ui/Eyebrow.tsx` | mono 12px label | replaces blue uppercase |
| new `src/components/ui/Field.tsx` | form field wrapper | borderless light fill |
| new `src/components/ui/SectionHeader.tsx` | eyebrow + H2 + lead | |
| new `src/components/ui/Grain.tsx` | SVG grain overlay | |
| new `src/components/ui/Container.tsx` | 60px gutters, 1320 content | replaces `max-w-6xl` |
| new `src/hooks/useInView.ts` | IntersectionObserver, once | |
| new `src/hooks/useReducedMotion.ts` | media query | |
| new `src/components/motion/Reveal.tsx` | data-enter pattern | Pattern C |
| new `src/components/motion/WordReveal.tsx` | headline reveal | Pattern A |
| new `src/components/motion/ScrollProgressText.tsx` | colour reveal | Pattern B |
| new `src/components/motion/CountUp.tsx` | numeric reveal | |
| new `src/components/motion/Accordion.tsx` | accessible FAQ | replaces Faq styling |
| new `src/components/motion/Filmstrip.tsx` | native scroll strip | keyboard arrows, snap |
| new `src/components/motion/Tabs.tsx` | cross-fade tabs | |

### 3.4 SEO & metadata

| File | Action |
|------|--------|
| new `src/lib/seo.ts` | `metadata` helpers, canonical, hreflang, OG, robots/sitemap helpers |
| new `src/app/[locale]/opengraph-image.tsx` | OG 1200×630 image |
| replace `src/components/JsonLd.tsx` | per-page schema factory: `orgSchema`, `personSchema`, `websiteSchema`, `faqSchema`, `howToSchema`, `jobPostingSchema`, `blogPostingSchema` |
| replace `src/app/[locale]/layout.tsx` metadata | use new helpers; canonical + languages + types |
| replace `src/app/[locale]/page.tsx` metadata | OG + canonical + languages |

### 3.5 Misc foundation

| File | Action |
|------|--------|
| new `src/app/[locale]/not-found.tsx` | brand 404 |
| `next.config.js` | add `images.formats: ['image/avif','image/webp']`, `poweredByHeader: false`, CSP, `experimental.outputFileTracingIncludes` keep, headers keep |
| `package.json` | add scripts: `typecheck: "tsc --noEmit"`, `test: "..."`, `lint:strict`, keep existing; remove unused `decap-cms-app` dep, `@types/better-sqlite3`; add no new deps for motion (vanilla) |
| `.eslintrc.json` | add `@next/next/no-img-element: warn` (already), maybe `no-restricted-imports` for banned classes later |
| `.env.example` | add any new vars, keep existing |
| `.github/workflows/ci.yml` | add typecheck + tests to quality job; `--max-warnings=0` |

---

## 4. Phase 2 — Homepage rebuild

| File | Action | Acceptance |
|------|--------|------------|
| `src/app/[locale]/page.tsx` | new composition: Hero, Credentials, Forecast, Statement, Problem, Mechanism, Evidence, Stories, Registers, Closer, ClosingCTA, Footer | page ≤ 7,200px tall at 1440; single `<video>`; ≥4 product visuals; no card borders; one dark section; one 200px word; reduced-motion safe; a11y pass |
| `src/components/Hero.tsx` | **replace** with `HeroCinematic` (+ `HeroEditorial` support for light pages) | 72px H1 bottom-left, 72/300, ls −0.05em; lead 20px/300; CTAs 50px pills; video ≤6MB, poster, scrim gradient; no eyebrow/logo |
| `src/components/ProofBar.tsx` | **replace** with `StatTrio` | 120px stats, mono labels, light text |
| `src/components/WhoWeServe.tsx` | **replace** | becomes capability/registers content |
| `src/components/Problem.tsx` | **replace** | `ProblemStats` with three numbers at 120px; count-up; no cards |
| `src/components/Solution.tsx` | **replace** | `ProductPanel` + `FeatureRows`; no icon squares, no scale-105 |
| `src/components/HowItWorks.tsx` | **replace** | `MechanismFlow` 3 steps; no gradient-through-numbers connector |
| `src/components/Transparency.tsx` | **replace** | `EvidenceBlock` (dark, full-width) |
| `src/components/ValueProposition.tsx` | **replace** | `CapabilityGrid` |
| `src/components/Trust.tsx` | **replace** | `ComplianceStrip` + security band |
| `src/components/About.tsx` | **replace** | `FounderStory` (portrait, story, founder facts) |
| `src/components/Faq.tsx` | **replace** | `Accordion` with hairlines |
| `src/components/PilotOffer.tsx` | **replace** | `PilotTimeline` |
| `src/components/Contact.tsx` | **replace** | `ContactSection` (split) + `ContactForm` |

**Gate:** Phase 2 is not done until the homepage contains all 5 design-study motion patterns, one video, and the token system, and the production build passes.

---

## 5. Phase 3 — New pages (new files)

| New file | Route | Action |
|---|---|---|
| `src/app/[locale]/platform/page.tsx` | `/platform` | template A; lattice + architecture + capabilities + inputs + security + CTA |
| `src/app/[locale]/evidence/page.tsx` | `/evidence` | editorial + data; dataset, model facts, matrix, limitations, methodology |
| `src/app/[locale]/hospitals/page.tsx` | `/hospitals` | template C; outcomes, case video, workflows, why choose |
| `src/app/[locale]/pilot/page.tsx` | `/pilot` | offer + timeline + CSV schema + form |
| `src/app/[locale]/contact/page.tsx` | `/contact` | split form |
| `src/app/[locale]/cookies/page.tsx` | `/cookies` | legal + consent (if analytics adopted) |
| `src/components/sections/ProductPanel.tsx` | reuse across home/platform/evidence | SVG chart, ward rows, risk states |
| `src/components/sections/CaseStrip.tsx` | home + hospitals | filmstrip; only real stories |
| `src/components/sections/TabbedFeature.tsx` | home + hospitals | pills + 1200×600 card |
| `src/components/sections/Closer.tsx` | home | blurred media |
| `src/components/sections/ClosingCTA.tsx` | all | one sentence + one pill |
| `src/components/layout/Nav.tsx` | replace `Header` | used by new pages |
| `src/components/layout/Footer.tsx` | replace `Footer` | used by new pages |

**Content requirement:** `/platform` and `/evidence` content is largely new copy. Per the user's constraints it must not invent capabilities beyond the five or statistics beyond the register.

---

## 6. Phase 4 — Migration of existing pages

| File | Action |
|------|--------|
| `src/app/[locale]/about/page.tsx` | replace with server component + content module; keep founder, mission, values, clinical/operational distinction, location, stage, focus; CTA |
| `src/app/[locale]/team/page.tsx` | **delete route**, add `src/app/[locale]/team/route.ts`? (no — prefer static redirect) → implement via `next.config.js` redirects: `/en/team` → `/en/about#team`, `/it/team` → `/it/about#team` |
| `src/app/[locale]/careers/page.tsx` | replace design; keep content, forms |
| `src/app/[locale]/careers/[slug]/page.tsx` | replace design; keep JobPosting JSON-LD |
| `src/app/[locale]/blog/page.tsx` | replace design; keep pagination |
| `src/app/[locale]/blog/[slug]/page.tsx` | replace design; keep MDX |
| `src/app/[locale]/demo/page.tsx` | replace chrome; keep iframe contract (`?embed=1&lang=`) |
| `src/app/[locale]/privacy/page.tsx` | replace design; keep `privacyContent` |
| `src/app/[locale]/terms/page.tsx` | replace design; keep `termsContent` |
| `src/components/About.tsx` | delete (content now in content module) |
| `src/components/Contact.tsx` | delete from home; new version lives under `src/components/sections/ContactSection.tsx` or `src/components/contact/` |
| `src/components/CareerApplicationForm.tsx` | move or keep; restyle only |
| `src/components/JobCard.tsx` | move/replace |
| `src/components/BlogCard.tsx` | move/replace |
| `src/components/BlogSidebar.tsx` | move/replace |
| `src/components/mdx/*` | keep; restyle prose via token classes |
| `src/lib/legal.ts` | keep; edit copy only after legal sign-off |
| `src/lib/translations.ts` | after all consumers migrated, **delete** |

---

## 7. Phase 5 — Reliability & compliance hardening

| Area | File / action |
|------|---------------|
| Contact storage | `src/app/api/contact/route.ts` → Blob + Resend with explicit failure; keep honeypot; add origin/size/rate limit mirroring careers; add `aria-live`/`alert`; add consent |
| Cookie banner | `src/components/CookieBanner.tsx` → accept + reject + manage; version key; `/cookies` links locale-aware |
| Consent | contact form gains consent field (no new backend fields beyond what exists? — contact route must persist it) |
| Analytics | decision + implementation (Plausible recommended: lightweight, cookieless, GDPR-friendly) in layout + CookieBanner + privacy |
| Accessibility | audit fixes from §12 of `01`: contrast, landmarks, focus, motion, menu a11y, form a11y |
| Performance | `generateStaticParams`, font weights, `images.formats`, lazy loading, video budget, LCP/CLS targets; measure |
| Forms | add success/error messaging; honeypot stays; rate limits |
| SEO | canonical host single; hreflang everywhere; OG image; JSON-LD per page; sitemap/robots/feed fixes; `not-found` |

---

## 8. Phase 6 — Launch

| Gate | File / action |
|------|---------------|
| QA | route matrix × locale × viewport (1440, 1024, 768, 390); interaction matrix (carousel, tabs, accordion, nav scroll state, filmstrip keyboard) |
| Lighthouse | home, /platform, /pilot, /contact; targets: a11y 95+, SEO 100, perf 90+, CLS < 0.05 |
| SEO | run audit; submit sitemap; verify OG; hreflang; canonical |
| SEO/Motion | no console errors, no failed requests |
| Deploy | preview deploy → prod; monitor serverless invocations (static now helps); watch contact submissions after deploy |
| Rollback | keep old branches; redirect map only adds (no breaking path changes except `/team`) |

---

## 9. Master file action matrix

### 9.1 `src/`

| File | Phase | Action |
|------|-------|--------|
| `middleware.ts` | 1, 3 | refactor locale handling, add redirects |
| `context/LanguageContext.tsx` | 1, 3 | refactor locale source of truth |
| `app/admin/route.ts` | 4 | keep |
| `app/api/careers/apply/route.ts` | 5 | keep, add tests |
| `app/api/contact/route.ts` | 5, 7 | refactor |
| `app/api/decap/auth/route.ts` | 4 | keep |
| `app/api/decap/callback/route.ts` | 4 | keep |
| `app/feed.xml/route.ts` | 7 | refactor host |
| `app/robots.ts` | 7 | refactor host |
| `app/sitemap.ts` | 7 | refactor |
| `app/[locale]/about/layout.tsx` | 4, 7 | refactor metadata |
| `app/[locale]/about/page.tsx` | 4 | replace |
| `app/[locale]/blog/page.tsx` | 4 | replace |
| `app/[locale]/blog/[slug]/page.tsx` | 4 | replace |
| `app/[locale]/careers/page.tsx` | 4 | replace |
| `app/[locale]/careers/[slug]/page.tsx` | 4 | replace |
| `app/[locale]/demo/layout.tsx` | 4 | refactor |
| `app/[locale]/demo/page.tsx` | 4, 5 | replace chrome, keep iframe |
| `app/[locale]/globals.css` | 1, 2 | replace tokens |
| `app/[locale]/layout.tsx` | 1, 2, 7 | replace metadata/fonts/static params |
| `app/[locale]/page.tsx` | 2, 7 | replace composition |
| `app/[locale]/privacy/layout.tsx` | 7 | refactor metadata |
| `app/[locale]/privacy/page.tsx` | 7 | replace design |
| `app/[locale]/team/layout.tsx` | 3, 4 | delete / merge |
| `app/[locale]/team/page.tsx` | 4 | delete route, add redirect |
| `app/[locale]/terms/layout.tsx` | 7 | refactor metadata |
| `app/[locale]/terms/page.tsx` | 7 | replace design |
| `app/[locale]/platform/page.tsx` | **3** | new |
| `app/[locale]/evidence/page.tsx` | **3** | new |
| `app/[locale]/hospitals/page.tsx` | **3** | new |
| `app/[locale]/pilot/page.tsx` | **3** | new |
| `app/[locale]/contact/page.tsx` | **3** | new |
| `app/[locale]/cookies/page.tsx` | **3** | new (optional) |
| `app/[locale]/not-found.tsx` | 7 | new |
| `app/[locale]/opengraph-image.tsx` | 7 | new |

### 9.2 `src/components/`

| File | Phase | Action |
|------|-------|--------|
| `Header.tsx` | 1, 3, 4 | refactor → `layout/Nav.tsx` |
| `Footer.tsx` | 1, 3, 4 | refactor → `layout/Footer.tsx` |
| `Hero.tsx` | 2 | replace |
| `ProofBar.tsx` | 2 | replace |
| `WhoWeServe.tsx` | 2 | replace |
| `Problem.tsx` | 2 | replace |
| `Solution.tsx` | 2 | replace |
| `HowItWorks.tsx` | 2 | replace |
| `Transparency.tsx` | 2 | replace |
| `ValueProposition.tsx` | 2 | replace |
| `Trust.tsx` | 2 | replace |
| `About.tsx` | 2, 4 | replace |
| `Faq.tsx` | 2, 4 | replace |
| `PilotOffer.tsx` | 2 | replace |
| `Contact.tsx` | 2, 5 | replace |
| `BlogCard.tsx` | 4 | replace |
| `BlogSidebar.tsx` | 4 | replace |
| `JobCard.tsx` | 4 | replace |
| `CareerApplicationForm.tsx` | 4, 5 | replace design, keep logic |
| `CookieBanner.tsx` | 5, 7 | replace |
| `JsonLd.tsx` | 1, 7 | replace |
| `SkipLink.tsx` | keep | keep |
| `mdx/*` | 4 | keep, restyle |

### 9.3 `src/lib/`, `src/context/`, `src/hooks/`, root config, content, assets

| File | Phase | Action |
|------|-------|--------|
| `src/lib/translations.ts` | 1, 4, 6 | split → content modules; keep export until all consumers migrated; delete at end of Phase 4 |
| `src/lib/legal.ts` | 7 | keep; edit after legal sign-off |
| `src/lib/posts.ts` | 4 | keep |
| `src/lib/careers.ts` | 4 | keep |
| `src/lib/careers-validation.ts` | 5 | keep + test |
| `src/lib/application-store.ts` | 5 | keep + test |
| `src/lib/db.ts` | 5 | **replace/remove** |
| `src/context/LanguageContext.tsx` | 1, 3 | refactor |
| `src/middleware.ts` | 1, 3 | refactor |
| `next.config.js` | 1, 7 | add images/formats, CSP, poweredByHeader, redirects |
| `tailwind.config.ts` | 1, 2 | replace/extend |
| `postcss.config.js` | keep | keep |
| `tsconfig.json` | keep | keep |
| `.eslintrc.json` | 1, 6 | strictify |
| `package.json` | 1, 6 | scripts, deps |
| `.env.example` | 0, 1, 7 | vars |
| `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/feed.xml/route.ts` | 7 | refactor host |
| content/blog/**, content/careers/**, content/authors/** | 0, 4 | keep; copy edits only after sign-off |
| public/admin/config.yml | keep | keep |
| scripts/prune-careers.mjs | keep | keep |
| `.github/workflows/ci.yml` | 1, 6 | extend |
| `public/demo.html` | 4, 6 | self-host Chart.js / SRI, `lang` sync |
| `public/mindmedix_ai_cover.jpeg` | 7 | **move/copy** into `public/` |
| `public/logo.png`, `public/mindmedix-ai-logo-512.png` | 2, 7 | replace with optimized/SVG |
| `public/images/**` | 2, 6 | add hero video/poster, product stills, case images, closer frame |

---

## 10. New files to create (full list)

### Phase 1
- `src/content/site.ts`
- `src/content/claims.ts`
- `src/content/en/home.ts` (+ `it/home.ts`) and per-page modules as needed
- `src/lib/seo.ts`
- `src/app/[locale]/opengraph-image.tsx`
- `src/app/[locale]/not-found.tsx`
- `src/components/ui/*.tsx` (8 files)
- `src/components/layout/Nav.tsx`, `MobileMenu.tsx`, `Footer.tsx` (replace Header/Footer)
- `src/hooks/useInView.ts`, `src/hooks/useReducedMotion.ts`
- `src/components/motion/*.tsx` (8 files)

### Phase 2–3
- `src/app/[locale]/platform/page.tsx`, `evidence`, `hospitals`, `pilot`, `contact`, `cookies`
- `src/components/hero/HeroCinematic.tsx`, `HeroEditorial.tsx`, `HeroIndustry.tsx`
- `src/components/sections/*.tsx` (12 files)
- `src/components/layout/AnnouncementBar.tsx` (optional)

### Phase 5–6
- `src/app/api/contact/route.ts` rewrite in place; `src/lib/db.ts` delete.

---

## 11. Redirects

| From | To | Type | Reason |
|------|----|------|--------|
| `/en/team` | `/en/about#team` | **301** | duplicate company page |
| `/it/team` | `/it/about#team` | **301** | duplicate company page |
| `/en/` → `/it/` style duplicates handled by middleware | keep | — | single canonical |

No other permanent redirects are planned in Phase 1–4. Blog, careers, privacy, terms, demo, about paths remain.

---

## 12. Acceptance criteria

### Phase 0
- [ ] Clean tree before code changes.
- [ ] Claim register approved.

### Phase 1
- [ ] Build passes with new tokens/fonts/primitives.
- [ ] `generateStaticParams` works for `/en` and `/it`.
- [ ] OG image exists at `public/mindmedix_ai_cover.jpeg` (moved from root) and generates.
- [ ] Nav/Footer primitives render in a smoke page or via existing pages.

### Phase 2
- [ ] Homepage passes all ten "done" criteria from design study:
  1. ≤7,200px at 1440.
  2. exactly one `<video>` and ≥4 product visuals.
  3. display type 300 weight, −0.04 to −0.06em tracking.
  4. section padding from at least three of {80,100,120,180}.
  5. no card border.
  6. no coloured shadow.
  7. exactly one dark section.
  8. 200px word appears once.
  9. Lighthouse a11y 100.
  10. reduced-motion disables all non-essential animation.

### Phase 3
- [ ] Five new pages exist with the shared templates; no duplicate cards.

### Phase 4
- [ ] No page under `src/app/[locale]/` uses a removed component.
- [ ] `/team` redirects.

### Phase 5
- [ ] Contact flow: success + storage + email verified; no silent success.
- [ ] Consent + cookie banner consistent; `/cookies` exists.

### Phase 6
- [ ] Full QA matrix; Lighthouse gates; SEO re-audit; deploy.

---

## 13. Estimated effort (senior designer + senior frontend architect + senior engineer)

| Phase | Person-days (design + front + eng) |
|-------|-----------------------------------|
| 0 — Safety | 0.5 |
| 1 — Foundation | 4–6 |
| 2 — Homepage | 6–8 |
| 3 — New pages | 6–8 |
| 4 — Migration | 5–7 |
| 5 — Reliability | 4–6 |
| 6 — Launch QA | 2–3 |
| **Total** | **~28–39 person-days** |

This is design-heavy; frontend-leaning, not full-stack-heavy, because the backend already exists.

---

## 14. What stays untouched (explicit)

- `src/app/api/decap/*`, `src/app/admin/route.ts`.
- `src/lib/posts.ts`, `src/lib/careers*.ts`, `src/lib/application-store.ts` logic.
- `content/**` structure.
- `next-mdx-remote` setup and MDX components' intent.
- Vercel deployment model (besides adding `images` config).
- CI security job (besides adding tests).

---

## 15. Approval gates

The plan should not proceed past a gate without written approval:

1. **Gate 0 — Content:** claim register sign-off.
2. **Gate 1 — IA:** final page list, CTA, primary nav, keep/migrate `/blog` vs rename to `/insights`.
3. **Gate 2 — Design tokens:** dark/void + light/paper + signal colours approved.
4. **Gate 3 — Assets:** hero video budget, product visuals source, case images/permissions, team portraits.
5. **Gate 4 — Legal:** entity details, GDPR/EU AI Act wording, cookies/analytics, consent.
6. **Gate 5 — Content strategy:** copy for new pages (must not invent claims).
7. **Gate 6 — Engineering:** Phase 0 verification (`build`, `lint`, routes, careers flow, contact failure path).

---

## 16. Summary

- **Keep:** framework, CMS, blog, careers pipeline, legal content, demo, security headers, build.
- **Refactor:** locale system, tokens, nav/footer chrome, SEO layer, forms, legal wording, CI.
- **Replace:** all 13 home sections, hero, proof bar, 12 content sections, JSON-LD, contact storage, DB.
- **Add:** /platform, /evidence, /hospitals, /pilot, /contact, /cookies, custom 404, OG image, design-system primitives, motion library, content modules.
- **Risks:** dirty tree, i18n refactor, silent contact failure, claim inconsistencies, CMS scope, CSP, native module, analytics consent.

**Next step after your approval:** start Phase 0 (branch + commit + sign-off + baseline), then Phase 1.

---

*End of document 03 — file-by-file implementation plan.*
