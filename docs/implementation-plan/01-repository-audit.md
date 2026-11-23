# 01 — Repository Audit

**Repository:** `/home/sassi/Desktop/MindMedix-AI-Landing`
**Audited:** 23 November 2026
**Method:** full source read, `npm run build`, `npm run lint`, route inventory, rendered-site capture.
**No application files were modified.**

---

## 1. Stack & tooling

| Item | Value | Notes |
|------|-------|-------|
| Framework | **Next.js 14.2.35** | App Router, `src/app` |
| React | 18.3.1 | client components used heavily |
| Language | TypeScript 5.9.3 | strict mode (default) |
| Styling | Tailwind CSS 3.4.19 | + 51-line `globals.css` |
| PostCSS | 8.4.x + Autoprefixer | standard |
| Package manager | **npm** | `package-lock.json` present |
| Node | 20 in CI | no `.nvmrc`, no `engines` field |
| CMS | Decap CMS 3.15.1 | prebuilt bundle in `public/admin` (31 MB) |
| Email | Resend 6.9.2 | optional at runtime |
| Storage | Vercel Blob 2.8.2 | careers only |
| Database | better-sqlite3 12.6.2 | contact form only |
| Markdown | gray-matter + next-mdx-remote 6 | blog + careers |
| Lint | eslint 8 + `next/core-web-vitals` | `ignoreDuringBuilds: true` |
| Tests | **none** | no runner, no script |
| Deployment | Vercel-oriented | Blob, OAuth base URL, `.vercel` ignored |

### Scripts

```json
{
  "dev": "next dev",
  "dev:cms": "npx decap-server & next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "prune:careers": "node scripts/prune-careers.mjs"
}
```

There is no `typecheck`, `test`, `test:e2e` or `format` script.

### Build baseline (verified)

```
✓ Compiled successfully
✓ Generating static pages (16/16)
Route (app)                                  Size     First Load JS
├ ƒ /[locale]                                7.83 kB  123 kB
├ ƒ /[locale]/about                          2.5 kB   113 kB
├ ƒ /[locale]/blog                           1.34 kB  111 kB
├ ● /[locale]/blog/[slug]                    1.35 kB  117 kB
├ ƒ /[locale]/careers                        142 B    113 kB
├ ● /[locale]/careers/[slug]                 143 B    113 kB
├ ƒ /[locale]/demo                           516 B    111 kB
├ ƒ /[locale]/privacy                        1.34 kB  111 kB
├ ƒ /[locale]/team                           3.94 kB  114 kB
├ ƒ /[locale]/terms                          1.34 kB  111 kB
├ ƒ /api/contact                             0 B
├ ƒ /api/careers/apply                       0 B
├ ƒ /api/decap/auth                          0 B
├ ƒ /api/decap/callback                      0 B
├ ƒ /feed.xml                                0 B
├ ○ /admin                                   0 B
├ ○ /robots.txt
├ ○ /sitemap.xml
+ First Load JS shared by all                87.3 kB
ƒ Middleware                                 26.6 kB
```

**Key observation:** every marketing route is dynamic (`ƒ`). Only blog and career slugs are statically generated. There is no `generateStaticParams` for `[locale]`.

### Lint baseline

`npm run lint` exits 0 with **8 warnings**, all `@next/next/no-img-element`:

- `src/app/[locale]/blog/[slug]/page.tsx:146`
- `src/app/[locale]/team/page.tsx:47,102`
- `src/components/About.tsx:32`
- `src/components/BlogCard.tsx:15`
- `src/components/Footer.tsx:15`
- `src/components/Header.tsx:19`

Because `next lint` does not fail on warnings and CI does not pass `--max-warnings=0`, these are non-blocking.

---

## 2. Application architecture

```
src/
├─ middleware.ts                  locale redirect (it default)
├─ app/
│  ├─ admin/route.ts              serves public/admin/index.html with cache-busting
│  ├─ api/
│  │  ├─ contact/route.ts         JSON → SQLite + Resend
│  │  ├─ careers/apply/route.ts   multipart → validate → Blob + Resend
│  │  └─ decap/{auth,callback}    GitHub OAuth proxy
│  ├─ feed.xml/route.ts           RSS for all posts
│  ├─ robots.ts
│  ├─ sitemap.ts
│  └─ [locale]/
│     ├─ layout.tsx               root layout: font, LanguageProvider, JsonLd, CookieBanner
│     ├─ globals.css
│     ├─ page.tsx                 home (13 sections + footer)
│     ├─ about/{layout,page}.tsx  client page, layout metadata
│     ├─ team/{layout,page}.tsx   client page, layout metadata
│     ├─ careers/{page,[slug]}    server page + client form
│     ├─ blog/{page,[slug]}       server page + MDX
│     ├─ demo/{layout,page}.tsx   iframe of public/demo.html
│     ├─ privacy/{layout,page}    legal from lib/legal.ts
│     └─ terms/{layout,page}      legal from lib/legal.ts
├─ components/                    24 app components + mdx/
├─ context/LanguageContext.tsx
└─ lib/                           posts, careers, legal, translations, db, blob store
```

### Rendering model

| Route | Rendering | Why |
|-------|-----------|-----|
| `/[locale]` | Dynamic SSR | no `generateStaticParams` |
| `/[locale]/about` | Dynamic SSR | client component |
| `/[locale]/team` | Dynamic SSR | client component |
| `/[locale]/careers` | Dynamic SSR | reads `content/` at request time |
| `/[locale]/careers/[slug]` | SSG | `generateStaticParams` + `getOpenJob` |
| `/[locale]/blog` | Dynamic SSR | `searchParams` pagination |
| `/[locale]/blog/[slug]` | SSG | `generateStaticParams` |
| `/[locale]/demo` | Dynamic SSR | client component |
| `/[locale]/privacy`, `/terms` | Dynamic SSR | client layout chain |
| `/[locale]/...` | — | all inherit `LanguageProvider` (client) |

The client `LanguageProvider` wraps the whole body, so every page that uses `Header`, `Footer`, `SkipLink` or `CookieBanner` ships client JS. Copy in `translations.ts` is bundled into that JS.

### Content flow

```
content/blog/{en,it}/*.mdx  → lib/posts.ts  → /blog, /blog/[slug], /feed.xml, /sitemap.xml
content/careers/{en,it}/*.md → lib/careers.ts → /careers, /careers/[slug], /sitemap.xml
content/authors/*.md         → lib/posts.ts  → blog bylines
src/lib/legal.ts             → /privacy, /terms
src/lib/translations.ts      → all marketing sections + forms + nav + footer
src/components/*.tsx         → 13 home sections, several with their own local copy
```

**There are four content sources**, not one. Two are file-based, two are TypeScript objects. Only the file-based ones are editable in the CMS.

---

## 3. Routes

| Route | File | Type | Locale-aware | Indexable |
|-------|------|------|--------------|-----------|
| `/` | `app/[locale]/page.tsx` | marketing | yes | yes |
| `/about` | `app/[locale]/about/page.tsx` | marketing | yes | yes |
| `/team` | `app/[locale]/team/page.tsx` | marketing | yes | yes |
| `/careers` | `app/[locale]/careers/page.tsx` | marketing + list | yes | yes |
| `/careers/[slug]` | `app/[locale]/careers/[slug]/page.tsx` | detail + form | yes | yes |
| `/blog` | `app/[locale]/blog/page.tsx` | index | yes | yes |
| `/blog/[slug]` | `app/[locale]/blog/[slug]/page.tsx` | article | yes | yes |
| `/demo` | `app/[locale]/demo/page.tsx` | product demo | yes | yes |
| `/privacy` | `app/[locale]/privacy/page.tsx` | legal | yes | yes |
| `/terms` | `app/[locale]/terms/page.tsx` | legal | yes | yes |
| `/admin` | `app/admin/route.ts` | CMS | no | no |
| `/api/contact` | API | form | no | no |
| `/api/careers/apply` | API | form | no | no |
| `/api/decap/auth`, `/callback` | API | OAuth | no | no |
| `/feed.xml` | route | RSS | no | — |
| `/sitemap.xml` | route | sitemap | — | — |
| `/robots.txt` | route | robots | — | — |
| `not-found` | default | 404 | no | no |

**Missing:** `/platform`, `/evidence`, `/hospitals`, `/pilot`, `/contact`, `/cookies`, custom 404, security/DPA pages.

---

## 4. Component inventory

### 4.1 Layout & chrome

| File | Lines | Client | Purpose | Verdict |
|------|-------|--------|---------|---------|
| `Header.tsx` | 151 | yes | fixed dark nav, language toggle, 7 links, 2 CTAs, mobile panel | **replace** |
| `Footer.tsx` | 75 | yes | logo, 9 links, LinkedIn, copyright | **replace** |
| `SkipLink.tsx` | 14 | yes | skip to `#main-content` | keep |
| `CookieBanner.tsx` | 64 | yes | accept-only consent bar | **refactor** |
| `JsonLd.tsx` | 135 | no | global schema graph | **replace** |

### 4.2 Home sections (13)

| File | Lines | Client | Content source | Verdict |
|------|-------|--------|----------------|---------|
| `Hero.tsx` | 82 | yes | `translations.hero` | replace |
| `ProofBar.tsx` | 31 | yes | `translations.proofBar` | replace |
| `WhoWeServe.tsx` | 34 | yes | `translations.whoWeServe` | replace |
| `Problem.tsx` | 39 | yes | `translations.problem` | replace |
| `Solution.tsx` | 62 | yes | `translations.solution` | replace |
| `HowItWorks.tsx` | 63 | yes | `translations.howItWorks` | replace |
| `Transparency.tsx` | 102 | yes | **local copy object** | replace with Evidence |
| `ValueProposition.tsx` | 41 | yes | `translations.value` | replace |
| `Trust.tsx` | 45 | yes | `translations.trust` | replace |
| `About.tsx` | 94 | yes | `translations.about` | replace |
| `Faq.tsx` | 72 | yes | `translations.faq` | refactor |
| `PilotOffer.tsx` | 62 | yes | **local copy object** | replace |
| `Contact.tsx` | 226 | yes | `translations.contact` | refactor |

### 4.3 Content & forms

| File | Lines | Client | Purpose | Verdict |
|------|-------|--------|---------|---------|
| `BlogCard.tsx` | 54 | no | post card | refactor |
| `BlogSidebar.tsx` | 142 | no | categories, recent posts | refactor |
| `JobCard.tsx` | 60 | no | role card | refactor |
| `CareerApplicationForm.tsx` | 308 | yes | multipart form + validation | keep logic, restyle |
| `mdx/index.tsx` + 6 components | 86 | mixed | MDX renderers | keep, restyle |

### 4.4 Libraries

| File | Lines | Purpose | Verdict |
|------|-------|---------|---------|
| `lib/translations.ts` | **678** | all marketing copy, 2 locales | **split + rewrite** |
| `lib/legal.ts` | 175 | privacy + terms content | keep, edit |
| `lib/posts.ts` | 119 | blog MDX + authors | keep |
| `lib/careers.ts` | 131 | job frontmatter, open/closed logic | keep |
| `lib/careers-validation.ts` | 163 | CV validation | keep |
| `lib/application-store.ts` | 168 | Blob + local fallback | keep, harden |
| `lib/db.ts` | 73 | SQLite contact store | **replace** |
| `context/LanguageContext.tsx` | 61 | locale state | **refactor** |
| `middleware.ts` | 41 | locale redirect | **refactor** |

### 4.5 Repetition without abstraction

| Pattern | Count | Files |
|---------|-------|-------|
| `py-24 px-6` | 10 | Problem, Solution, HowItWorks, Transparency, ValueProposition, Trust, About, Faq, PilotOffer, Contact |
| `max-w-6xl` | 10 | same |
| blue uppercase eyebrow | 13 | all home sections |
| `font-semibold` | 38 | all |
| `rounded-xl` | 14 | 7 files |
| `border-white/5` | 16 | 8 files |
| `hover:border-[#2d8cff]` | 7 | 6 files |
| accent shadow | 3 | Hero, Solution, PilotOffer |

Every section re-implements the same card by hand. That is why radii drift (8/12/16), tracking drifts (0.05em/0.1em), and backgrounds drift (`/30`, `/40`, `/50`, `bg-white/5`).

---

## 5. Styling system

### Actual tokens (`src/app/[locale]/globals.css`)

```css
--bg-dark: #0a1929;
--bg-card: #0d2137;
--accent-blue: #2d8cff;
--accent-blue-dim: rgba(45, 140, 255, 0.15);
--text-primary: #f8fafc;
--text-muted: #94a3b8;
--border-subtle: rgba(148, 163, 184, 0.12);
```

Tailwind extends a 10-step `primary` ramp and a 3-step `accent` ramp — **13 colour tokens, of which 4 are used**.

### Type scale (measured)

| Element | Size | Weight | LH | LS | Colour |
|---------|------|--------|----|----|--------|
| H1 hero | 60 | **600** | 60 | −1.5px | `#fff` |
| H2 section | 36 | **600** | 40 | normal | `#fff` |
| H2 small | 24 | **600** | 32 | normal | `#fff` |
| H3 card | 18 | **600** | 28 | normal | `#fff` |
| H4 | 16 | **600** | 24 | normal | `#fff` |
| Lead | 18 | 400 | 28 | normal | `#e2e8f0` |
| Body | 16 | 400 | 26 | normal | `#94a3b8` |
| Small | 14 | 400 | 22.75 | normal | `#94a3b8` |
| Eyebrow | 14 | **500** | 20 | +0.7px | `#2d8cff` |
| Micro | 12 | 400 | 19.5 | normal | `#64748b` |

Problems:

- ratio 60 → 36 → 18 is a single 1.67× step, with no 24/26/32/42/48/64/72 rungs;
- every heading is 600, so weight carries no hierarchy;
- tracking is `normal` on every heading except H1;
- 12px `#64748b` on `#0a1929` = **3.2:1** — fails AA for body text and is used for source notes and footer meta.

### Spacing

- section padding: `py-24 px-6` = 96/24px on 10 of 13 sections;
- content width: `max-w-6xl` = **1,152px**;
- effective gutter at 1440: **144px**;
- card padding: 24px;
- grid gaps: 24/32/64px.

One section padding value for the whole page means no tempo. The reference uses 80/100/120/180.

### Colour semantics

`#2d8cff` currently does **nine jobs**: eyebrow, icon, link, CTA fill, glow, border, number, hover, focus ring. When one blue means everything, it means nothing.

`emerald` appears once in `Trust.tsx` (four icons) and once in `JobCard` (remote chip) and never returns. It is neither semantic nor systematic.

### Motion

- `html { scroll-behavior: smooth }`
- `animate-ping` on the header's green "live demo" dot
- `group-hover:scale-105` on Solution stat numbers
- `group-hover:scale-105` on team portraits
- no `prefers-reduced-motion` block
- no scroll reveals, no video, no parallax, no page transitions

---

## 6. i18n implementation

### Current flow

```
Request /about
  → middleware: no locale prefix → Accept-Language starts with "en" ? /en/about : /it/about
  → app/[locale]/layout.tsx reads params.locale
  → LanguageProvider initialLocale = params.locale
  → Header/Footer/sections read translations[locale]
  → setLocale(new): localStorage.setItem + router.push(replace first path segment)
```

### Defects

| # | Defect | File | Impact |
|---|--------|------|--------|
| 1 | `localStorage` is written but never read on load | `LanguageContext.tsx:32` | user preference is ignored on return visits; Accept-Language wins |
| 2 | `setLocale` drops the query string | `LanguageContext.tsx:47` | `/blog?page=2` → `/en/blog` |
| 3 | `params.locale` effect can desync state during navigation | `LanguageContext.tsx:25-30` | stale copy flash |
| 4 | No validation of `[locale]` segment | `middleware.ts`, pages | `/fr` renders Italian copy with `lang="it"` |
| 5 | Hardcoded English strings | `about/page.tsx` breadcrumb, `team/page.tsx` "About Us", "LinkedIn Profile", "Founder", "Tech", "Clinical", `careers/page.tsx` "Home" | mixed language |
| 6 | `/?request=paper#contact` link has no locale | `about/page.tsx:122` | middleware may redirect to the wrong locale |
| 7 | `/privacy` links in CookieBanner and Contact have no locale | `CookieBanner.tsx:47`, `Contact.tsx:200` | same |
| 8 | `(t as any)` used to access untyped keys | `Solution.tsx:41`, `ProofBar.tsx:9`, `About.tsx:112`, `team/page.tsx` | typos become runtime undefined |
| 9 | Two copy sources: `translations.ts` + local objects in `Transparency` and `PilotOffer` | — | translators cannot find all copy |
| 10 | `html lang` is correct, but iframe `demo.html` is always `lang="en"` | `public/demo.html:2` | a11y |
| 11 | No `hreflang` on most pages | metadata overrides | SEO |
| 12 | `about` page metadata is English-only and static | `about/layout.tsx` | Italian SERP shows English title |

The locale system works well enough for 8 pages. It will not survive 11 pages plus per-page dictionaries without a refactor.

---

## 7. Content & CMS

### Sources

| Source | Format | Editable in Decap | Used by |
|--------|--------|-------------------|---------|
| `content/blog/{en,it}` | MDX | yes | blog, feed, sitemap |
| `content/careers/{en,it}` | MD | yes | careers, sitemap |
| `content/authors` | MD | yes | blog bylines |
| `src/lib/legal.ts` | TS object | no | privacy, terms |
| `src/lib/translations.ts` | TS object | no | all marketing |
| local objects | TS | no | Transparency, PilotOffer |

### Decap configuration

- GitHub backend, `repo: MindMedix-AI/mindmedix-web`, `branch: main`
- `base_url` and `site_url`: `https://www.mindmedixai.health`
- editorial workflow enabled
- media folder `public/images/blog`
- collections: `blog_en`, `blog_it`, `authors`, `careers_en`, `careers_it`
- OAuth via `/api/decap/auth` + `/api/decap/callback`

**Implication:** if the redesign puts marketing copy in code, the client cannot edit the homepage in the CMS. That is a legitimate choice, but it must be explicit. If the client expects CMS editing of the new pages, each page needs a `content/pages/*.json` collection and a schema — a significant extra phase.

### Legal content

`lib/legal.ts` has 9 sections each for privacy and terms, in both languages. It says:

- analytics cookies are used;
- contact data is kept 24 months;
- candidate data is kept 6 months;
- CVs are stored on Vercel Blob and notified via Resend;
- data is processed in the EU.

But:

- **no analytics is implemented**;
- the cookie banner says "essential cookies" only;
- the banner has **no reject** option;
- there is no `/cookies` page;
- there is no consent checkbox on the contact form (careers has one).

This is a live inconsistency, not a redesign issue.

---

## 8. Assets

| File | Size | Used by | Problem |
|------|------|---------|---------|
| `public/logo.png` | **2.1 MB** | JSON-LD, Decap `logo_url` | huge; crawler fetch |
| `public/mindmedix-ai-logo-512.png` | 112 KB | Header, Footer | PNG at 40/80px |
| `public/apple-icon.png`, `icon.png`, `favicon.png` | 112 KB each | metadata | three near-duplicates |
| `public/images/hero-bg.jpg` | 519 KB | Hero | static, generic |
| `public/images/founder.jpg` | 133 KB | About, Team | small portrait |
| `public/images/doctor.jpeg` | 108 KB | Team | advisor portrait |
| `public/images/asma.jpeg` | 13 KB | Team | advisor portrait |
| `public/images/blog/` | 4 KB | blog | empty |
| `public/demo.html` | 72 KB | `/demo` iframe | loads Chart.js from jsDelivr |
| `public/MindMedix_Sample_Report.pdf` | 24 KB | not linked anywhere | unused proof asset |
| `public/admin/` | **31 MB** | `/admin` | Decap bundle |
| `public/mindmedix_ai_cover.jpeg` | **missing** | OG/Twitter/blog/careers | **broken social previews** |

**No video. No product screenshot. No diagram. No customer photograph. No partner logo. No team portrait at display size.**

The strongest visual asset in the repository is `public/demo.html` — a working dashboard with ward risk states, a prediction engine, feature importance and validation results. It is buried inside an iframe on a secondary route.

---

## 9. Forms & APIs

### 9.1 Contact

**Client:** `src/components/Contact.tsx` (226 lines)

- fields: name, email, organization, interest select, message, hidden honeypot `website`
- no consent checkbox
- no `aria-describedby`, no `role="alert"` on error, no `aria-live` on success
- focus style is `focus:border-[#2d8cff]/50` only (weak)
- success replaces the whole section

**Server:** `src/app/api/contact/route.ts`

```
POST JSON
  → honeypot check
  → name/email presence check
  → saveContact()  [SQLite; returns -1 on any failure]
  → Resend if configured
  → 200 { success: true, id }
```

| Risk | Detail |
|------|--------|
| Data loss | SQLite on Vercel is ephemeral; `saveContact` swallows errors |
| False success | If Resend is unset and SQLite fails, the route still returns 200 |
| Spam | No rate limit, no origin check, no payload size limit, no email format check |
| Privacy | No consent, no retention job, no deletion path |
| Native module | `better-sqlite3` is a native dependency; `@types/better-sqlite3` is in production deps |

### 9.2 Careers

**Client:** `CareerApplicationForm.tsx` (308 lines) — consent checkbox, CV file input, multipart POST.

**Server:** `api/careers/apply/route.ts`

- origin check (`origin` vs `x-forwarded-host`)
- content-type check
- content-length cap
- in-memory rate limit: 5/hour/IP
- honeypot
- validation via `careers-validation.ts`
- job must be open
- stores CV + JSON record in Vercel Blob (private), with local fallback
- sends Resend email with CV attachment and 7-day signed URL
- returns 503 if neither storage nor email worked

This is the **better-designed** of the two flows and should be the template for contact.

| Risk | Detail |
|------|--------|
| Rate limit | in-memory `Map` is per-instance; not durable on Vercel |
| IP source | trusts `x-forwarded-for` / `x-real-ip` |
| Local fallback | writes to `data/` (gitignored) in dev |
| Retention | `scripts/prune-careers.mjs` is manual; no cron |
| Consent | captured (`consentAt`), good |

### 9.3 Demo

`public/demo.html` is a standalone 72 KB HTML app:

- loads Chart.js 4.4.0 from `cdn.jsdelivr.net` (no SRI);
- has its own header, nav, language toggle, hero, ward table, prediction engine, validation and how-it-works;
- `?embed=1` hides its header;
- `?lang=en|it` switches copy;
- all data is synthetic.

It is a genuine product artefact and should be promoted, not hidden. But it is not React, not typed, not tested, and depends on a CDN.

---

## 10. SEO & metadata

### What works

- `metadataBase` set
- title template `%s | MindMedix AI`
- OpenGraph + Twitter card on the root layout
- `robots.ts` with sitemap and AI-bot allowances
- `sitemap.ts` with pages, posts and jobs
- `feed.xml`
- `JobPosting` JSON-LD on career detail
- `BlogPosting` JSON-LD on post detail
- canonical on most pages
- `alternates.types` RSS link

### Defects

| # | Defect | Evidence | Impact |
|---|--------|----------|--------|
| 1 | OG image 404 | `mindmedix_ai_cover.jpeg` missing | no social preview anywhere |
| 2 | Canonical host mismatch | code uses `mindmedixai.health`; Decap/env use `www.` | duplicate host signals |
| 3 | `hreflang` lost on most pages | page-level `alternates` replaces layout `languages` | weak international targeting |
| 4 | `/about` has no canonical | `about/layout.tsx` metadata lacks `alternates` | duplicate/indexation ambiguity |
| 5 | `/about` metadata is English-only | static `metadata` export | Italian SERP mismatch |
| 6 | Global `FAQPage` schema on every page | `JsonLd.tsx` in root layout | invalid/irrelevant structured data on legal pages |
| 7 | Global `HowTo` schema on every page | same | same |
| 8 | `BreadcrumbList` is always Home → Team | `JsonLd.tsx:75-83` | wrong breadcrumbs on every page |
| 9 | `SearchAction` points to `?q=` with no search | `JsonLd.tsx:66-71` | invalid potential action |
| 10 | `MedicalOrganization` type | `JsonLd.tsx:42` | the product is not a medical provider; `Organization` is accurate |
| 11 | `foundingDate: 2024` vs `Gennaio 2026` | `JsonLd.tsx:47` vs `translations.ts:157` | factual inconsistency |
| 12 | Sitemap includes bare base URL + `/en` + `/it` | `sitemap.ts:57-62` | three home URLs |
| 13 | Sitemap `lastModified` is one shared date | `sitemap.ts:9-11` | low trust signal |
| 14 | `robots` sitemap uses non-www | `robots.ts:28` | host mismatch |
| 15 | Feed `<language>en</language>` for mixed content | `feed.xml/route.ts` | minor |
| 16 | No custom 404 | default Next page | brand/UX |
| 17 | No `og:image` fallback for posts without images | `blog/[slug]` uses missing cover | broken cards |

**The single highest-ROI SEO fix is the OG image.** It takes an hour and affects every share.

---

## 11. Responsive implementation

- Tailwind default breakpoints (`sm 640`, `md 768`, `lg 1024`, `xl 1280`).
- Mobile nav appears below `lg`; the desktop nav has 7 links + language toggle + 2 CTAs — it is already crowded at 1024–1280.
- Hero: `min-h-[90vh]`, centred, `max-w-5xl`; no fluid type (`clamp`).
- Home sections: `py-24 px-6`, `max-w-6xl`, grid collapse at `md`/`lg`.
- `team` page: `md:grid-cols-2`, `sm:flex-row` cards.
- `careers` page: `sm:grid-cols-2 lg:grid-cols-4` culture, `md:grid-cols-2` roles.
- `demo`: `100dvh` with `pt-[72px]` hardcoded to the current header height.
- No container queries, no `dvh` elsewhere, no `text-wrap: balance` except a utility class used in careers.

**Fragile coupling:** the demo's `pt-[72px]` assumes the header stays exactly 72px. Any nav redesign breaks it.

---

## 12. Accessibility

### What works

- global `*:focus-visible { outline: 2px solid var(--accent-blue); outline-offset: 2px }`
- skip link
- `html lang` switches with locale
- form labels are real `<label htmlFor>`
- FAQ buttons have `aria-expanded`
- language toggle has `aria-pressed` and flag `aria-hidden`
- decorative images have empty alt in some places
- `main` has `tabIndex={-1}` on several pages

### Defects

| # | Defect | Location | Severity |
|---|--------|----------|----------|
| 1 | `#64748b` on `#0a1929` = 3.2:1 at 12px | Problem footnote, footer meta, many `text-slate-500` | **AA fail** |
| 2 | Footer inside `<main>` | `app/[locale]/page.tsx` | landmark violation |
| 3 | `main` has no `id="main-content"` on `/about`, `/team`, `/demo` | those pages | skip link target missing |
| 4 | Mobile menu has no `aria-expanded`, `aria-controls`, Escape, focus trap or scroll lock | `Header.tsx:105-110` | keyboard/screen-reader fail |
| 5 | Cookie banner is `role="dialog"` but not modal and has no focus management | `CookieBanner.tsx:40` | focus can escape behind it |
| 6 | Contact error has no `role="alert"`; success has no `aria-live` | `Contact.tsx` | screen readers miss state |
| 7 | Contact inputs have no `aria-describedby` for errors | `Contact.tsx` | same |
| 8 | `prefers-reduced-motion` not handled anywhere | `globals.css` | motion-sensitive users |
| 9 | `animate-ping` runs indefinitely | `Header.tsx:64` | distraction |
| 10 | `group-hover:scale-105` on text | `Solution.tsx:47` | motion + layout shift |
| 11 | Accordion panel lacks `role="region"` / `aria-labelledby` | `Faq.tsx` | minor |
| 12 | No `aria-current` on active nav link | `Header.tsx` | minor |
| 13 | Iframe `demo.html` always `lang="en"` | `public/demo.html:2` | a11y |
| 14 | No visible focus on inputs beyond a 50%-opacity border | `Contact.tsx` | weak |

The global focus ring is genuinely good and should survive the redesign.

---

## 13. Performance

| Item | Current | Issue |
|------|---------|-------|
| First Load JS | 111–123 kB | acceptable, but every section is client |
| Shared JS | 87.3 kB | React + Next runtime |
| Middleware | 26.6 kB | runs on every non-static request |
| Fonts | IBM Plex Sans 300/400/500/600/700 | 5 weights; only 3 are needed |
| Hero image | 519 KB JPEG → next/image | optimized at runtime, not at build |
| Header logo | 112 KB PNG at 40px | should be SVG/WebP |
| JSON-LD logo | 2.1 MB PNG | crawler cost |
| Demo | 72 KB + Chart.js CDN | iframe; CDN dependency |
| Static generation | marketing pages dynamic | unnecessary SSR |
| Lazy loading | most `<img>` eager | blog/team images |
| `next.config` images | default (WebP only) | AVIF not enabled |
| Third-party | Chart.js CDN in demo | no SRI, no self-host |

**Biggest wins, in order:**

1. `generateStaticParams` for `['en','it']` + server-rendered copy.
2. Replace 112 KB PNG logo with SVG.
3. Reduce font weights to 300/400/500 (+ mono 400).
4. Add `images.formats: ['image/avif','image/webp']`.
5. Self-host Chart.js in the demo or remove the CDN.
6. Replace `<img>` with `next/image` where the source is local.

---

## 14. Security & privacy

### Present

- HSTS, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`
- honeypots on both forms
- origin check on careers
- file type/size validation on careers
- private Blob storage + signed URLs
- HTML escaping in both email templates
- `data/` gitignored
- OAuth callback proxy

### Missing / weak

| # | Issue | Impact |
|---|-------|--------|
| 1 | No CSP | XSS surface, especially with JSON-LD inline scripts and Decap |
| 2 | `X-Frame-Options: SAMEORIGIN` but demo uses same-origin iframe — okay, but no `frame-ancestors` in CSP | weaker clickjacking defense |
| 3 | Contact route has no rate limit/origin/size checks | spam + abuse |
| 4 | In-memory rate limit on careers | bypass across serverless instances |
| 5 | No consent on contact form | GDPR transparency gap |
| 6 | Cookie banner has no reject | GDPR/ePrivacy gap |
| 7 | Privacy policy claims analytics that do not exist | legal inconsistency |
| 8 | No retention job for contact data | storage limitation gap |
| 9 | `better-sqlite3` stores PII on ephemeral disk | unclear retention/deletion |
| 10 | No `poweredByHeader: false` | minor fingerprinting |
| 11 | `eslint.ignoreDuringBuilds: true` | lint regressions can ship |
| 12 | No dependency audit in CI | supply chain |
| 13 | `decap-cms-app` in production dependencies but unused by the app | install surface |

---

## 15. Tests & CI

### Tests

**None.** No Jest, Vitest, Playwright, Cypress, Testing Library, or `__tests__` directory. No `test` script.

The riskiest untested paths:

- contact submission (including the silent-failure case);
- careers application (multipart, CV validation, Blob, Resend);
- locale switching;
- MDX rendering;
- sitemap/feed generation;
- redirects.

### CI

`.github/workflows/ci.yml`:

- `quality`: paths-filter → `npm ci` → `npm run lint` → `npm run build` (skipped for content-only changes)
- `security`: CodeQL for javascript-typescript
- no typecheck step (build covers it)
- no tests
- no Lighthouse
- no link check
- no `--max-warnings=0`

Dependabot runs weekly for npm and GitHub Actions.

---

## 16. Problem ranking

Ranked by user/business impact, not by effort.

| Rank | Problem | Type | Why it matters |
|------|---------|------|----------------|
| 1 | Broken OG image on every page | SEO/trust | every share is blank |
| 2 | Contact form can silently lose leads | revenue | the primary conversion path is unreliable |
| 3 | Claim inconsistencies (34 wards/hospitals, 2024/2026, SOC 2) | trust/legal | enterprise buyers verify |
| 4 | Generic visual language | brand | the site reads as an AI template, not a hospital platform |
| 5 | IA too thin for 5 capabilities | product | buyers cannot find platform/evidence/pilot |
| 6 | No product visuals or video | conversion | the product is invisible |
| 7 | i18n dual source + hardcoded strings | UX/SEO | mixed-language pages |
| 8 | Marketing pages dynamic | performance | unnecessary SSR |
| 9 | Cookie/consent inconsistency | legal | GDPR/ePrivacy exposure |
| 10 | No tests on forms | reliability | regressions ship silently |
| 11 | No CSP | security | XSS surface |
| 12 | Accessibility gaps (contrast, menu, motion) | compliance | public-sector procurement |
| 13 | `translations.ts` monolith | maintainability | every change touches 678 lines |
| 14 | Uncommitted careers work | delivery | merge risk |

---

## 17. What is genuinely good (keep it)

1. **The evidence.** `Transparency.tsx` names the dataset, the algorithm, the validation method, the sample count, the recall and the F1. That is rare and valuable.
2. **The pilot offer.** "Give us the CSV, get a report in 48 hours, zero risk" is a strong, low-friction enterprise offer.
3. **The careers pipeline.** Origin check, validation, private Blob storage, signed URLs, consent capture, retention script. This is the model for the contact flow.
4. **The CMS.** Decap with editorial workflow, blog and careers collections, OAuth proxy.
5. **The demo.** A working product artefact with ward risk, a prediction engine and validation results.
6. **The legal content.** Nine sections per document, both languages, with retention and data-subject rights.
7. **The global focus ring and skip link.** Correct and often missing.
8. **Security headers.** A good baseline; needs CSP.
9. **The build.** Clean, typed, 16 routes, no errors.
10. **The Italian-first positioning.** A real differentiator against English-only competitors.

---

## 18. Root cause

The site was built **section by section, each one solved independently**. That is why:

- every section re-declares `py-24 px-6 max-w-6xl`;
- every section invents its own card;
- every section adds the same blue eyebrow because the previous one had it;
- radii drift from 8 to 12 to 16;
- a green appears once and never returns;
- copy lives in four places;
- there is no token layer, no component layer and no layout primitive.

The fix is not a redesign of 13 sections. It is **a design system plus 12 shared sections**, then a page-by-page migration. That is the plan in `03-file-by-file-plan.md`.
