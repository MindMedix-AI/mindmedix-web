# 02 — Reuse, Refactor, Replace, Risks

This document decides what survives the upgrade. It is deliberately conservative: working functionality is kept, visual one-offs are replaced, and every claim is gated.

---

## 1. Reuse as-is

These files are correct enough to keep with no structural change.

| File | Why |
|------|-----|
| `src/lib/posts.ts` | clean file-based MDX reader, locale-aware, used by blog/feed/sitemap |
| `src/lib/careers.ts` | clean frontmatter reader with open/closed logic |
| `src/lib/careers-validation.ts` | CV type/size/field validation |
| `src/lib/application-store.ts` | private Blob storage + local dev fallback + signed URLs |
| `src/app/api/careers/apply/route.ts` | origin check, rate limit, honeypot, 503 on total failure |
| `src/app/api/decap/auth/route.ts` | OAuth proxy |
| `src/app/api/decap/callback/route.ts` | OAuth callback |
| `src/app/admin/route.ts` | serves the Decap bundle with cache busting |
| `src/components/SkipLink.tsx` | correct |
| `src/components/mdx/*` | MDX renderers; only styling needs to follow the new prose scale |
| `src/app/feed.xml/route.ts` | works; only base URL/language need fixing |
| `src/app/robots.ts` | works; only host needs fixing |
| `scripts/prune-careers.mjs` | retention job; needs scheduling, not rewriting |
| `.github/workflows/ci.yml` | works; needs tests/typecheck/lint strictness added |
| `next.config.js` headers | keep the five headers; add CSP and `poweredByHeader: false` |
| `content/**` | keep all posts, jobs and authors |
| `public/demo.html` | keep as the product demo; restyle only the wrapper |
| `public/MindMedix_Sample_Report.pdf` | keep; link it from Evidence/Pilot |

---

## 2. Refactor (keep the logic, change the surface)

| File | What changes | What must not break |
|------|--------------|---------------------|
| `src/context/LanguageContext.tsx` | URL is the source of truth; read `localStorage` on mount; preserve query string; validate locale | language toggle on every route |
| `src/middleware.ts` | explicit locale list, cookie/Accept-Language order, redirect map, no dot-path hack | `/admin`, `/api`, `/_next`, static assets |
| `src/components/Header.tsx` | rename to `layout/Nav.tsx`; 6 links; scroll state; accessible mobile panel | all existing links, language toggle, CTA |
| `src/components/Footer.tsx` | 5-column footer + giant wordmark + compliance line | privacy/terms/careers/blog links |
| `src/components/Contact.tsx` | split into `ContactForm` + `ContactSection`; add consent, `aria-live`, proper focus | POST `/api/contact` contract |
| `src/components/CookieBanner.tsx` | accept + reject + manage; versioned consent; locale links | localStorage key or migration |
| `src/components/Faq.tsx` | hairline accordion, `aria-controls`, `role="region"` | `translations.faq` content |
| `src/components/BlogCard.tsx` | new card, `next/image`, 16:9 | post fields |
| `src/components/BlogSidebar.tsx` | new type scale, category links | `getCategories` |
| `src/components/JobCard.tsx` | new row/card, hairline | `Job` fields |
| `src/components/CareerApplicationForm.tsx` | new field styling, keep validation/consent/upload | multipart contract |
| `src/app/[locale]/blog/page.tsx` | new layout, keep pagination/category searchParams | URLs `?page=&category=` |
| `src/app/[locale]/blog/[slug].tsx` | new article layout, prose scale, `next/image` | MDX components, prev/next |
| `src/app/[locale]/careers/page.tsx` | new layout, keep jobs/general application | `getJobs`, anchors |
| `src/app/[locale]/careers/[slug]/page.tsx` | new detail layout, keep JobPosting JSON-LD | `getOpenJob`, form |
| `src/app/[locale]/privacy/page.tsx` | new legal layout, TOC optional | `privacyContent` |
| `src/app/[locale]/terms/page.tsx` | same | `termsContent` |
| `src/app/[locale]/demo/page.tsx` | remove hardcoded `72px`; use `--nav-h`; add loading/error state | `demo.html?embed=1&lang=` |
| `src/lib/legal.ts` | fix analytics/cookies wording, add entity details, add last-updated | section count/type |
| `src/app/sitemap.ts` | canonical host, per-page lastmod, new routes, no duplicate home | existing URLs |
| `src/app/feed.xml/route.ts` | canonical host, `xml:lang`, escaping | post URLs |
| `src/app/robots.ts` | canonical host | sitemap URL |
| `src/app/[locale]/layout.tsx` | font weights, `generateStaticParams`, metadata, skip target | `LanguageProvider`, `JsonLd`, `CookieBanner` |
| `src/app/[locale]/page.tsx` | new section composition; footer outside `<main>` | section anchors used by nav |
| `package.json` | scripts (`typecheck`, `test`, `test:e2e`, `lint:strict`), dependency cleanup | build/start |
| `next.config.js` | `images.formats`, `poweredByHeader`, CSP, redirects | headers, Decap, JSON-LD |
| `.github/workflows/ci.yml` | typecheck, tests, `--max-warnings=0`, link check | content-only fast path |
| `public/demo.html` | self-host Chart.js or add SRI; `lang` sync; remove CDN dependency | demo interactions |

---

## 3. Replace (new implementation, same or new content)

| Current | Replacement | Reason |
|---------|-------------|--------|
| `Hero.tsx` | `HeroCinematic` / `HeroEditorial` | centred stock hero, glow blobs, 3 CTAs |
| `ProofBar.tsx` | `StatTrio` | 4 small stats in a band; no hierarchy |
| `WhoWeServe.tsx` | `CapabilityTabs` or `Registers` | 4 chips that carry no information |
| `Problem.tsx` | `ProblemStats` | 4 bordered cards; the numbers should be 120px |
| `Solution.tsx` | `ProductPanel` + `FeatureRows` | icon squares + 4 equal stat boxes |
| `HowItWorks.tsx` | `MechanismFlow` | gradient line through the numbers |
| `Transparency.tsx` | `EvidenceBlock` (dark) | proof buried in two cards at y=3,713 |
| `ValueProposition.tsx` | `CapabilityGrid` | 3 identical cards |
| `Trust.tsx` | `ComplianceStrip` + `SecuritySection` | green one-off icons |
| `About.tsx` | `FounderStory` | gradient founder card, 48px avatar |
| `PilotOffer.tsx` | `PilotTimeline` | 3-card pricing grammar for one offer |
| `JsonLd.tsx` | `lib/seo.ts` + per-page graph | global FAQ/HowTo/Breadcrumb on every page |
| `lib/db.ts` | Blob/email store with explicit failure | SQLite on serverless |
| `lib/translations.ts` | `content/{en,it}/*.ts` per page + typed dictionary | 678-line monolith |
| `public/mindmedix-ai-logo-512.png` | SVG wordmark + favicon set | 112 KB PNG at 40px |
| `public/logo.png` (2.1 MB) | optimized 512px PNG/WebP | crawler cost |
| `public/images/hero-bg.jpg` | hero video + poster (or graded still) | generic stock |
| `app/[locale]/about/page.tsx` | server component + content module | client page ships copy |
| `app/[locale]/team/page.tsx` | redirect to `/about#team` | duplicate company page |
| `app/[locale]/team/layout.tsx` | delete after redirect | — |

---

## 4. Delete

| Item | Reason | Replacement |
|------|--------|-------------|
| Hero glow blobs (`Hero.tsx:25-26`) | the 2023–24 AI cliché | graded media |
| Blue uppercase eyebrow on 13 sections | a tic, not a system | mono label, max 2 per page |
| `#0d2137` card fill | reads as a dashboard panel | flat surfaces / hairlines |
| `rounded-xl` / `rounded-2xl` | 8/12/16 drift | `card` 12 + `pill` 50 |
| `border-white/5` | invisible borders | hairline `#e6e6e6` / `rgba(255,255,255,.08)` |
| `shadow-[#2d8cff]` | coloured glow | no shadow |
| `group-hover:scale-105` | motion on text | none |
| `animate-ping` green dot | distraction | static status dot |
| `text-slate-500` at 12px | 3.2:1 contrast | `--ink-3` (4.9:1) |
| `bg-gradient-to-br` founder card | decorative gradient | portrait + hairline |
| `SOC 2 Ready` badge | unsubstantiated | remove |
| `34 Italian hospitals` copy | factual error | `34 wards` |
| `foundedValue: Gennaio 2026` | conflicts with 2024 | one approved date |
| `SearchAction` JSON-LD | no search exists | remove |
| Global `FAQPage` / `HowTo` / `BreadcrumbList` | wrong on most pages | per-page graph |
| `decap-cms-app` dependency | unused by Next app | remove from `dependencies` |
| `@types/better-sqlite3` production dep | types only | remove with SQLite |
| `public/mindmedix_ai_cover.jpeg` references | file missing | generated OG image |
| `public/logo.png` 2.1 MB | weight | optimized asset |

---

## 5. Missing pages & components

### 5.1 Pages

| Route | Template | Required content | Blocked by |
|-------|----------|------------------|------------|
| `/platform` | product | 5 capabilities, architecture, inputs, security | capability status |
| `/evidence` | editorial + data | dataset, model facts, confusion matrix, limitations, methodology | claim sign-off |
| `/hospitals` | industry | outcomes, workflows, deployment models | proof assets |
| `/pilot` | offer + form | timeline, CSV schema, deliverables, terms, form | legal/offer approval |
| `/contact` | split form | form + direct emails + privacy note | contact storage decision |
| `/cookies` | legal | cookie table, consent, settings | analytics decision |
| `not-found` | utility | 404 + links | — |
| `/security` (optional) | editorial | hosting, encryption, access, subprocessors | infrastructure facts |
| `/dpa` (optional) | legal | data processing agreement | legal |

### 5.2 Components

**Layout:** `Nav`, `MobileMenu`, `Footer`, `AnnouncementBar` (optional), `SkipLink` (keep).

**Heroes:** `HeroCinematic`, `HeroEditorial`, `HeroIndustry`.

**Sections:** `CredentialSlab`, `ComplianceStrip`, `StatementReveal`, `StatTrio`, `ProblemStats`, `ProductPanel`, `ForecastChart`, `MechanismFlow`, `EvidenceBlock`, `FeatureRows`, `CapabilityGrid`, `TabbedFeature`, `CaseStrip`, `PilotTimeline`, `FounderStory`, `TeamGrid`, `ClosingCTA`, `ContactSection`.

**Primitives:** `Button`, `Pill`, `Tab`, `Hairline`, `Eyebrow`, `Field`, `SectionHeader`, `Grain`, `Container`.

**Motion (client):** `Reveal`, `WordReveal`, `ScrollProgressText`, `CountUp`, `Filmstrip`, `Accordion`, `Tabs`, `useReducedMotion`.

**SEO:** `lib/seo.ts`, `JsonLd` per page, `app/opengraph-image.tsx`.

### 5.3 Content modules

```
src/content/
├─ site.ts                 # name, url, emails, nav, social
├─ claims.ts               # approved claims with source + date
├─ en/{home,platform,evidence,hospitals,pilot,about,careers,contact}.ts
└─ it/{...}.ts
```

Each page imports its own dictionary. No page imports the whole site copy.

---

## 6. Claim register

**Every row must be signed off before copy is written.** Status meanings:

- **CITE** — keep, but attach the source and exact wording.
- **VERIFY** — existing claim with no source in the repo; must be confirmed or removed.
- **REMOVE** — unsupported or contradictory.
- **REWORD** — true idea, unsafe wording.

| # | Claim | Where it appears | Status | Action |
|---|-------|------------------|--------|--------|
| 1 | 97% crisis recall (28 of 29) | Transparency, hero, ProofBar, demo | **CITE** | cite Ceschia et al. 2023 + method; keep exact 28/29 |
| 2 | 97.1% overall accuracy (LOWO, 10 folds, 170 samples) | Transparency, ProofBar | **CITE** | cite paper + validation section |
| 3 | 34 real Italian hospital **wards** | Transparency, hero, demo | **CITE** | never write "34 hospitals" |
| 4 | Macro F1 0.97 | Transparency | **CITE** | keep with method |
| 5 | XGBoost multiclass (STABLE / AT RISK / CRISIS) | Transparency, HowItWorks | **CITE** | confirm model version |
| 6 | €2,400 savings per prevented crisis | ProofBar, Solution | **VERIFY** | source or remove |
| 7 | 175,000 nurses missing in Italy | Problem | **VERIFY** | link 2026 Budget Law / official figure |
| 8 | €2.4 billion financial impact | Problem | **VERIFY** | source or remove |
| 9 | 59% of staff report chronic stress | Problem | **VERIFY** | source or remove |
| 10 | Second national strike, 17 April 2026 | Problem | **VERIFY** | source or remove |
| 11 | 4–8 weeks implementation | JsonLd FAQ | **REMOVE** | conflicts with 48-hour pilot; replace with scoped rollout |
| 12 | SOC 2 Ready | HowItWorks badges | **REMOVE** | no audit |
| 13 | GDPR Art. 89 compliant | hero, Transparency, Trust | **REWORD** | legal review; Art. 89 is a research safeguard, not a certification |
| 14 | EU AI Act ready | hero, Transparency, Trust | **REWORD** | "designed with the EU AI Act in mind" only after legal review |
| 15 | Institutionally trusted | Trust title | **REMOVE** | no named institution |
| 16 | Integrates with existing HR/scheduling systems | JsonLd FAQ | **REWORD** | "works alongside; pilot via CSV export" |
| 17 | CSV export from Zucchetti or TeamSystem | HowItWorks | **REWORD** | name vendors only with approval; otherwise "your HR system" |
| 18 | Founded January 2026 | translations `about` | **VERIFY** | conflicts with 2024 in JsonLd/README |
| 19 | Validated on 34 Italian hospitals | Solution EN | **REMOVE** | factual error; use wards |
| 20 | "No patient data" | hero, Transparency, Trust | **CITE** | confirm architecture and wording |
| 21 | Team: Pietro Coletta clinical advisor / validation lead | team page, about | **VERIFY** | consent + accuracy |
| 22 | Team: Asma Taba data analyst engineer | team page, about | **VERIFY** | consent + accuracy |
| 23 | "48-hour report" | demo, HowItWorks, PilotOffer | **CITE** | confirm operational SLA |
| 24 | "Zero risk / no cost pilot" | PilotOffer | **CITE** | confirm commercial terms |
| 25 | "EU data residency" | Trust, privacy | **VERIFY** | confirm Vercel/Resend/Blob regions |
| 26 | "Not a medical device" | footer, legal, Trust | **CITE** | keep; legal review |
| 27 | "Human-in-the-loop, no autonomous shift changes" | HowItWorks, Trust | **CITE** | confirm product behaviour |

### Rules

1. A number without a source does not ship.
2. A logo without written permission does not ship.
3. A customer quote without a signed release does not ship.
4. A certification without an audit does not ship.
5. A capability without a product artefact ships as a diagram, not a screenshot.
6. The same fact must read identically on every page.

---

## 7. Risk register

| ID | Risk | Likelihood | Impact | Mitigation | Phase |
|----|------|-----------|--------|------------|-------|
| R1 | Redesign collides with uncommitted careers work | **High** | High | commit/stash careers first; branch `feat/site-relaunch`; verify careers flow before rebase | 0 |
| R2 | Route changes lose SEO equity | Medium | High | keep `/blog`, `/careers`, `/about`; 301 map for `/team`; update sitemap/canonical/hreflang in one commit | 0/4 |
| R3 | i18n refactor breaks locale switching | Medium | High | URL-first design; test matrix for every route × IT/EN; keep `LanguageProvider` API | 1 |
| R4 | Contact form loses leads | **High** (current) | High | Blob + Resend + explicit 503; never return success on total failure; add test | 5 |
| R5 | Careers flow regresses | Medium | High | keep API/validation/store untouched; only restyle form; E2E test with a fixture CV | 4/5 |
| R6 | CMS paths/frontmatter break | Low | Medium | do not rename `content/**`; keep Decap collections; test editorial workflow | 4 |
| R7 | Unsupported claim ships | Medium | High | claim register sign-off; copy review gate | 0/2 |
| R8 | Asset permissions missing | Medium | High | no logos/quotes/photos without release; use labelled placeholders | 2/6 |
| R9 | Hero video too heavy | Medium | Medium | ≤6 MB budget; AV1 + H.264; poster; reduced-motion fallback; measure LCP | 6 |
| R10 | Font change causes CLS/FOUT | Low | Medium | `next/font`, `display: swap`, size-adjust; subset Latin | 1 |
| R11 | `better-sqlite3` fails on Vercel | **High** | Medium | remove from contact path; if kept, dev-only | 5 |
| R12 | CSP breaks JSON-LD/Decap | Medium | Medium | nonce or `script-src 'unsafe-inline'` for JSON-LD; test `/admin` | 6 |
| R13 | Old and new styles coexist | Medium | Medium | delete old section components after migration; lint for banned classes | 4 |
| R14 | No tests means silent regressions | **High** | High | add Vitest + Playwright; cover forms, locale, routes | 1/5 |
| R15 | Client expects CMS editing of new pages | Medium | Medium | decide in Phase 0; document in README | 0 |
| R16 | Redirect loop / wrong locale | Medium | High | unit-test middleware; keep `/api`, `/admin`, `/_next` exclusions | 1 |
| R17 | Demo iframe breaks on nav height change | Medium | Low | CSS variable `--nav-h`; test `/demo` at 3 widths | 4 |
| R18 | Analytics added without consent | Low | High | no analytics until banner has reject + policy updated | 5 |
| R19 | `public/admin` 31 MB slows deploy | Low | Low | keep; it is static and cached | — |
| R20 | Canonical host split (www vs apex) | **High** | Medium | pick one; 301 the other; update env, Decap, OAuth | 0 |

---

## 8. Do-not-break checklist

Before any merge, verify:

- [ ] `/it` and `/en` both render, and the toggle preserves the current path and query.
- [ ] `/blog` pagination and category filters work.
- [ ] `/blog/[slug]` renders MDX, images, code, tables, video.
- [ ] `/careers` lists open roles; closed roles 404.
- [ ] `/careers/[slug]` renders and accepts an application with a CV.
- [ ] `/api/contact` delivers email and stores data, or returns a visible error.
- [ ] `/api/careers/apply` rejects wrong origin, oversized CV, wrong type, closed role.
- [ ] `/admin` loads and Decap can create a draft post.
- [ ] `/feed.xml`, `/sitemap.xml`, `/robots.txt` return valid output with one canonical host.
- [ ] `/privacy`, `/terms` render both languages.
- [ ] `/demo` iframe loads with `embed=1&lang=it`.
- [ ] Skip link reaches `#main-content` on every page.
- [ ] No console errors on any route.
- [ ] `npm run build` passes.
- [ ] `npm run lint -- --max-warnings=0` passes.
- [ ] Lighthouse accessibility ≥ 95 on home, platform, pilot, contact.

---

## 9. Explicitly out of scope

- Rewriting the framework or moving off Next.js.
- Building a new backend, auth system, or customer portal.
- Inventing product capabilities, endpoints, integrations, certifications, customers or metrics.
- Replacing the CMS.
- Translating into languages other than IT/EN.
- A full brand identity redesign (logo, wordmark) beyond layout usage.
- A native mobile app.
