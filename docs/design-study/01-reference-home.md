# 01 — Reference Homepage Teardown

Source: `https://www.wonderful.ai/?scLang=en`, 1440×900, DPR 1, light scheme.
Document height: **7,078px**. Nine sections. Body background `#ffffff`.

Coordinates are document-space (`y` measured from top of page). All numbers are from computed styles, not estimation.

---

## Section map

| # | Name (`data-framer-name`) | y | height | Background |
|---|---------------------------|---|--------|------------|
| 1 | `Hero animation` | 0 | 900 | `#000` (video) |
| 2 | `Section Clients` | 900 | 401 | transparent on white |
| 3 | `ScrollContainer` / `Cards` | 1,534 | 583 | transparent |
| 4 | `Main` | 2,141 | 800 | transparent |
| 5 | `AIOS` / `Hero Lattice` | 2,941 | 855 | `#080808` |
| 6 | `Tag & Title` | 3,255 | 251 | overlays AIOS |
| 7 | `Industries Section` | 3,796 | 979 | transparent |
| 8 | `Closer` | 5,858 | 716 | full-bleed image |
| 9 | `Default` (About/Careers cards) | 6,141 | 312 | transparent |
| 10 | `L` (footer) | 6,573 | 505 | `#080808` |

Note the deliberate **overlap** at 3,255: `Tag & Title` sits inside the AIOS block rather than after it. This is a compositional device, not a bug — the label and headline float over the dark lattice, and the lattice continues behind them.

---

## 0. Global chrome

### Announcement bar
- Full width, **48px** tall, `position: fixed`, `z-index: 10`
- Padding `12px 20px`; inner content 1400px wide
- Rotating messages, each `position: absolute`, cross-fading every ~4s
- Text: Inter **14px/400**, line-height 21px, `#393939`; "Read more →" in `#171719`
- Background transparent over the hero, then `rgba(255,255,255,0)` — it does **not** get a solid fill; it inherits the hero's darkness and flips to dark text on scroll

### Navigation
- Sits below the announcement bar: y=48, height **60px**
- Padding `12px 60px`, content width **1320px**, `justify-content: space-between`, `align-items: center`
- No background, no border, no blur at rest
- Logo: SVG mark + wordmark, left at x=60, ~110px wide
- Links: Platform, Industries, Company, Blog — Inter **16px/400**, lh 19.2px, `letter-spacing: -0.5px`, `#fff`
- Link positions: x=230, 331, 452, 550 → **~101px pitch** (text width + 32px gap)
- Right cluster: language pill (EN, bordered, ~56×36) + CTA pill
- CTA: **87×36px**, radius **50px**, `background: #fff`, text Inter **12px/400**, `ls -0.5px`, `#000`, padding `6px 12px`
- Total fixed chrome height: **109px** (48 + 60 + 1px hairline at y=108)

The hairline at y=108 is a 1px `rgba(255,255,255,0)` divider — invisible at rest, used as a scroll-progress anchor.

### Dropdown menus
Hover-triggered, opened by pointer position (not click). Panels are large, light, and typographic:
- Platform menu: multi-column, ~880px wide, white, radius ~12px, soft shadow, column labels in mono 12px uppercase grey, links in Inter 16px `#171719`, each with a one-line description in 14px `#6b6b6b`
- Industries menu: single column of 7 industries with small arrow affordances
- Company menu: About, Careers, Press, Contact, legal
- No mega-menu imagery. Text only.

---

## 1. Hero animation — 1440×900

### Media
- `<video>` **1440×900**, `src` = `https://cdn.wonderful.ai/videos/homepage-v3/homepage-v3-desktop-1920x1080.mp4`
- Source **1920×1080**, **47.4s**, **18.48 MB**, ~3.12 Mbps
- `loop muted playsinline preload="auto"`, `object-fit: cover`
- Poster frame served from `framerusercontent.com`
- Container `background: #000` so the first paint is black, not white

### Content
- H1 at **x=60, y=668.8**, width 946px, height 151.2px
  - **72px / weight 300 / line-height 75.6px (1.05) / letter-spacing −3.6px (−0.05em)**
  - Colour `#fafafa`
  - Text: "Accelerate AI transformation across the enterprise" — 3 lines
- Lead paragraph at bottom-right of the same block:
  - **20px / 400 / lh 25px (1.25) / ls −0.4px (−0.02em)**, `#fafafa`
  - Max width ~460px
- CTA pair, bottom-right, y≈810:
  - "Get in touch": **140×50**, radius **50px**, `#fff` bg, `#000` text, padding `6px 18px`, 16px/400, lh 26px, ls −0.5px
  - "Explore the platform": **178.6×50**, radius 50px, transparent bg, **1px white border**, white text
  - Gap between buttons: 8px

### Composition rule
The headline occupies the **left 66%**, the paragraph and CTAs the **right 33%**, and both sit in the **bottom third**. The top two-thirds of the frame is pure video. This is the single most imitated detail of the reference and the one most often got wrong: it is not a centred hero.

### Video content (frame analysis, 1 frame / 6s)
The 47s loop is a sequence of abstract-to-concrete shots: light blooms, macro textures, then human/office fragments, all graded cool with a slow push. It contains **no legible UI and no text**. It functions as moving texture, not as a demo. Critically, it is dark enough at the bottom that white type never needs a scrim.

**Design consequence:** a MindMedix hero video must be shot/graded to hold white type at the bottom. If the footage is bright, add a bottom-up gradient `rgba(0,0,0,0) → rgba(0,0,0,.55)` at 40% height rather than a full overlay.

---

## 2. Section Clients — y 900, h 401

- Padding **`80px 60px 0`**, gap **42px**
- Label: `<h2>` **26px / 300 / lh 32.5px (1.25) / ls −1.3px (−0.05em)**, `#171719`, **centred**
- Text: "Trusted by leading enterprises across industries"
- The `<h2>` is split into per-word `<span>`s with `opacity: 0.001` at rest — a word-by-word fade-in on scroll. Each word animates independently.

### Logo grid
- Container **1320×164**, `gap: 4px`
- Two rows of **6 tiles**, each row **1320×80**
- Tile width ≈ **216.6px** (1320 − 5×4) / 6
- Tile background **`#fafafa`**, no border, no radius visible at this size (effectively 0)
- Logos are greyscale PNG/SVG at **~47% opacity** (`Image` node `opacity: 0.47`), centred
- Recognisable marks in the capture: Infosys, ETSM, BMW, Vodafone, PPC, UniCredit, BNL, Philip Morris

### Why it works
The 4px gap is the tell. A 16px or 24px gap would read as "card grid". At 4px the tiles fuse into a single light slab with logos floating in it — closer to a print sponsor block than a UI component.

---

## 3. ScrollContainer / Cards — y 1,534, h 583

- No section padding; the carousel bleeds to both edges
- Cards: **583×583**, radius **10.37px**, `overflow: hidden`
- Horizontal gap **16px** (x positions 62, 661, 1260, 1859…)
- Total scroll width **4,301px** for 7 cards in a 1,440px viewport
- First card offset **62px** from the left edge — i.e. it respects the 60px gutter, then the track runs off-screen
- Each card: full-bleed image, gradient scrim bottom-up, small arrow icon top-right, title bottom-left in white
- Titles are case studies: "Agentifying a national telecom operator", "Collections across 2.5 million clients", "Internal IT automation"
- Interaction: horizontal drag/scroll; no visible arrows or dots. The next card peeking at x=661 is the affordance.

### Composition rule
Square cards at 583px with a 1,440 viewport means **2.35 cards visible**. Never 2, never 3. The fractional card is the scroll hint and the reason the section feels like a filmstrip rather than a grid.

---

## 4. Main — y 2,141, h 800

- Padding **`100px 60px`**
- Contains a single paragraph of ~19 words: "We bring together the AI platform, deployment teams, and strategic partnerships to transform how enterprises work."
- **Scroll-driven word-by-word colour reveal.** Each word is a `<span>`.
  - Rest state: `rgba(144,144,144,0.26)`
  - Mid state: `rgb(74,74,74)`
  - Resolved state: `rgb(0,0,0)`
  - The reveal is tied to scroll position, not time. Words resolve left-to-right, top-to-bottom as the block crosses the viewport.
- Type size is large — the block occupies 800px of height for 19 words, implying roughly **56–64px** display with generous line-height.

### Why it works
It is a 800px-tall section containing one sentence. The restraint is the message: the company is confident enough to spend a full viewport on a single claim. It also creates a deliberate **pause** between the carousel and the dark AIOS section.

### Implementation note
This is the highest-value motion pattern to port, and the cheapest: 19 spans, an IntersectionObserver, and a scroll-progress calculation. No library needed.

---

## 5. AIOS / Hero Lattice — y 2,941, h 855

- Background **`#080808`**, `padding: 24px 60px 0`, gap 120px
- Film-grain texture overlay (subtle noise, ~3–5% opacity)
- A **dot lattice**: a grid of small dots, roughly 40×24, with one brighter dot travelling along the lattice paths
- Centred content stack:
  - Micro-label: "wonderful AI OS" — mono **12px/400**, uppercase, letter-spacing wide, grey
  - Headline: **64px / 300 / lh 67.2 (1.05) / ls −3.84 (−0.06em)**, `#fafafa`, centred, max-width ~950px
  - Text: "The unified operating layer for the AI-native enterprise"
  - CTA: "Explore the OS" pill, white bg, black text, 50px tall
- Below the copy: **parallax image cards** — 3–4 landscape panels that drift at different rates as the section scrolls, partially cropped by the section bottom
- The lattice dots also parallax subtly, slower than the cards

### Why it works
It is the only dark section on the homepage, and it arrives after 2,941px of white. The tonal flip is the drama. The grain prevents the `#080808` from looking like flat CSS black — it reads as film.

---

## 6. Tag & Title — y 3,255, h 251

- Width 950, centred, **overlaps the AIOS section** (starts 314px into it)
- This is the AIOS headline block described above. Listed separately because Framer names it separately and because its overlap is intentional.
- z-index above the lattice; the lattice continues behind and below it.

---

## 7. Industries Section — y 3,796, h 979

- Padding **`100px 60px 180px`**, gap **80px**
- Headline: **48px / 300 / lh 50.4 (1.05) / ls −1.92 (−0.04em)**, `#171719`
- Text: "Deep in regulated, mission-critical industries"
- Sub-copy: 20px/400, `#6b6b6b`, max-width ~520px

### Pill tab switcher
- Horizontal row of 7 pills: Banking, Telecommunications, Healthcare, Utilities, Insurance, Retail, Airlines
- Each pill: ~40px tall, radius 50px, 1px border `#e6e6e6`, transparent bg, Inter 14px
- Active pill: `#171719` bg, white text
- The row is scrollable on narrow viewports

### Feature card
- **1200×600**, radius **12px**, centred (x=120 in a 1440 viewport)
- Full-bleed industry image
- Dark overlay (roughly `rgba(0,0,0,.35)` plus a bottom gradient)
- Centred display word: **200px / 300 / lh 210px (1.05) / ls −12px (−0.06em)**, `#fafafa`. In the capture this is "Healthcare" — the word *is* the image.
- Bottom-left: subtitle "Accuracy, Compliance, and Trust" — Inter 14px, white
- Bottom-right: "Explore more" — Inter 14px, white, with arrow
- Card padding: `240px 24px 44px` — i.e. the 240px top padding is what pushes the giant word into the optical centre

### Below the card
A second card row at y=5,138 (h 600) showing the adjacent industry, partially revealed — same 1200×600, radius 12, with the same centred giant word. This creates a vertical "deck" feel.

### Why it works
The 200px word is doing the work that an illustration would do elsewhere. It is also a **navigation** element — clicking the word goes to the industry page. Type as UI.

---

## 8. Closer — y 5,858, h 716

- Full-bleed **1440×716** photograph, `object-fit: cover`
- The photo is **heavily blurred** (CSS `filter: blur()` or a pre-blurred asset) — figures are unrecognisable, only colour and light survive
- Padding `120px 60px`, gap 60px
- Headline at left: **48px / 300 / lh 50.4 / ls −1.92**, `#fafafa`, width ~700px
  - "The team building the future of applied AI."
- Supporting text at right: x=900, width **460px**, 16px/400, `rgba(255,255,255,.75)`
- No CTA in this block — the CTA is in the cards below

### Why it works
The blur is the entire trick. A sharp photo of a team would be a stock-photo cliché. A blurred one reads as *memory* and *scale* — "there are a lot of these people and they are in motion". It also guarantees the white type is legible without a scrim.

---

## 9. Default (About / Careers cards) — y 6,141, h 312

- Container **1280×312**, x=80 (note: 80px gutter here, not 60 — the cards are inset differently from the text sections)
- Two cards side by side, gap ~24px
  - **About us** — dark glass over a photo, ~628×312, radius 12px, white type, circular arrow button bottom-right (~44px, white, black arrow)
  - **Careers** — flat `#fafafa`, ~628×312, radius 12px, dark type, same circular arrow
- Card title: **32px / 300 / lh 36.8 / ls −1.28**, `#f5f5f5` / `#171719`
- No borders. The contrast between the dark glass card and the light flat card is the separation.

---

## 10. Footer `L` — y 6,573, h 505

- Background **`#080808`**, `overflow: hidden`
- Two bands: Top (332px) and bottom (173px)

### Top band
- Padding **60px**; inner container **1200px** at x=120
- Left column, **233px** wide at x=120:
  - Logo (white wordmark) at y=6,649
  - Tagline: "Transform your operating model with Wonderful." — Inter **12px/400**, lh **13.2px**, ls **−0.12px**, `rgba(255,255,255,.7)`, width 183px
  - CTA pill: **109×37**, radius 50px, white bg, Inter **14px/400** lh 21px ls −0.28px, `#171719`
  - Copyright: "© 2026 Wonderful AI B.V." — Inter 12px/400, `rgba(255,255,255,.7)`
- Right cluster, **808px** at x=512, **5 columns**, gap **60px**:
  - Column labels: Inter **12px/400**, lh 13.2px, ls −0.12px, `rgba(255,255,255,.7)`
  - Links: Inter **14px/500**, lh **16.8px**, ls **−0.5px**, `rgba(255,255,255,.7)`
  - Vertical pitch between links: **26.5px** (y = 6659, 6685, 6712, 6739, 6766, 6793)
  - Columns: Platform (6 links) · Industries (7) · Company (5) · Social (2) · Legal (6)
  - Column x positions: 512, 711, 910, 1,038, 1,100 — the last two are narrower (Social and Legal have shorter labels)
- No dividers, no borders, no hover underline. Hover is an opacity lift only.

### Bottom band
- 173px tall
- A single giant cropped wordmark: "wonderful", **~330px** tall, set at the very bottom, cropped by `overflow: hidden`
- Colour is a very dark grey — `rgba(255,255,255,.04)` to `.06` — visible as a texture, not as a logo
- It spans the full 1440 width and is cut off at the baseline

### Why it works
The giant cropped wordmark is the signature move. It gives the footer a **floor** — a visual full-stop — without adding content. It costs one line of markup.

---

## Vertical rhythm summary

```
0      ─ announcement (fixed, 48)
48     ─ nav (60)
108    ─ hairline
0      ─ hero (900)
900    ─ clients        pad 80/60/0     gap 42
1534   ─ cards          no pad          h 583
2141   ─ main statement pad 100/60      h 800
2941   ─ AIOS dark      pad 24/60/0     h 855
3796   ─ industries     pad 100/60/180  h 979
5858   ─ closer         pad 120/60      h 716
6141   ─ about/careers  (80px gutter)   h 312
6573   ─ footer         pad 60          h 505
7078   ─ end
```

Note the **alternating rhythm**: 80 → 0 → 100 → 24 → 100 → 120 → 0 → 60. It is not a uniform `py-24`. Each section's padding is chosen to serve its content: the carousel needs zero (bleed), the statement needs 100 (breathing), the closer needs 120 (cinema).

---

## Interaction inventory (homepage)

| Pattern | Trigger | Behaviour |
|---------|---------|-----------|
| Word fade | scroll into view | per-word opacity 0.001 → 1, staggered |
| Word colour reveal | scroll progress | `rgba(144,144,144,.26)` → `#4a4a4a` → `#000` |
| Carousel | drag / wheel | horizontal scroll, 16px gaps, no snap |
| Industry tabs | click | swaps 1200×600 card content, cross-fade |
| Lattice drift | scroll + time | dots translate slowly, one dot traverses paths |
| Parallax cards | scroll | image panels translate at 0.6–0.8× scroll rate |
| Nav backdrop | scroll > 100 | nav gains blur + light fill |
| Announcement rotate | 4s timer | cross-fade between 2 messages |
| Dropdown | hover | panel fades/slides in, 200–300ms |

**Absent by design:** hover lift on cards, button scale, gradient shifts, cursor followers, marquees, particle fields, parallax on text, page-transition wipes.

---

## What to copy, what to adapt, what to skip

### Copy directly
- Type scale and tracking (26/32/42/48/64/72/200 at weight 300)
- 60px gutters, 1320px content, 80/100/120/180 padding scale
- Bottom-left hero composition
- 4px-gap logo slab on `#fafafa`
- 583px square case-study filmstrip with fractional peeking card
- Scroll word-reveal statement
- Giant cropped footer wordmark
- 50px pill buttons, 50px radius, 6px 18px padding

### Adapt for healthcare
- The AIOS dark lattice → a **clinical data lattice**: ward nodes, patient-flow edges, a pulse travelling the graph. Keep `#080808`, grain, and the single travelling light.
- The 200px industry word → **"Hospitals"**, **"Regions"**, **"Wards"** — or better, a rotating metric: **"97%"**, **"21 days"**, **"34 wards"**
- Case-study filmstrip → **ward stories**: "175,000 missing nurses", "Night shift at a 900-bed hospital", "The 21-day forecast that changed staffing"
- Blurred team photo closer → blurred **hospital corridor at shift change**, which is both on-brand and legally safer than identifiable staff

### Skip
- The rotating announcement bar. MindMedix has no press cadence to sustain it, and an empty announcement bar is worse than none.
- Multi-column mega-menus. MindMedix's IA is too small; a single dropdown per group is enough.
- The `Company` menu with Press/Safety/Bug Bounty — not applicable.

---

## Key measurements to carry into implementation

```
viewport            1440
gutter              60
content             1320
narrow content      1200  (cards, about/careers row at 80px gutter → 1280)
hero height         900   (100vh, min 720)
nav height          60
announcement        48
display-1           72 / 300 / 1.05 / -0.05em
display-2           64 / 300 / 1.05 / -0.06em
display-3           48 / 300 / 1.05 / -0.04em
display-4           42 / 300 / 1.15 / -0.05em
title               32 / 300 / 1.15 / -0.04em
label               26 / 300 / 1.25 / -0.05em
lead                20 / 400 / 1.25 / -0.02em
body                16 / 400 / 1.50
ui                  14 / 500 / 1.20 / -0.035em
micro               12 / 400 / 1.10 / -0.01em
button              16 / 400 / 1.625 / -0.03em   (hero, 50px)
button-sm           14 / 400 / 1.50  / -0.02em   (nav, 36px)
card radius         10.37 (carousel) / 12 (industry, about)
button radius       50
logo tile           216.6 × 80, gap 4
case card           583 × 583, gap 16
industry card       1200 × 600, radius 12
footer              505 = 332 top (pad 60) + 173 wordmark
```
