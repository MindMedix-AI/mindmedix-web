# 02 — Reference Pages, Page by Page

All 13 reference routes were captured at 1440×900. Below: the template system, then each page.

**Important caveat about full-page screenshots:** the reference reveals most content on scroll (opacity 0 → 1). A `fullPage: true` capture therefore shows large blank areas where content has not yet entered the viewport. The section inventories below are taken from the DOM, so they are complete even where the screenshot is empty. This is itself a finding: **the site is not readable without scrolling, and that is intentional.**

---

## The template system

Seven distinct templates, not one:

| Template | Routes | Signature |
|----------|--------|-----------|
| **A. Cinematic hero + product** | `/ai-os`, `/agents`, `/systems`, `/ai-gateway` | Full-bleed dark hero, centred 64px headline, product UI or animation below |
| **B. Cinematic hero + editorial** | `/ai-transformation`, `/deployment`, `/about-us`, `/careers` | Full-bleed photo hero, centred or left headline, then long-form sections |
| **C. Industry** | `/industries/healthcare`, `/industries/banking` | Photo hero with giant industry word, logo strip, feature grid, video case study, columns, why-choose rows, closing CTA |
| **D. Blog index** | `/blog` | Featured card + 3-column grid, filter pills |
| **E. Article** | `/blog-articles/*` | 1064px banner, 1200px content + sidebar, prose |
| **F. Contact** | `/contact` | 50/50 split: image panel + form |
| **G. Legal** | `/privacy`, `/terms` etc. | Narrow prose column, no hero media |

Shared across all: fixed announcement bar + 60px nav, `Built for The Enterprise` closing CTA, `L` footer, giant cropped wordmark.

---

## Shared components

### Hero (template B/C)
- Height **765–900px** (varies by page: 765 on transformation/deployment, 900 on industry pages)
- Full-bleed image or video, `object-fit: cover`
- Overlay: `rgba(0,0,0,.35)` plus bottom gradient
- H1 **64px / 300 / lh 67.2 / ls −3.84**, `#fafafa`, **centred**, max-width ~950px
- Lead: 20px/400, `rgba(250,250,250,.85)`, centred, max-width ~600px
- On `/industries/*` the hero additionally carries a **200px industry word** (Healthcare / Banking) centred behind/below the headline

### Hero (template A)
- Height **855–1252px**
- Background `#080808` or a dark gradient/grain field, no photography
- Micro-label above the headline: mono 12px uppercase, `rgba(255,255,255,.6)`
- H1 **64px / 300**, centred
- Lead 20px
- CTA pill
- Below: product UI (AI Gateway dashboard) or animated lattice (AI OS)

### Section heading pattern
Two-column, not centred:
```
left  (x=60,  width ~420)   right (x=~560, width ~760)
H2 48/300/-1.92              body 16–20px, #6b6b6b
```
Used on `/ai-transformation` ("AI transformation principles"), `/deployment` ("Deploy anywhere"), `/systems` ("What Wonderful helps you do").

### Numbered accordion
`/ai-transformation` "AI transformation principles":
- 5 rows, each with `01`–`05` in **26px/300 `rgba(49,49,49,.6)`** at left
- Title in **26px/300 `#393939`**
- Chevron right
- Open row reveals body copy in 14px `#6b6b6b`
- Hairline `#e6e6e6` between rows, full 1200px width

### Feature row ("Variant 1")
Used on `/ai-os`, `/industries/*`, `/careers`:
- Height **317px** per row
- Padding ~60px horizontal, content 1320
- Left: title 26px/300; below it, body 14–16px `#6b6b6b`, max-width ~520
- Right: optional small icon or metric
- Hairline divider between rows
- Hover: background lifts to `#fafafa`

### Stat block
`/deployment`:
- Number **"40+"** at **48px/300** with a vertical hairline to its left
- Positioned top-right of the section, above the body copy
- Label below in 12px mono grey

### Closing CTA ("Built for The Enterprise")
- Height **640px** (700 on industry pages)
- Background: white on light pages, `#080808` on dark pages, or a soft gradient on industry pages
- Centred headline **48px / 300 / lh 60 / ls −1.92**, two lines: "Transform your operating model with Wonderful."
- Single white pill CTA "Get in touch", 50px tall
- No image, no supporting copy. Just the sentence and the button.
- This block appears on **every page** — it is the site's constant.

### Footer
Identical on every page. See `01-reference-home.md` §10.

---

## A. Platform pages

### `/ai-os` — 6,600px, 16 sections

| y | h | Section | Content |
|---|----|---------|---------|
| 0 | 855 | Hero animation | "One AI-native operating layer for employees, agents and apps." |
| 30 | 855 | Hero Lattice | Dot lattice overlay; node labels: Data, Alerts, Permissions, Skills, Orchestrator, CLI, Evals, Guardrails, Workspaces, Knowledge |
| 995 | 563 | Security & Governance | "Complete infrastructure to run enterprise AI" — 1320 wide |
| 1,699 | 1,044 | Desktop | "Transform the way you work on a unified platform" |
| 2,006 | 616 | Product cards | 3 cards: Engage customers / Assist employees / Execute work |
| 2,743 | 1,041 | Built for The Enterprise | "The advantage of a unified, open layer" |
| 3,066 | 598 | Frame | "Model optionality — nothing you build is locked to a model" |
| 3,784 | 1,671 | Frame | "Built for the enterprise" — 4 accordion rows |
| 4,189–5,455 | 317 each | 4× Variant | Flexible deployment · Built-in security · Data protection · Compliance & standards |
| 5,455 | 640 | Closing CTA | "Transform your operating model with Wonderful." |
| 6,095 | 505 | Footer | |

**Signature:** the hero lattice. Ten labelled nodes connected by faint edges, with a single bright dot traversing them. It is the clearest expression of the "operating layer" metaphor and is built as SVG/CSS, not video — it scales and recolours.

### `/agents` — 6,121px

| y | h | Section |
|---|----|---------|
| 0 | 855 | Hero: "Deploy agents anywhere work happens" |
| 315 | 249 | Tag & Title overlay |
| 855 | 902 | "Transform the way you work" |
| 1,108 | 528 | Product cards: Automate and improve work |
| 1,877 | 623 | Agent Building: "Built for real enterprise work" — channels: voice, chat, email, documents |
| 2,914 | 583 | **Case carousel** — 583px cards, same component as homepage |
| 3,617 | 956 | "Built for teams building at scale" |
| 3,918 / 4,187 | 245 / 266 | 2× feature grids: Workspaces, Versioning, Reusable skills, A2A |
| 4,573 | 1,044 | Unified platform block (shared) |
| 5,616 | 505 | Footer |

**Signature:** the case carousel is reused verbatim from the homepage. This is a system, not a page.

### `/systems` — 6,278px

| y | h | Section |
|---|----|---------|
| 0 | 855 | Hero: "Replace legacy software with software built for the way you work." |
| 975 | 717 | **"Agent Section Black"** — dark block: "Software finally adapts to you." |
| 1,812 | 665 | "What Wonderful helps you do" |
| 2,091 | 266 | "Modernize without the multi-year project" |
| 2,478 | 1,305 | **"What a Wonderful System replaces"** — 5-row list: CRM, CVM, ERP, … |
| 4,067 | 542 | FDE-led Rollout |
| 4,729 | 1,044 | Unified platform block |
| 5,773 | 505 | Footer |

**Signature:** the 1,305px replacement table. Five legacy categories, each row a hairline-separated pair of "legacy system → what replaces it". Pure typography, no icons.

### `/ai-gateway` — 7,455px (longest page)

| y | h | Section |
|---|----|---------|
| 0 | 1,252 | Hero + **product dashboard** |
| 654 | 598 | "Gateway Overview Live" — real UI panel, 1200 wide, dark, radius ~12, with charts |
| 1,252 | 2,160 | **Gateway Video Section** — full-bleed dark video/demo, 2,160px tall |
| 3,412 | 1,874 | "Light" — universal connectivity, 6 feature blocks |
| 5,286 | 619 | "What it means for your business" — 4 stat cards |
| 5,906 | 1,044 | Unified platform block |
| 6,950 | 505 | Footer |

**Signature:** the 1,252px hero contains a **working product screenshot** — spend, tokens, latency, model routing, all legible. Then a 2,160px dark video section. The page is 70% product.

This is the template MindMedix most needs: **show the forecast, not a description of the forecast.**

### `/deployment` — 4,417px

| y | h | Section |
|---|----|---------|
| 0 | 765 | Hero: "Deployment is where enterprise AI succeeds or fails." |
| 765 | 1,027 | "Locally embedded deployment teams" + stat "40+" |
| 1,130 | 542 | FDE / DS two-card split |
| 1,792 | 772 | "From Wonderful-led to full client ownership, by design." — 3 phases |
| 2,048 | 397 | Phase 01 — "Get the right use case into production, fast." + **75% progress bar** |
| 2,564 | 708 | "Deploy anywhere" — 4 columns: Multi-tenant, Single tenant, BYOC, On-premise |
| 3,272 | 640 | Closing CTA |
| 3,912 | 505 | Footer |

**Signature:** the phase progress bar. A thin track with a filled portion and a **75%** figure at 48px. It is the only chart-like element on a non-product page, and it converts an abstract process into a measurable claim.

### `/ai-transformation` — 4,350px

| y | h | Section |
|---|----|---------|
| 0 | 765 | Hero: "AI is not a technology you adopt. It's a change to how your organization operates." |
| 885 | 569 | "The enterprise of the future" — adoption curve copy |
| 1,615 | 603 | "AI transformation principles" — 5-row numbered accordion |
| 2,543 | 542 | Two link cards: AI OS / Deployment |
| 3,205 | 640 | Closing CTA |
| 3,845 | 505 | Footer |

**Signature:** the accordion. Five principles, one open, the rest collapsed. 26px titles, 14px body, hairlines. No icons.

---

## B. Company pages

### `/about-us` — 4,709px

| y | h | Section |
|---|----|---------|
| 0 | 1,255 | Hero: "The Engine behind enterprise AI Transformation." — **62px/300, lh 71.3, ls −3.1, `#171719` on light** |
| 1,255 | 1,253 | "Turning AI potential into operational reality" |
| 2,161 | 286 | "Built to close the gap" — mission statement |
| 2,508 | 1,056 | "Backed by the best" — investor logo wall |
| 3,564 | 640 | Closing CTA |
| 4,204 | 505 | Footer |

**Signature:** the light hero. Unlike every other page, About has a **white background hero with dark type**. It signals "this page is about people, not product." The investor wall uses the same 4px-gap tile system as the client logos.

### `/careers` — 6,479px

| y | h | Section |
|---|----|---------|
| 0 | 1,092 | Hero: "Careers at Wonderful" + copy |
| 1,092 | 1,050 | **"Main"** — huge scroll-reveal statement: "We hire high-ownership, mission-driven builders and operators who care more about shipping impact in production than…" |
| 2,554 | 900 | **Locations Globe** — a rotating dot-globe with 15+ city labels |
| 3,705 | 1,267 | **Roles List** — 4 role rows, 317px each |
| 4,996 | 242 | Apply here — email + privacy note |
| 5,334 | 640 | Closing CTA |
| 5,974 | 505 | Footer |

**Signature:** the globe. A dot-matrix world map with city labels (Tel Aviv, Istanbul, Athens, Bucharest, Riga, Warsaw, Stockholm…). It is decorative *and* informative — it communicates distributed deployment without a paragraph. Built as SVG dots with a slow rotation.

The role rows are the same 317px `Variant 1` component used on `/ai-os`: title 26px, description 14px, chevron, hairline. Careers reuses the platform component. That is the system working.

---

## C. Industry pages

### `/industries/healthcare` — 6,736px

| y | h | Section |
|---|----|---------|
| 0 | 900 | **Hero** — giant "Healthcare" + "Where a healthcare organization's most complex workflows turn into compliant production, end to end." |
| 900 | 417 | Logo Strip — same 4px-gap slab |
| 1,317 | 752 | "Transform your healthcare operations with AI" + **BG Glow** |
| 1,649 | 300 | 3-up feature row: Better care experience / Operational leverage / Compliance |
| 2,069 | 900 | **Video Section** — full-bleed case-study video, "How Argentina's leading private emergency care provider is transforming its operations with AI" + Watch CTA |
| 3,029 | 700 | **Columns** — "Streamline your most critical workflows": Clinical Operations, Revenue Cycle, Back Office |
| 3,849 | 1,682 | "Why healthcare leaders choose Wonderful" |
| 4,264–5,531 | 317 each | 4× Variant rows: Frontier AI in production · One platform across the organization · Enterprise-grade & HIPAA-ready · A deployment partner, not a vendor |
| 5,531 | 700 | Closing CTA |
| 6,231 | 505 | Footer |

**Signature:** the 900px video case study. It is the only place on the site where a customer speaks. The headline is the *outcome* ("How Argentina's leading private emergency care provider is transforming its operations"), the CTA is "Watch", and the background is the video itself.

**This is the single most important section to port to MindMedix.** A hospital AI company with no customer video is a hospital AI company with no customers.

### `/industries/banking` — 5,860px

Same template, one section shorter (no video case study). Sections: Hero 900 · Logo Strip 501 · "Transform your banking operations" 692 · 3-up 300 · Columns 700 · Why Choose 1,682 · 4× Variant 317 · Closing CTA 700 · Footer 505.

The absence of the video section is why banking is 876px shorter. **The video is the differentiator, not the copy.**

---

## D. Blog index — `/blog`, 9,450px

| y | h | Section |
|---|----|---------|
| 0 | 8,945 | Content / All Posts |
| 144 | 463 | **Big Card Featured** — 1320 wide, image 823 wide (left), copy right |
| — | — | Filter pills row: All Posts / Company / Product / Technology / Industry |
| — | — | **3-column grid**, 9 rows of cards |
| 8,945 | 505 | Footer |

### Card spec
- Image **~421×237** (16:9), radius ~8px
- Below image: title in **26px/300**, `#171719`, 2 lines max
- Date + category in 12px mono, `#6b6b6b`
- Column gap ~24px, row gap ~48px
- 3 columns at 1440 → each ~421px wide

### Featured card
- 1320×463
- Image 823×463 left, copy right ~460 wide
- Title 32–42px/300
- Meta row: date · category
- Background of the whole card: light `#fafafa`, radius 12

**Signature:** the grid is dense (27+ posts visible) but calm, because every card uses the same image ratio, the same 26px title, and the same mono meta. No tags, no author avatars, no read-time badges. One piece of metadata only: date + category.

---

## E. Article — `/blog-articles/ote`, 3,740px

| y | h | Section |
|---|----|---------|
| 394 | 709 | Banner — 1064 wide, image |
| 1,162 | 1,422 | **Content + Sidebar** — 1200 wide |
| 3,235 | 505 | Footer |

- Article title above the banner, 48px/300
- Banner image 1064×709, radius 12
- Body column ~720px, sidebar ~320px
- Body: 18px/400, lh 1.65, `#393939`
- H2 in body: 32px/300
- Sidebar: author card, share links, related posts — all 14px
- No progress bar, no sticky TOC

**Signature:** the 1064px banner is narrower than the 1200px content grid. The image is inset from the text column, which makes the article feel printed rather than web-laid-out.

---

## F. Contact — `/contact`, 900px (single viewport)

- **50/50 split**, full height, no scroll
- Left: full-bleed blurred photo, 720×900
  - H1 "Applied AI for the enterprise" — 64px/300, white, at y≈180
  - Lead 20px
  - Contact block: three lines of email addresses in 14px, `rgba(255,255,255,.8)`
  - Privacy note at the bottom, 12px
- Right: white panel, 720×900
  - Form heading **"Set a meeting with our team"** — 32px/300, `#171719`
  - Sub: 14px `#6b6b6b`
  - Fields: light grey `#f5f5f5` fill, **no border**, radius 8, height 44, placeholder `#9ba1a5`, label above in 14px `#171719`
  - Two-column rows: First/Last, Job title/Phone, Company/Industry, Company size/Country
  - Selects have a chevron
  - Submit: black pill, **144×44**, radius 8 (note: 8, not 50 — form buttons are squarer than marketing buttons)
  - Field vertical rhythm: 24px between rows

**Signature:** the form has **no borders**. Fields are grey rectangles on white. This is the same "separation by value, not by line" rule as the logo tiles.

---

## G. Legal pages

Not captured in this pass but linked: `/privacy-policy`, `/website-terms-of-use`, `/candidate-privacy-notice`, `/bug-bounty`, `/ai-safety`.

Inferred from the footer and the reference's system: narrow 720px prose column, 18px/400 body, 32px/300 H2s, no hero media, no sidebar. The `L` footer still applies.

---

## Cross-page patterns worth naming

### 1. The constant close
Every page ends with the same 640px closing CTA and the same 505px footer. Total 1,145px of identical content. This is not laziness — it means the reader learns the ending once and can then skip it, and it means the site has a consistent *final impression*.

### 2. Component reuse across templates
- The 583px case carousel appears on the homepage and `/agents`
- The 317px `Variant 1` row appears on `/ai-os`, `/industries/*`, `/careers`
- The 4px-gap logo slab appears on the homepage, `/industries/*`, `/about-us`
- The 640px closing CTA appears on all 13 pages

There are perhaps **12 unique section components** in the entire site, recombined. MindMedix currently has 14 unique one-off components with no reuse.

### 3. Page length correlates with product evidence
- `/ai-gateway` (most product UI): 7,455px
- `/industries/healthcare` (has customer video): 6,736px
- `/industries/banking` (no video): 5,860px
- `/ai-transformation` (no product, no video): 4,350px

The pages with the most evidence are the longest. Length is earned by content, not padded.

### 4. Light vs dark is semantic
- Dark hero = product / platform
- Light hero with photo = company / editorial
- White hero with dark type = about / people
- Dark full-bleed video = customer proof

MindMedix currently uses dark everywhere, so the tonal signal carries no meaning.

### 5. Every page has exactly one giant number or word
- Homepage: 200px industry name
- `/deployment`: 40+ and 75%
- `/ai-os`: the lattice
- `/careers`: the globe
- `/about-us`: the investor wall
- `/ai-gateway`: the dashboard

One memorable object per page. Not five.
