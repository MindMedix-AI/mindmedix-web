# 05 — Current Site Audit

Subject: `http://localhost:3005/en` (Next.js 14 dev build, production content)
Captured: 8 routes, full-page + per-section, 1440×900.
Source: `src/components/*.tsx`, `src/app/[locale]/globals.css`, `tailwind.config.ts`.

**Headline numbers:** 10,218px tall · 14 sections · **0 videos** · 1 static hero image · 10 of 14 sections use identical `py-24 px-6` · 38 `font-semibold` · 14 `rounded-xl` · 16 `border-white/5` · 2 blue glow blobs.

---

## 1. The system, as built

### Design tokens (actual)

```css
--bg-dark: #0a1929;
--bg-card: #0d2137;
--accent-blue: #2d8cff;
--text-primary: #f8fafc;
--text-muted: #94a3b8;
--border-subtle: rgba(148,163,184,.12);
```

Font: IBM Plex Sans only (`--font-ibm-plex`), weights 400/500/600/700.
Tailwind extends a 10-step `primary` ramp (50–950) and a 3-step `accent` ramp — **13 colour tokens, of which 4 are used**.

### Type scale (measured)

| Element | Size | Weight | LH | LS | Colour |
|---------|------|--------|----|----|--------|
| H1 (hero) | 60 | **600** | 60 (1.0) | −1.5 | `#fff` |
| H2 (section) | 36 | **600** | 40 (1.11) | normal | `#fff` |
| H2 (small) | 24 | **600** | 32 | normal | `#fff` |
| H3 (card) | 18 | **600** | 28 | normal | `#fff` |
| H4 | 16 | **600** | 24 | normal | `#fff` |
| Lead | 18 | 400 | 28 (1.56) | normal | `#e2e8f0` |
| Body | 16 | 400 | 26 (1.63) | normal | `#94a3b8` |
| Body sm | 14 | 400 | 22.75 | normal | `#94a3b8` |
| Eyebrow | 14 | **500** | 20 | **+0.7** | `#2d8cff` |
| Micro | 12 | 400 | 19.5 | normal | `#64748b` |

**The ratio problem:** 60 → 36 → 18. That is a 1.67× step. The reference is 72 → 48 → 26 → 12, a 1.5–2× step but starting from a 200px ceiling. More importantly, every heading is **600 weight**, so size is the *only* hierarchy signal, and with a 1.67× ratio there is very little of it.

**Letter-spacing is `normal` on every heading except H1.** At 36px, normal tracking on a semibold grotesque reads loose and generic. The reference tightens to −0.04em at 48px.

### Colour usage

- Body background `#0a1929` — a desaturated navy
- Card fill `rgba(13,33,55,.3)` over `#0a1929` → effectively `#0b1c2e`
- Card border `rgba(255,255,255,.05)` → nearly invisible
- Accent `#2d8cff` used for: eyebrows, icons, links, CTA fills, glows, borders, numbers, hover states, focus rings, shadows
- Slate text `#94a3b8` for all body copy

**The accent does 9 jobs.** When one blue means "eyebrow" and "primary CTA" and "hover border" and "glow" and "focus ring", it stops meaning anything. The reference reserves its accent for a single semantic role.

**Contrast:** `#94a3b8` on `#0a1929` = 6.4:1 (AA pass). `#64748b` on `#0a1929` = 3.2:1 — **fails AA for body text**, passes only for large/non-text. It is used for 12px source notes and footer meta, which is body-size text. This is a real accessibility defect.

### Spacing

- Section padding: `py-24 px-6` = 96px / 24px
- Content width: `max-w-6xl` = **1152px**
- At 1440 viewport: 1440 − 1152 = 288 → **144px effective gutter** at large screens, but only **24px** at the `px-6` level on mobile
- Card padding: `p-6` = 24px
- Grid gap: `gap-6` = 24px, `gap-8` = 32px, `gap-16` = 64px

The 24px gutter is the problem. On a 1440 screen the content floats in the middle with 144px of margin, which reads as *centred*, not *composed*. The reference uses 60px gutters and 1320px content — the content nearly fills the frame, and the margin is deliberate rather than residual.

### Section rhythm

```
0      Hero             h 810   min-h-[90vh]
810    ProofBar         h 185   py-12
995    WhoWeServe       h 237   py-16
1232   Problem          h 859   py-24
2091   Solution         h 818   py-24
2909   HowItWorks       h 804   py-24
3713   Transparency     h 790   py-24
4503   ValueProposition h 784   py-24
5287   Trust            h 779   py-24
6066   About            h 1001  py-24
7067   Faq              h 1126  py-24
8193   PilotOffer       h 658   py-24
8851   Contact          h 1078  py-24
9929   Footer           h 289
```

Eleven consecutive sections at 780–1,126px with the same padding. The page has no tempo. A reader scrolling has no signal that one section has ended and another begun, other than the content changing — and since every section is "eyebrow + H2 + grid of bordered cards", the content barely changes either.

---

## 2. Section-by-section

### 2.0 Header (`Header.tsx`)

- Fixed, dark, `backdrop-blur`, full width
- Logo left, 4 links centre-right, language toggle, "Request Pilot" CTA
- CTA: white bg, `#0a1929` text, `rounded-lg` (8px)
- No scroll state change; it is always the same dark bar
- Mobile: hamburger → full-screen dark panel

**Defects:**
- The CTA is 8px radius while every other button is 8px — consistent, but 8px is a *form* radius. The reference's marketing CTAs are 50px pills. This single change moves the site from "dashboard" to "editorial".
- The nav never becomes transparent over the hero, so the hero has no full-bleed quality — it starts below a solid bar.
- No dropdowns. Four flat links. For a site with 8 routes that is fine, but it means the nav carries no information architecture.

### 2.1 Hero (`Hero.tsx`, 82 lines)

```tsx
<section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
  <Image ... className="object-cover object-[50%_30%]" />
  <div className="absolute inset-0 bg-gradient-to-b from-[#0a1929]/60 via-[#0a1929]/30 to-[#0a1929]/85" />
  <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#2d8cff]/8 rounded-full blur-3xl" />   // line 25
  <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-[#2d8cff]/4 rounded-full blur-3xl" />  // line 26
  <div className="relative max-w-5xl mx-auto text-center z-10">
    <p className="... uppercase mb-4">INSTITUTIONAL WORKFORCE INTELLIGENCE</p>
    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold ... drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
```

**This is the archetypal generic-AI hero.** Every element is a tell:

| Element | Why it reads generic |
|---------|---------------------|
| `flex items-center justify-center` | Centred hero = template. The reference is bottom-left. |
| `min-h-[90vh]` | 90vh leaves a 10% sliver of the next section — indecisive. Either 100vh or a fixed 900px. |
| Two `blur-3xl` blue circles | The "AI glow blob" is the single most recognisable 2023–24 AI-startup cliché. |
| Uppercase blue eyebrow | Used on 13 of 13 components. It is a tic, not a system. |
| `font-semibold` at 60px | Semibold display at 60px looks like a headline in a slide deck. |
| `drop-shadow` on the H1 | Compensating for a busy photo instead of grading the photo. |
| Static JPEG | No motion, no video, no life. |
| 3 CTAs (demo, pilot, scroll) | Three equal-weight actions = no primary action. |

**Measured:** H1 at 60px/600, `max-w-5xl` (1024px), centred. The photo is `mindmedix_ai_cover.jpeg` — a stock-style healthcare image with a blue overlay.

### 2.2 ProofBar (`ProofBar.tsx`, 31 lines)

```
bg-slate-900/40 border-t border-white/5 py-12 px-6
grid grid-cols-2 md:grid-cols-4 gap-8
text-3xl md:text-4xl font-bold   ← "bold", the only bold on the site
```

Four stats: 97% recall, 34 wards, 21 days, 3 weeks. Good content, weak form:
- `font-bold` at 30–36px, not `font-light` at 48px
- Numbers are the same blue as everything else
- No unit hierarchy (the `%` and `days` are the same size as the digits)
- Sits in a `bg-slate-900/40` band that is nearly identical to the page background, so the "band" reads as a mistake rather than a device

### 2.3 WhoWeServe (`WhoWeServe.tsx`, 34 lines)

- `py-16` (the only 16) — inconsistent with the other 10 sections
- Two-column: label left, 2×2 chip grid right
- Chips: `p-3 rounded-lg border border-white/5 bg-[#0a1929]/50` with a 6px blue dot
- **The chips are 24px-tall rows of text with a dot.** They carry no information beyond the text itself. This is a list disguised as a component.

### 2.4 Problem (`Problem.tsx`, 39 lines)

- `py-24 bg-[#0d2137]/30`
- Eyebrow, H2 (36/600), lead, then 2×2 grid of cards
- Cards: `p-6 rounded-xl border border-white/5 bg-[#0a1929]/50 hover:border-[#2d8cff]/20`
- Card titles: "Nursing Deficit: 175,000 units", "Bed Management Under Pressure", etc.
- Footnote: `text-xs text-slate-500 italic` — **3.2:1 contrast, italic, 12px.** Three accessibility problems in one line.

**Defect:** the four problems are the most important content on the page and they are rendered as four identical bordered boxes. No numbers, no icons that mean anything, no visualisation of "175,000". A stat like that should be 96px.

### 2.5 Solution (`Solution.tsx`, 62 lines)

- `py-24`, two-column, `lg:grid-cols-2 gap-16`
- Left: eyebrow, H2, lead, 4 feature rows with `w-10 h-10 rounded-lg bg-[#2d8cff]/10` icon squares
- Right: 4 stat cards, `p-6 rounded-xl border border-white/10 bg-[#0d2137]`, numbers at `text-3xl font-bold` with `group-hover:scale-105`

**Defects:**
- The `rounded-lg` icon square with a tinted background is the second-most-common AI-startup tell after the glow blob. The reference uses **no** icon containers.
- `group-hover:scale-105` on the stat number — a scale transform on text. This is the only scale motion on the site and it is on the least appropriate element.
- The right column is four boxes of equal size and weight. It is a dashboard of nothing.

### 2.6 HowItWorks (`HowItWorks.tsx`, 63 lines)

- `py-24 bg-[#0d2137]/30`
- 4 steps in a row, connected by `absolute h-px bg-gradient-to-r from-transparent via-[#2d8cff]/30 to-transparent`
- Each step: `w-12 h-12 rounded-full bg-[#2d8cff]/20 border border-[#2d8cff]/40` with a number
- Then a security callout: `p-6 rounded-xl border-[#2d8cff]/20 bg-[#2d8cff]/5`

**Defects:**
- The connecting line is a **horizontal gradient rule through the middle of the circles**, which visually cuts the numbers in half.
- Steps are `flex-col items-center text-center` — centred text in a 4-up grid. Centre-aligned body copy is harder to read and looks like a pricing table.
- The process has no visual. "CSV upload → model → forecast" is a *flow*; it is rendered as four text blocks with numbers.

### 2.7 Transparency (`Transparency.tsx`, 102 lines)

The most interesting section on the site — a "model facts" panel and a "top 5 predictive signals" bar list.

- `py-24 bg-[#0a1929]`
- Two `p-8 rounded-2xl bg-[#0d2137]/40 border border-white/5` panels
- Left: model facts (recall, precision, AUC, validation set)
- Right: 5 horizontal bars with `%` values

**Defects:**
- `rounded-2xl` (16px) here vs `rounded-xl` (12px) everywhere else — an undocumented one-off
- The bars are `h-2` blue fills on a `bg-white/5` track, with the label above and the value right — a default chart, not a designed one
- `text-xl font-semibold text-[#2d8cff]` for the left heading and `text-xl font-semibold text-white` for the right — inconsistent semantic colour
- The section is **centred H2** while every other section is left-aligned. Another one-off.

**This is the section to rebuild first.** It contains the proof. It should be the largest, most confident block on the page, not a two-card afterthought at y=3,713.

### 2.8 ValueProposition (`ValueProposition.tsx`, 41 lines)

- `py-24`
- 3 cards: `p-6 rounded-xl border border-white/5 bg-[#0d2137]/30 hover:border-[#2d8cff]/30 hover:bg-[#0d2137]/50`
- Each: `w-10 h-10 rounded-lg bg-[#2d8cff]/10` icon, H3, body

**Defect:** identical grammar to Problem (2.4), Solution right column (2.5), Trust (2.9). Four sections in a row are "grid of bordered cards with icon + title + paragraph". By the fourth, the reader has stopped reading.

### 2.9 Trust (`Trust.tsx`, 45 lines)

- `py-24 bg-[#0d2137]/30`
- Same card grid, but icons are `bg-emerald-500/10` — **the only green on the site**
- Content: GDPR, EU AI Act, data residency, encryption

**Defect:** green appears once, in one section, for four icons, and never again. It is neither semantic nor systematic. Either adopt a signal palette or stay monochrome — do not introduce a one-off hue at y=5,287.

### 2.10 About (`About.tsx`, 94 lines)

- `py-24`
- Founder block: `p-6 rounded-xl bg-gradient-to-br from-[#2d8cff]/10 to-transparent border border-[#2d8cff]/20`
- Quote, name, `text-xs uppercase tracking-widest` role
- Then an "AI for operators" block

**Defects:**
- `bg-gradient-to-br from-[#2d8cff]/10 to-transparent` — a decorative gradient on a content card. The reference uses zero decorative gradients.
- `tracking-widest` (0.1em) on the role, while every other eyebrow uses `tracking-wider` (0.05em). Two tracking values for the same role.
- The founder photo is small and square. On a trust-driven healthcare site, the founder should be a real portrait at 400px+, not a 64px avatar.

### 2.11 Faq (`Faq.tsx`, 72 lines)

- `py-24 bg-[#0a1929]`
- Accordion: `border border-white/10 rounded-xl bg-white/5 hover:bg-white/[0.07]`
- `mt-12 p-6 rounded-xl border-[#2d8cff]/20 bg-[#2d8cff]/5` callout at the end

**Defects:**
- 1,126px tall — the longest section on the page — for content that is secondary
- Each item is a bordered rounded box. Six bordered boxes stacked. The reference uses **hairlines only** for accordions (see `/ai-transformation`).
- No `+`/`−` indicator with rotation; it uses a chevron that likely just flips

### 2.12 PilotOffer (`PilotOffer.tsx`, 62 lines)

- `py-24 bg-gradient-to-b from-[#0d2137]/30 to-transparent`
- 3 cards `p-8 rounded-2xl border border-white/5 bg-[#0a1929]/40`
- CTA: `px-12 py-5 text-lg font-semibold bg-[#2d8cff] rounded-lg shadow-xl shadow-[#2d8cff]/30`

**Defects:**
- `shadow-xl shadow-[#2d8cff]/30` — a coloured glow shadow on the primary CTA. The reference has **no** button shadows.
- `px-12 py-5 text-lg` = ~180×64px button. Oversized relative to the 50px reference standard, and inconsistent with the hero's `px-8 py-4`.
- Three offer tiers rendered as three equal cards = pricing table grammar applied to a single offer.

### 2.13 Contact (`Contact.tsx`, 226 lines)

- `py-24 bg-[#0d2137]/30`
- Two-column: left copy + "who this is for", right form
- Inputs: `px-4 py-3 rounded-lg bg-[#0a1929] border border-white/10 text-white placeholder-slate-500 focus:border-[#2d8cff]/50`
- Submit: blue, `rounded-lg`

**Defects:**
- Inputs have **borders** (`border-white/10`) and a dark fill. The reference uses borderless light-grey fills. Borders on dark inputs create a "terminal" feel.
- 226 lines for a form — the most complex component on the site, and the least designed.
- The section is 1,078px tall and sits at the very bottom, after the FAQ. A healthcare buyer who has decided to act must scroll 8,851px to do it.

### 2.14 Footer (`Footer.tsx`)

- Dark, 4-column link grid, logo, legal line
- ~289px tall

**Defects:**
- No closing CTA above it (the Contact section serves that role, but it is a form, not a statement)
- No giant wordmark, no signature
- The footer is the last thing a visitor sees and it is the least considered part of the page

---

## 3. Cross-cutting defects

### 3.1 Repetition without system

| Pattern | Count | Files |
|---------|-------|-------|
| `py-24 px-6` | 10 | Problem, Solution, HowItWorks, Transparency, ValueProposition, Trust, About, Faq, PilotOffer, Contact |
| `max-w-6xl` | 10 | same |
| Blue uppercase eyebrow | 13 | all |
| `font-semibold` | 38 | all |
| `rounded-xl` | 14 | 7 files |
| `border-white/5` | 16 | 8 files |
| `hover:border-[#2d8cff]` | 7 | 6 files |
| Accent shadow | 3 | Hero, Solution, PilotOffer |

This is repetition **without abstraction**. Each section re-implements the same card by hand, which is why the radii drift (8 / 12 / 16), the tracking drifts (0.05 / 0.1em), and the backgrounds drift (`/30`, `/40`, `/50`, `bg-white/5`).

The reference has ~12 section components reused across 13 pages. MindMedix has ~14 section components reused zero times.

### 3.2 Every section is a grid of boxes

Count the boxes on the current homepage: 4 proof stats + 4 audience chips + 4 problem cards + 4 solution features + 4 stat cards + 4 steps + 2 transparency panels + 5 signal bars + 3 value cards + 4 trust cards + 2 about panels + 6 FAQ items + 3 pilot cards + 1 form ≈ **50 bordered boxes**.

The reference homepage has: 12 logo tiles (borderless), 7 case cards (image), 1 statement (no box), 1 lattice (no box), 1 industry card (image), 2 link cards. ≈ **23 surfaces, of which 18 are media or flat tiles.**

The ratio of *box* to *media* is the difference between a template and a designed page.

### 3.3 No media

- 0 `<video>` elements
- 1 hero image, reused as the OG image
- 0 product screenshots
- 0 customer photographs
- 0 diagrams
- 2 decorative blur circles

A site about *predicting hospital operations* contains **no image of a hospital operation**. The strongest asset — the forecast — is never shown.

### 3.4 Accessibility defects

| Issue | Location | Severity |
|-------|----------|----------|
| `#64748b` on `#0a1929` = 3.2:1 at 12px | Problem footnote, footer meta | **Fail AA** |
| `text-xs italic` for source citations | Problem | Fail (size + contrast + style) |
| `focus:border-[#2d8cff]/50` only | Contact inputs | Weak focus indicator |
| `group-hover:scale-105` on stat text | Solution | Motion without `prefers-reduced-motion` guard |
| No `prefers-reduced-motion` block anywhere | globals.css | Fail |
| Chevron-only accordion state | Faq | No `aria-expanded` audit done — verify |
| 24px gutter on mobile | all | Tight but passable |

Global `*:focus-visible { outline: 2px solid #2d8cff }` is present and correct. That is one thing done well.

### 3.5 Copy/format defects visible in the audit

- "INSTITUTIONAL WORKFORCE INTELLIGENCE" — an eyebrow that says nothing a hospital COO would recognise
- "Predictive Operational Crisis Management for European Hospitals." — 8 words, 60px, 3 lines. The reference's hero is 7 words at 72px and reads faster because it is shorter and set lighter.
- "Based on real data, not promises" — a good line buried as an H2 in a section nobody reaches
- The FAQ is longer than the product explanation

---

## 4. What is actually good (keep it)

Not everything should be thrown away. These survive:

1. **The content strategy.** 97% recall, 34 wards, 21-day horizon, 175,000 missing nurses, GDPR/EU AI Act, CSV-in/forecast-out, zero-risk pilot. This is specific, quantified, and credible. The reference is vaguer than MindMedix on substance.
2. **The Transparency section's intent.** Showing model facts and feature importance is exactly the right instinct for a healthcare buyer. It just needs to be 3× larger and better designed.
3. **The language toggle (IT/EN).** The reference has EN only. MindMedix's Italian market needs this.
4. **The global focus-visible style.** Correct and rare.
5. **The pilot offer.** "You give us the CSV, we give you a forecast" is a genuinely strong, low-risk offer. It deserves a full section with a diagram, not three cards.
6. **The founder story.** A named founder with a clinical motivation is a trust asset. It needs a portrait and space.

---

## 5. The delta, quantified

| Dimension | Current | Reference | Delta |
|-----------|---------|-----------|-------|
| Page height | 10,218 | 7,078 | −31% |
| Sections | 14 | 9 | −36% |
| Videos | 0 | 1 (+1 case video) | +2 |
| Product visuals | 0 | 6 | +6 |
| Display sizes | 3 (18/36/60) | 7 (26/32/42/48/64/72/200) | +4 |
| Display weights | 600 | 300 | −300 |
| Section paddings | 1 (96px) | 4 (80/100/120/180) | +3 |
| Content width | 1,152 | 1,320 | +168 |
| Gutter | 24 (mobile) / 144 (effective) | 60 | +36 |
| Card radii | 8/12/16 | 8/10/12/50 | systemised |
| Border usage | 16 instances | ~3 | −13 |
| Shadows | 3 coloured | 1 neutral | −2 |
| Accent jobs | 9 | 1 per context | −8 |
| Section components | 14 unique | 12 reused | systemised |
| Motion patterns | 0 | 5 | +5 |
| Contrast failures | 1 confirmed | 0 | −1 |

---

## 6. Root cause

The site was built **section by section, each one solved independently**. That is why:

- every section re-declares `py-24 px-6 max-w-6xl`
- every section invents its own card
- every section adds the same eyebrow because the previous one had it
- radii drift from 8 to 12 to 16
- a green appears once and never returns

There is no token layer, no component layer, and no layout primitive. The fix is not a redesign of 14 sections. It is **a design system plus 10 sections built from it**. That is the plan in `06-mindmedix-blueprint.md`.
