# 06 — MindMedix Blueprint

The build spec. Every section below is defined by purpose, layout, measurements, copy direction, motion, and assets. Nothing here is implemented yet.

---

## 1. Positioning shift

The current site sells **"predictive workforce intelligence"** — a category the buyer has never heard of.

The new site sells **"three weeks' warning"** — a concrete thing a hospital COO can picture.

| Current | New |
|---------|-----|
| Predictive Operational Crisis Management | Three weeks' warning before the ward breaks |
| Institutional Workforce Intelligence | Operational foresight for European hospitals |
| AI for operators | A forecast your team can act on |
| Based on real data, not promises | Validated on 34 wards. 97% recall. |

This is not marketing spin. It changes the **visual** too: "workforce intelligence" wants a dashboard; "three weeks' warning" wants a **timeline with a marker on it**. The product visual becomes the brand.

---

## 2. Information architecture

```
/                         Home
/platform                 The model — how the forecast works
/evidence                 Validation, model facts, methodology
/hospitals                For hospital systems (industry template)
/pilot                    The 8-week pilot offer
/about                    Company, mission, team, investors
/careers                  Roles
/insights                 Blog index
/insights/[slug]          Article
/contact                  Contact + demo request
/privacy  /terms  /cookies  /dpa  /security
```

Ten routes, seven templates. Compare: 8 routes, 5 templates today; 13 routes, 7 templates in the reference.

### Navigation

```
Logo        Platform   Evidence   Hospitals   Pilot   Insights        IT | EN   [Book a demo]
```

- 6 links max. No dropdowns at launch — the IA is shallow enough.
- CTA: **"Book a demo"**, 36px pill, white on dark / ink on light.
- Nav is transparent over the hero, then `rgba(255,255,255,.72)` + `backdrop-blur(12px)` + dark text after the hero.
- Mobile: logo + hamburger. Panel is full-screen `--paper`, links at 32px/300, CTA pinned bottom.

---

## 3. Homepage — section by section

Total target: **~7,100px** at 1440. Ten content sections + footer.

| # | Section | Height | Register |
|---|---------|--------|----------|
| 1 | Hero | 900 | cinematic |
| 2 | Credentials | 401 | editorial |
| 3 | Forecast | 800 | product |
| 4 | Statement | 800 | editorial |
| 5 | Problem | 900 | editorial |
| 6 | Mechanism | 1,000 | product |
| 7 | Evidence | 1,050 | product (dark) |
| 8 | Stories | 700 | editorial |
| 9 | Registers | 900 | editorial |
| 10 | Closer | 716 | cinematic |
| 11 | Closing CTA | 640 | editorial |
| 12 | Footer | 505 | — |

---

### 3.1 Hero — 900px

**Purpose:** establish category, credibility, and tone in under 3 seconds.

**Layout** (reference-derived):

```
┌──────────────────────────────────────────────────────────────┐
│  [nav: transparent, white]                                    │
│                                                               │
│                  (full-bleed video, 1440×900)                 │
│                                                               │
│                                                               │
│  Three weeks of warning            A 21-day operational       │
│  before the ward breaks.           forecast for every ward,   │
│                                    validated on 34 Italian    │
│  [Book a demo] [See the model]     hospitals. 97% recall.     │
└──────────────────────────────────────────────────────────────┘
```

- H1: x=60, bottom third, **72px / 300 / lh 1.05 / ls −0.05em**, `#fafafa`, width 946
- Lead: right column, width 460, **20px / 400 / lh 1.25 / ls −0.02em**, `rgba(250,250,250,.85)`
- CTAs: right column below lead, y≈810
  - Primary: **"Book a demo"**, 50px pill, `#fff` bg, `#000` text
  - Secondary: **"See the model"**, 50px pill, transparent, 1px white border
- No eyebrow. No logo in the hero. No scroll indicator.

**Media:** 28s loop, 1920×1080, ≤6 MB, `muted playsinline loop preload="metadata"`, poster = first frame.

**Scrim:** `linear-gradient(180deg, rgba(0,0,0,.30), rgba(0,0,0,.08) 40%, rgba(0,0,0,.60))`. Not a flat overlay.

**Motion:** video autoplays; H1 and lead fade up 16px over 900ms with 120ms stagger, starting 200ms after paint.

**Copy direction:** the H1 must be ≤6 words and contain a number or a time unit. "Three weeks of warning before the ward breaks" (7 words) is at the limit. Alternatives:
- "See the crisis three weeks early."
- "The ward tells you three weeks ahead."
- "Forecast the shortage. Not the crisis."

**Do not** put the company name in the H1. The reference doesn't.

---

### 3.2 Credentials — 401px

**Purpose:** transfer trust before making any claim.

**Layout:**
- Padding `80px 60px 0`, gap 42px
- Label: **26px / 300 / ls −0.05em**, `#141614`, centred:
  "Validated with European hospital systems"
- Logo slab: **1320×164**, 6×2 grid, **4px gaps**, tiles `#fafafa`, logos `grayscale(1) opacity(.47)`
- If there are fewer than 12 partners, use a **single row of 6** (1320×80) and add a second element: a certification row

**Second row (recommended):** replace the second logo row with a compliance strip:

```
GDPR          EU AI Act          ISO 27001          Data residency: EU
```

in **mono 12px uppercase, `#6d716d`, letter-spacing .06em**, separated by 32px, centred. This is more credible than 6 more logos a hospital won't recognise.

**Assets needed:** 6–12 partner logos with written permission, or 6 hospital names set as text (with permission). **Never** use a hospital logo without a signed release.

**Motion:** label words fade in at 28ms stagger; tiles fade at 40ms stagger.

---

### 3.3 Forecast — 800px

**Purpose:** this is the giant object. Show the product.

**Layout:**
- Padding `100px 60px`
- Two columns: copy left (420px), product panel right (820px)
- Copy: H2 **48px / 300 / ls −0.04em** — "Twenty-one days, ward by ward."
- Body: 16px/400, `#6d716d`, 2 paragraphs
- Three inline facts below, in mono: `HORIZON 21d` · `RECALL 97%` · `WARDS 34`

**Product panel (the hero image of the page):**
- 820×560, radius 12, `#131513` fill, 1px `rgba(255,255,255,.08)`
- Contents:
  - Top bar: ward selector, date range, a single `LIVE` chip in `--signal-stable`
  - Main chart: 21-day horizon. Solid line for actual (past 7 days), dashed for forecast (next 14). A shaded band for confidence. One `--signal-critical` marker at day 16 labelled "Crisis threshold"
  - Below: 5 ward rows, each with a mini sparkline and a state chip
- No browser chrome. No fake window dots. No gradient.

**Motion:** on intersection, the forecast line draws left-to-right over 1,200ms, then the critical marker fades in. Once only.

**Assets:** render from the real product at 2×, or build the chart as SVG so it can be themeable and animated. **Prefer SVG** — it is ~8 KB and it animates.

---

### 3.4 Statement — 800px

**Purpose:** the pause. One sentence, full confidence.

**Layout:**
- Padding `100px 60px`, content 1,100px, left-aligned at the gutter
- One sentence, **56–64px / 300 / lh 1.12 / ls −0.05em**, `--ink`
- No eyebrow, no CTA, no image

**Copy:**
> "A hospital does not run out of beds. It runs out of warning."

**Motion:** scroll-progress colour reveal — words from `rgba(144,144,144,.26)` → `#4a4a4a` → `#141614`. See `04-motion-and-media.md` Pattern B.

**Note:** this is the section that most changes the site's register. It costs 40 lines of JS and 800px of white space. Do not skip it.

---

### 3.5 Problem — 900px

**Purpose:** make the shortage concrete with three numbers, not four cards.

**Layout:**
- Padding `100px 60px`
- H2 left, 48px/300: "The shortage is structural."
- Lead below, 20px, max 520: one sentence on the European nursing deficit
- Then **three enormous numbers** in a row, each 400px wide:

```
175,000                    34                     21
nurses missing across      wards in the           days of warning
Italy's hospitals          validation set         you don't have today
```

- Number: **120px / 300 / lh 1 / ls −0.06em**, `--ink`
- Label: 16px/400, `--ink-3`, max 220px
- Hairline `#e6e6e6` above the row, 1px, full width
- No cards. No borders. No icons.

**Motion:** numbers count up once over 1,200ms on intersection, `--ease-out`. Label fades after.

**Why this works:** three numbers at 120px are impossible to skim past. Four bordered cards are impossible to remember.

---

### 3.6 Mechanism — 1,000px

**Purpose:** answer "how does it actually work" with a diagram, not a list.

**Layout:**
- Padding `100px 60px`
- H2: "From CSV to forecast in one working session."
- **Three-step horizontal flow**, each 400px wide, connected by a 1px `#e6e6e6` rule with 3 nodes
- Step 1: "You give us the CSV" — a file icon, 3 anonymised column names in mono
- Step 2: "The model runs" — a small diagram: 34 wards → feature extraction → forecast
- Step 3: "You get 21 days" — a mini version of the Forecast chart
- Each step: number `01` in mono 12px `#9aa09a`, title 26px/300, body 14px `#6d716d`

**Below the flow:** a dark inset panel, 1200×320, radius 12:
- "No integration. No IT project. No patient data leaves your network."
- Three checks in `--signal-stable`, 14px
- This is the objection-handler for a hospital CIO

**Motion:** steps fade in at 80ms stagger; the connecting rule draws left-to-right.

**Assets:** the CSV column names must be realistic (`ward_id`, `shift_date`, `headcount`, `absenteeism`, `bed_occupancy`) — real data vocabulary is the credibility.

---

### 3.7 Evidence — 1,050px (dark)

**Purpose:** the proof. This replaces the current Transparency section and becomes the most important block on the page.

**Layout:**
- Background `--void` `#0a0b0a`, grain 3.5%
- Padding `120px 60px`
- H2: **48px / 300**, `#fafafa`: "Validated, not asserted."
- Lead: 20px, `rgba(255,255,255,.7)`, max 560

**Three-part body:**

**A. Model facts** (left, 520px):
```
RECALL            97%
PRECISION         89%
AUC               0.94
FALSE NEGATIVES   3 in 100
```
Each row: mono 12px label `rgba(255,255,255,.45)`, value **48px / 300**, `#fafafa`, hairline between rows. No boxes.

**B. Feature importance** (right, 640px):
Five horizontal bars, 8px tall, `--signal-critical` fill on `rgba(255,255,255,.08)` track. Label left in 14px, value right in mono 12px. Bar widths animate on intersection.
```
Absenteeism rate            ████████████████  0.31
Bed occupancy (7d avg)      █████████████     0.24
Overtime hours              ██████████        0.18
Shift swaps                 ████████          0.15
Seasonal index              █████             0.12
```

**C. Methodology link** (bottom, full width):
Hairline, then a single row: "Read the validation methodology →" in 14px, `rgba(255,255,255,.7)`, arrow.

**Motion:** numbers count up; bars grow from 0 width over 900ms with 60ms stagger; both once.

**Why dark:** the reference uses dark for exactly one homepage section, and it is the product section. Dark = "this is the machine". It also gives the page a tonal event at the 60% mark.

---

### 3.8 Stories — 700px

**Purpose:** human proof, in the reference's filmstrip grammar.

**Layout:**
- No section padding; the strip bleeds
- Section header above, at the 60px gutter: H2 48px/300 "Where the warning changed the shift." + a "All stories →" link right-aligned
- Filmstrip: **583×583** cards, **16px** gap, first card at x=60, radius 10, `overflow: hidden`
- 5 cards, total scroll width ≈ 3,000

**Card anatomy:**
- Full-bleed image
- Scrim `linear-gradient(180deg, transparent 45%, rgba(0,0,0,.65))`
- Top-right: a 32px circular arrow, `rgba(255,255,255,.12)` bg, white arrow
- Bottom-left: title **26px / 300**, `#fafafa`, 2 lines max
- Below title: a mono 12px metric chip, e.g. `−18% AGENCY SPEND`

**Card titles (direction):**
1. "The night shift that didn't collapse"
2. "Cutting agency spend by a fifth"
3. "A 900-bed hospital, one forecast"
4. "From 3 weeks of guessing to 3 weeks of knowing"
5. "The ward that asked for more patients"

**Motion:** native drag scroll, `scroll-snap-type: x proximity`, keyboard arrows, no auto-advance.

**Assets:** 5 images at 1166×1166 (2×), WebP, ≤180 KB each.

---

### 3.9 Registers — 900px

**Purpose:** show breadth without a second page. This is the reference's industry-tabs pattern, adapted.

**Layout:**
- Padding `100px 60px 180px`, gap 80
- H2 48px/300: "Built for the wards that break first."
- Sub: 20px, `#6d716d`, max 520
- **Pill tabs**, 40px tall, radius 50, 1px `#e6e6e6`, active `--ink` bg + white text:
  `Emergency` · `ICU` · `Surgical` · `Nursing` · `Regional`
- **Feature card 1200×600**, radius 12, centred (x=120):
  - Full-bleed image
  - Overlay `rgba(0,0,0,.35)` + bottom gradient
  - **Centred giant word 200px / 300 / lh 1.05 / ls −0.06em**, `#fafafa` — e.g. "Emergency"
  - Bottom-left: "12-hour forecast, hour by hour" — 14px white
  - Bottom-right: "Explore →" — 14px white
  - Card padding `240px 24px 44px`

**Second card below** at y+700, partially revealed, same spec, showing the adjacent tab — the vertical "deck" feel from the reference.

**Motion:** tab click cross-fades the card content over 300ms `--ease-in-out`. The giant word does not animate; only opacity.

**Why 200px:** it is the single largest type on the site and it makes the section unmistakable. It is also the cheapest possible "illustration".

---

### 3.10 Closer — 716px

**Purpose:** the human moment, at scale, without identifiable people.

**Layout:**
- Full-bleed **1440×716** image, blurred `14px`, `scale(1.06)`
- Padding `120px 60px`, gap 60
- H2 left, **48px / 300 / lh 1.05 / ls −0.04em**, `#fafafa`, width ~700:
  "Built with clinicians. Not around them."
- Right text at x=900, width 460, 16px, `rgba(255,255,255,.75)`:
  "Every forecast is reviewed by the people who will act on it. Our deployment team sits in the ward, not in a slide deck."

**Assets:** a corridor at shift change, motion-blurred. If no photo exists, use a **frame from the hero video** — same grade, zero extra cost, guaranteed consistency.

**Why blurred:** it reads as memory and scale, guarantees legibility without a scrim, and avoids the stock-photo cliché of a smiling team.

---

### 3.11 Closing CTA — 640px

**Purpose:** the constant. Identical on every page.

**Layout:**
- Padding `120px 60px`
- Centred H2 **48px / 300 / lh 1.25 / ls −0.04em**, two lines:
  "Give your hospital three weeks of warning."
- Single pill CTA: **"Book a demo"**, 50px, `--ink` bg, white text
- Background `--paper` on light pages, `--void` on dark pages
- Nothing else. No form, no bullet list, no image.

**Why so plain:** the reference's closing CTA is 640px of white space with one sentence and one button. It works because everything before it was dense.

---

### 3.12 Footer — 505px

**Layout** (reference-exact):
- `--void` `#0a0b0a`, `overflow: hidden`
- Top band 332px, padding 60px, inner 1200px at x=120
- **Left 233px**: wordmark, tagline in 12px/400 lh 1.1 `rgba(255,255,255,.7)`, "Book a demo" pill 109×37, copyright
- **Right 808px**: 5 columns, gap 60
  - Labels: Inter 12px/400, lh 13.2, ls −0.12, `rgba(255,255,255,.7)`
  - Links: Inter **14px/500**, lh 16.8, ls −0.5, `rgba(255,255,255,.7)`, **26.5px pitch**
  - Columns: Platform (5) · Evidence (4) · Company (5) · Legal (5) · Contact (3)
- **Bottom band 173px**: giant cropped "mindmedix" wordmark, ~330px tall, `rgba(255,255,255,.05)`, cut at the baseline

**Why the giant word:** it gives the page a floor. It costs one element and it is the last thing a visitor remembers.

**Motion:** wordmark rises 12px and fades over 700ms on intersection.

---

## 4. Page templates

### 4.1 `/platform` — template A

| y | Section | h | Notes |
|---|---------|---|-------|
| 0 | Hero | 855 | Dark, no photo. Micro-label "The model", H1 64px "A forecast, not a dashboard." |
| 30 | Lattice | 855 | Ward-network SVG overlay (see `04-motion-and-media.md` §3) |
| 995 | Architecture | 900 | Three-layer diagram: Data → Model → Forecast, 1320 wide |
| 1,900 | Capabilities | 1,000 | 4× 317px rows with hairlines: Horizon, Granularity, Signals, Explainability |
| 2,900 | Inputs | 700 | "What we need from you" — a CSV schema table in mono, 1200 wide |
| 3,600 | Security | 800 | Dark band: no data leaves network, anonymisation, retention |
| 4,400 | Closing CTA | 640 | |
| 5,040 | Footer | 505 | |

### 4.2 `/evidence` — template A, editorial

| y | Section | h |
|---|---------|---|
| 0 | Hero | 765 — "The numbers, and how we got them." |
| 765 | Dataset | 800 — 34 wards, 3 years, 1.2M shift records |
| 1,565 | Model facts | 900 — the same block as homepage §3.7, expanded |
| 2,465 | Confusion matrix | 700 — a real 2×2, large |
| 3,165 | Limitations | 600 — **say what the model cannot do.** This is the trust move |
| 3,765 | Methodology | 700 — how validation was run, in prose |
| 4,465 | Closing CTA | 640 |
| 5,105 | Footer | 505 |

**The Limitations section is the differentiator.** No competitor shows a limitations section. A hospital board will trust the vendor that names its own failure modes.

### 4.3 `/hospitals` — template C

Reference industry-page structure, adapted:

| y | Section | h |
|---|---------|---|
| 0 | Hero | 900 — giant "Hospitals" 200px + centred 64px headline |
| 900 | Credentials | 417 — logo slab |
| 1,317 | Outcomes | 752 — 3-up: fewer agency shifts / earlier escalation / retained nurses |
| 2,069 | **Case video** | 900 — full-bleed, "How a 900-bed Italian hospital cut agency spend by 18%" + Watch |
| 2,969 | Workflows | 700 — Columns: Emergency, ICU, Surgical, Nursing |
| 3,669 | Why choose | 1,682 — 4× 317px rows |
| 5,351 | Closing CTA | 700 |
| 6,051 | Footer | 505 |

**The 900px case video is mandatory.** Without it the page is 876px shorter and materially weaker — that is exactly the gap between the reference's healthcare and banking pages.

### 4.4 `/pilot` — template B + form

| y | Section | h |
|---|---------|---|
| 0 | Hero | 765 — "Eight weeks. One ward. A forecast you can check." |
| 765 | Timeline | 900 — 4 phases with a progress rule, 75%-style |
| 1,665 | What you give | 600 — CSV schema, 3 columns minimum |
| 2,265 | What you get | 600 — forecast + model card + readout |
| 2,865 | Terms | 500 — zero cost, no lock-in, data stays |
| 3,365 | Form | 900 — inline, not a separate page |
| 4,265 | Footer | 505 |

### 4.5 `/about` — template B, light hero

| y | Section | h |
|---|---------|---|
| 0 | Hero | 1,255 — **white bg, dark type**, 62px/300 |
| 1,255 | Story | 1,253 — why the company exists, with a large portrait |
| 2,508 | Team | 900 — 3–5 people, 320px portraits, 26px names |
| 3,408 | Investors / advisors | 700 — 4px-gap logo slab |
| 4,108 | Closing CTA | 640 |
| 4,748 | Footer | 505 |

### 4.6 `/careers` — template B

Hero 1,092 · Statement 1,050 (scroll reveal) · Roles 1,267 (4× 317px rows) · Apply 242 · CTA 640 · Footer 505.

Skip the globe. MindMedix is Italian-first; a dot-globe would overclaim. Replace with a **single photograph of the Ancona office** or a map of Italian regions served.

### 4.7 `/insights` — template D

Featured card 1320×463 · filter pills · 3-column grid, 16:9 images, 26px titles, mono meta. Row gap 48, column gap 24.

### 4.8 `/insights/[slug]` — template E

Title 48px · banner 1064×709 radius 12 · body 720px at 18px/1.65 · sidebar 320px. No sticky TOC.

### 4.9 `/contact` — template F

50/50 split, 900px, no scroll:
- Left: blurred photo, H1 64px "Talk to the team.", lead, three email lines, privacy note
- Right: white, "Book a demo" 32px/300, form
  - Fields: `#f4f5f4` fill, **no border**, radius 8, height 44, placeholder `#9aa09a`
  - Labels 14px above
  - Two-column rows
  - Submit: **44px, radius 8**, `--ink` bg
  - Row gap 24px

---

## 5. Component inventory

Build these **12** components. Every page composes from them.

| # | Component | Used by |
|---|-----------|---------|
| 1 | `Nav` | all |
| 2 | `HeroCinematic` | home, hospitals, platform |
| 3 | `HeroEditorial` | about, careers, pilot, evidence |
| 4 | `CredentialSlab` | home, hospitals, about |
| 5 | `StatementReveal` | home, careers |
| 6 | `StatTrio` | home, evidence, hospitals |
| 7 | `FeatureRows` (317px hairline rows) | platform, hospitals, careers |
| 8 | `CaseStrip` (583px filmstrip) | home, hospitals |
| 9 | `TabbedFeature` (pills + 1200×600 card) | home, hospitals |
| 10 | `ProductPanel` (dark UI frame) | home, platform, evidence |
| 11 | `ClosingCTA` | all |
| 12 | `Footer` | all |

Plus primitives: `Button`, `Pill`, `Tab`, `Hairline`, `Eyebrow` (mono), `Field`, `SectionHeader`, `Grain`.

**Rule:** no page may define its own card. If a new pattern is needed, add it to this table first.

---

## 6. Content requirements

| Asset | Count | Spec | Status |
|-------|-------|------|--------|
| Hero video | 1 | 1920×1080, 28s, ≤6 MB, 4 movements | **to produce** |
| Hero poster | 1 | 1920×1080, ≤120 KB, first frame | **to produce** |
| Product stills | 6 | 2× WebP, ≤180 KB | **to render** |
| Case images | 5 | 1166×1166, WebP | **to source** |
| Closer image | 1 | 2880×1432, blurred | reuse video frame |
| Team portraits | 3–5 | 640×800, neutral bg | **to shoot** |
| Partner logos | 6–12 | SVG, monochrome | **needs releases** |
| Case video | 1 | 1920×1080, 60–90s, captioned | **needs customer** |
| Icons | ~10 | Lucide 1.5px, 24px | available |
| Fonts | 3 | Instrument Sans 300/400, Inter 400/500, IBM Plex Mono 400 | available |

**Critical path:** the hero video and the 5 case images. Everything else can ship with placeholders that are clearly labelled.

**Placeholder policy:** if an asset is missing at build time, use a **flat `#fafafa` panel with a mono label** describing what will go there. Do not use stock photography. A labelled grey panel looks intentional; a stock doctor looks fake.

---

## 7. What to delete

| Current | Action |
|---------|--------|
| `Hero.tsx` glow blobs (lines 25–26) | **delete** |
| Uppercase blue eyebrow on 13 components | **delete**; replace with mono label used max twice per page |
| `ProofBar` as a 4-stat band | **replace** with `StatTrio` at 120px |
| `WhoWeServe` chips | **delete**; fold into Registers tabs |
| `Solution` right-column stat cards | **delete**; fold into ProductPanel |
| `HowItWorks` gradient connector | **replace** with the 3-step diagram |
| `Transparency` two-card layout | **rebuild** as Evidence (dark, full-width) |
| `ValueProposition` 3-card grid | **delete**; fold into FeatureRows |
| `Trust` green icon cards | **rebuild** as a compliance strip in Credentials |
| `Faq` bordered accordion | **restyle** to hairlines only |
| `PilotOffer` 3-card pricing | **rebuild** as a timeline |
| `Contact` bordered inputs | **restyle** to borderless fills |
| `About` gradient founder card | **rebuild** with a real portrait |
| `#0d2137` card fill | **delete** |
| `rounded-xl` / `rounded-2xl` | **delete**; use `card` (12) and `pill` (50) |
| `border-white/5` | **delete** |
| `shadow-[#2d8cff]` | **delete** |
| `text-slate-500` at 12px | **replace** with `--ink-3` (4.9:1) |

---

## 8. Accessibility requirements

Non-negotiable for a healthcare buyer:

- **Contrast:** all body text ≥ 4.5:1; large text ≥ 3:1; signal colours never used for body copy
- **Focus:** `outline: 2px solid currentColor; outline-offset: 3px` on every interactive element
- **Motion:** full `prefers-reduced-motion` block; no autoplay video under reduced motion; word-reveal disabled
- **Keyboard:** filmstrip scrollable with arrow keys; tabs use `role="tablist"` + arrow-key navigation; accordion uses `<button aria-expanded>`
- **Semantics:** one `<h1>` per page; sections as `<section aria-labelledby>`; charts have a text alternative
- **Forms:** visible labels (not placeholder-only), `aria-describedby` for errors, 44px minimum targets
- **Language:** `lang` attribute switches with the IT/EN toggle
- **Video:** `aria-hidden="true"` on decorative hero video; case video has captions and a transcript

---

## 9. Definition of done

The homepage is done when:

1. It is **≤7,200px** tall at 1440.
2. It has **exactly one** `<video>` and **≥4** product visuals.
3. Display type is **300 weight** at **−0.04 to −0.06em** tracking.
4. Section padding uses **at least three** values from `{80, 100, 120, 180}`.
5. There is **no card border** anywhere.
6. There is **no coloured shadow** anywhere.
7. There is **exactly one** dark section.
8. The 200px word appears **once**.
9. Lighthouse accessibility = **100**.
10. `prefers-reduced-motion` disables every non-essential animation.

When all ten are true, the site has left the generic-AI category.
