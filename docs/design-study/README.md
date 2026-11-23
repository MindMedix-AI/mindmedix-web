# MindMedix AI — Design Study & Upgrade Blueprint

**Status:** Research complete. No site code has been modified.
**Reference:** https://www.wonderful.ai/?scLang=en (captured 1440×900, 390×844)
**Subject:** https://mindmedixai.health (local capture on `:3005`)
**Method:** Full-page and per-section screenshots, computed-style extraction, DOM/`data-framer-name` mapping, video frame analysis, interaction probing.

---

## Documents

| # | File | What it covers |
|---|------|----------------|
| 0 | `README.md` (this file) | Verdict, the five structural problems, the upgrade thesis |
| 1 | `01-reference-home.md` | The reference homepage, section by section, with measurements |
| 2 | `02-reference-pages.md` | Every reference page template, page by page |
| 3 | `03-design-tokens.md` | Type scale, colour, spacing, radii, buttons, grids, shadows |
| 4 | `04-motion-and-media.md` | Motion rules, scroll behaviour, video specs, media budget |
| 5 | `05-current-site-audit.md` | The current MindMedix site, section by section, with defects |
| 6 | `06-mindmedix-blueprint.md` | The new IA and a section-by-section build spec |
| 7 | `07-roadmap.md` | Phased implementation plan with acceptance criteria |

Evidence artefacts live in `/tmp/opencode/ref/` (reference) and `/tmp/opencode/current/` (subject).

---

## The verdict in one paragraph

The current site is a competent dark-mode SaaS landing page. It is not a healthcare-enterprise site. It reads as *generic AI startup*: centred hero over a stock photo, blue glow blobs, uniform 24px-padded card stacks, uppercase blue eyebrows on every section, `rounded-xl` bordered boxes, and zero product imagery. The reference wins not because it has more sections but because it has **three registers** — cinematic (hero, closer), editorial (type-led statements, case cards), and product (real UI, real data) — and it moves between them with disciplined typography and enormous negative space. MindMedix currently has only the middle register, executed at small scale.

The upgrade is therefore not a restyle. It is a **re-registration**: adopt the reference's typographic system and spatial rhythm, then fill the product register with MindMedix's genuine asset — the predictive model, the 34-ward validation, the 97% recall, the CSV-to-forecast workflow.

---

## The five structural problems

### 1. No visual hierarchy of scale
Current heading sizes cluster at 24 / 36 / 60px with weights 600. The reference uses **26 / 32 / 42 / 48 / 64 / 72 / 200px at weight 300**. The gap between a section label (26px) and a hero (72px) is nearly 3×; between a card title (32px) and the industry display (200px) it is 6×. That ratio is what makes the reference feel expensive. MindMedix has a 60px hero and a 36px section heading — a 1.6× ratio. Everything reads at the same volume, so nothing reads as important.

### 2. No negative space
Current sections are 780–1120px tall with 24px internal padding and cards filling the width. The reference uses **80 / 100 / 120 / 180px vertical padding** and **60px page gutters**, with content widths of 1200–1320px inside a 1440px viewport. Roughly 40% of the reference homepage is empty. That emptiness is the product.

### 3. No cinematic register
The reference opens with a **47.4-second, 18.5 MB, 1920×1080 silent loop** at full bleed, with the headline sitting at the bottom-left and CTAs at the bottom-right. MindMedix opens with a static JPEG, a centred headline, and two blurred blue circles. There is no motion, no video, no full-bleed media anywhere on the site (`videos: 0` across all 8 routes).

### 4. No product evidence
The reference repeatedly shows the actual product: a dark dashboard in the AI Gateway hero, a gateway overview panel, product cards, deployment phase diagrams, a live lattice animation. MindMedix describes a predictive model but never *shows* one. The strongest asset — 97% recall on 34 Italian wards — appears as body text.

### 5. Card grammar is generic
Current cards are `rounded-xl` (12px) with 1px slate borders, `rgba(13,33,55,0.3)` fills, and a heading + paragraph + icon. The reference cards are either **full-bleed media with a gradient scrim and text overlaid** (583×583, radius 10.37px), or **flat `#fafafa` tiles with no border at all** (216×80 logo cells, 4px gaps), or **1200×600 cinematic panels** (radius 12px). Borders are almost absent from the reference. Separation comes from background value shifts and image edges.

---

## The upgrade thesis

> **Make MindMedix look like the institution a hospital board already trusts, then prove it with the model.**

Four moves:

1. **Editorial typography.** Replace IBM Plex Sans semibold with a light display face at 300 weight, tight tracking (−0.04 to −0.06em), and a 1.05 line-height. Pair with Inter for UI and a mono for data labels.
2. **Cinematic media.** A hero video built from real hospital operations — corridors at shift change, bed management screens, night wards — treated with a heavy dark scrim so white 72px type sits on it cleanly. No stock smiling doctors.
3. **Product register.** Build a real forecast visual: a 21-day horizon chart, a ward-level heatmap, a staffing gap waterfall. These become the case-study cards and the "how it works" evidence.
4. **Radical restraint.** Remove borders, remove glow blobs, remove uppercase blue eyebrows. Let white space, image edges, and type scale do the separating.

---

## What the reference actually is (so we copy the right thing)

It is **not** a template. It is a Framer site with a hand-built system:

- 7,078px homepage, 9 sections, 13 subpages
- One typeface family for display (ABC Favorit Light 300), one for UI (Inter 400/500), one mono for micro-labels (IBM Plex Mono 400)
- 89 CSS custom properties, but only ~12 are actually load-bearing
- Three background values: `#fff`, `#fafafa`, `#080808`. That's it. No gradients as decoration.
- One accent per context: `#ff3f3f` (alert), `#03a97e` (positive), `#3286f5` (product UI). The marketing pages are almost entirely monochrome.
- Motion is **entrance-only and scroll-linked**, never looping decoration. Words fade in. Cards slide in. The lattice drifts. Nothing bounces.

Copying the *look* without the *ratios* will produce another generic site. The numbers in `03-design-tokens.md` are the deliverable.

---

## Scope of the upgrade

| Area | Current | Target |
|------|---------|--------|
| Homepage sections | 14 stacked, uniform | 10–11, three registers |
| Page templates | 5 (home, about, team, careers, blog) | 9 (+ platform, industries, evidence, contact, legal) |
| Display type | IBM Plex Sans 600 | Light display 300, 26→200px |
| Colour | navy + blue + slate | white / off-white / near-black + one clinical accent |
| Media | 1 static JPEG | 1 hero video, 6–8 product stills, 4–6 case images |
| Motion | none | 5 named patterns |
| Max content width | ~1152px | 1320px (60px gutters at 1440) |
| Vertical rhythm | 24px padding | 80/100/120/180px section padding |

---

## Reading order

Start with `03-design-tokens.md` — it is the contract. Then `01-reference-home.md` to see the tokens in sequence. Then `05-current-site-audit.md` to see what must be removed. `06-mindmedix-blueprint.md` is the build spec; `07-roadmap.md` is the schedule.
