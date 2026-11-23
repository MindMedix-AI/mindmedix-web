# 03 — Design Tokens

This is the contract. Every value below is either measured from the reference or explicitly derived from it. Implementation should consume these as CSS custom properties and Tailwind theme extensions — not as ad-hoc utility strings.

---

## 1. Typography

### 1.1 Families

| Role | Reference | MindMedix recommendation | Why |
|------|-----------|--------------------------|-----|
| Display | **ABC Favorit Light 300** | **Instrument Sans 300** or **General Sans 300** (both free) | ABC Favorit is commercial (~€300/yr). Instrument Sans has the same low-contrast grotesque feel, a true 300 weight, and tight apertures that survive −0.05em tracking. |
| UI / body | **Inter 400 / 500** | **Inter 400 / 500** (already available) | No change needed. Inter is the correct pairing. |
| Micro / data | **IBM Plex Mono 400** | **IBM Plex Mono 400** (already in the project) | Keep. Use for labels, units, percentages, table headers. |

**Do not** use IBM Plex Sans for display. It is a UI face: its x-height and terminal shapes read as "dashboard", not "editorial". This single swap accounts for most of the perceived quality gap.

**Fallback stack:**
```css
--font-display: 'Instrument Sans', 'ABC Favorit Light', ui-sans-serif, system-ui, sans-serif;
--font-ui:      'Inter', ui-sans-serif, system-ui, sans-serif;
--font-mono:    'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;
```

### 1.2 Scale

Measured from the reference. `ls` is absolute px at the given size; the `em` column is what you should actually implement.

| Token | px | Weight | Line-height | LS (px) | LS (em) | Family | Reference use |
|-------|----|--------|-------------|---------|---------|--------|---------------|
| `display-mega` | 200 | 300 | 210 (1.05) | −12 | **−0.06em** | display | Industry giant word |
| `display-1` | 72 | 300 | 75.6 (1.05) | −3.6 | **−0.05em** | display | Homepage hero H1 |
| `display-2` | 64 | 300 | 67.2 (1.05) | −3.84 | **−0.06em** | display | Subpage hero H1 |
| `display-2-alt` | 62 | 300 | 71.3 (1.15) | −3.1 | **−0.05em** | display | About hero |
| `display-3` | 48 | 300 | 50.4 (1.05) | −1.92 | **−0.04em** | display | Section H2 |
| `display-3-alt` | 48 | 300 | 60 (1.25) | −1.92 | −0.04em | display | Long section H2 |
| `display-4` | 42 | 300 | 48.3 (1.15) | −2.1 | **−0.05em** | display | H3 large |
| `title-1` | 32 | 300 | 36.8 (1.15) | −1.28 | **−0.04em** | display | Card / block title |
| `title-2` | 26 | 300 | 32.5 (1.25) | −1.3 | **−0.05em** | display | Row title, label |
| `title-2-alt` | 26 | 300 | 29.9 (1.15) | −1.3 | −0.05em | display | Accordion title |
| `lead` | 20 | 400 | 25 (1.25) | −0.4 | **−0.02em** | UI | Hero lead, section intro |
| `body` | 16 | 400 | 26 (1.625) | 0 | 0 | UI | Paragraph |
| `body-tight` | 16 | 400 | 19.2 (1.2) | −0.5 | −0.031em | UI | Nav |
| `ui` | 14 | 500 | 16.8 (1.2) | −0.5 | **−0.035em** | UI | Footer links, table rows |
| `ui-regular` | 14 | 400 | 21 (1.5) | −0.28 | −0.02em | UI | Announcement, form labels |
| `caption` | 13 | 400 | 19.5 (1.5) | 0 | 0 | UI | Footnotes |
| `micro` | 12 | 400 | 13.2 (1.1) | −0.12 | **−0.01em** | UI | Footer label, legal |
| `mono-label` | 12 | 400 | 1.2 | +0.72 | **+0.06em** | mono | Eyebrow, units, table head |

### 1.3 Rules

1. **Never go above weight 500.** The reference uses 300 for everything display and 400/500 for UI. A 600 or 700 display heading instantly reads as "SaaS template".
2. **Tracking scales with size.** −0.06em at 200px, −0.05em at 72px, −0.04em at 48px, −0.02em at 20px, 0 at 16px. This is optical, not stylistic.
3. **Line-height 1.05 for display**, 1.15–1.25 for titles, 1.6 for body.
4. **Maximum 3 lines** for any display heading at 1440. If it needs 4, the copy is too long or the size is too large.
5. **Measure (line length):** display 20–32 characters, lead 45–60, body 60–75.
6. **Sentence case everywhere.** No Title Case, no ALL CAPS except mono labels and one or two words.

### 1.4 Fluid sizing

At 1440 the fixed scale is correct. Below 1024, scale down proportionally with a clamp:

```css
--fs-display-1: clamp(2.5rem, 5.2vw, 4.5rem);   /* 40 → 72 */
--fs-display-2: clamp(2.25rem, 4.4vw, 4rem);    /* 36 → 64 */
--fs-display-3: clamp(2rem, 3.4vw, 3rem);       /* 32 → 48 */
--fs-display-4: clamp(1.75rem, 2.9vw, 2.625rem);/* 28 → 42 */
--fs-title-1:   clamp(1.5rem, 2.2vw, 2rem);     /* 24 → 32 */
--fs-title-2:   clamp(1.25rem, 1.8vw, 1.625rem);/* 20 → 26 */
--fs-lead:      clamp(1.0625rem, 1.4vw, 1.25rem);/* 17 → 20 */
--fs-body:      clamp(0.9375rem, 1.1vw, 1rem);  /* 15 → 16 */
```

Mobile hero measured at **32px / lh 33.6 (1.05) / ls −2.24 (−0.07em)** — note the tracking tightens further at small sizes. That is counter-intuitive but correct for a light grotesque.

---

## 2. Colour

### 2.1 Reference palette (measured)

```
#ffffff   page / light surface
#fafafa   tile, card fill, light band
#f5f5f5   input fill, subtle band
#e6e6e6   hairline, inactive border
#e9edf5   cool light (product UI)
#ece8e1   warm light (editorial)
#080808   footer / dark band
#171719   primary text on light
#393939   secondary text
#6b6b6b   tertiary text
#777777   muted
#9ba1a5   placeholder
#ff3f3f   alert / negative
#ffecec   alert tint
#03a97e   positive
#f0fdf2   positive tint
#3286f5   product UI accent
#1d1d1f   product UI text
```

Only **three** of these carry a page: `#fff`, `#fafafa`, `#080808`. Everything else is text or hairline. That is the discipline.

### 2.2 MindMedix palette

Keep the reference's neutral spine and replace the product accent with a **clinical signal system**. This is the one place MindMedix should diverge, because the brand's subject *is* prediction, and prediction has states.

#### Neutral spine

| Token | Hex | Use |
|-------|-----|-----|
| `--paper` | `#ffffff` | Page background |
| `--paper-2` | `#fafafa` | Tiles, cards, light bands |
| `--paper-3` | `#f4f5f4` | Inputs, subtle bands |
| `--line` | `#e6e6e6` | Hairlines only |
| `--line-strong` | `#d4d6d4` | Dividers on tinted surfaces |
| `--ink` | `#141614` | Primary text (near-black, 1° green) |
| `--ink-2` | `#3d403d` | Secondary text |
| `--ink-3` | `#6d716d` | Tertiary text |
| `--ink-4` | `#9aa09a` | Placeholder, disabled |
| `--void` | `#0a0b0a` | Dark bands, footer |
| `--void-2` | `#131513` | Dark card fill |
| `--void-line` | `rgba(255,255,255,.10)` | Hairline on dark |

#### Clinical signal system

These are **semantic**, not decorative. They appear only where they encode a forecast state, a trend, or a validation result.

| Token | Hex | Meaning | Where it may appear |
|-------|-----|---------|---------------------|
| `--signal-critical` | `#e5484d` | Crisis predicted | Forecast bands, alert chips, the 97% recall figure |
| `--signal-warning` | `#e8a33d` | Watch / degrading | Forecast bands, amber states |
| `--signal-stable` | `#2f9e6e` | Stable / recovered | Forecast bands, validation checks |
| `--signal-info` | `#3b7ea1` | Informational | Links in prose, chart axes |
| `--signal-critical-tint` | `#fdf0f0` | — | Card backgrounds for crisis stories |
| `--signal-stable-tint` | `#eef7f2` | — | Validation / compliance blocks |

**Constraint:** at most **one** signal colour per viewport. A section showing a red forecast band must not also contain a green badge. The reference obeys this with its single `#ff3f3f`.

#### Contrast check

| Pair | Ratio | Pass |
|------|-------|------|
| `--ink` on `--paper` | 17.9:1 | AAA |
| `--ink-2` on `--paper` | 9.6:1 | AAA |
| `--ink-3` on `--paper` | 4.9:1 | AA |
| `--paper` on `--void` | 18.4:1 | AAA |
| `rgba(255,255,255,.7)` on `--void` | 11.3:1 | AAA |
| `--signal-critical` on `--paper` | 4.0:1 | AA large only — **use for ≥18px or non-text only** |
| `--signal-critical` on `--signal-critical-tint` | 3.7:1 | Non-text only |
| `--signal-stable` on `--paper` | 3.4:1 | Non-text only |

Do not use signal colours for body text. Use them for 2px rules, chips, chart fills, and 48px+ numerals.

### 2.3 Dark surfaces

`--void` `#0a0b0a` is not pure black. Pure black (`#000`) on an LCD looks like a hole; `#0a0b0a` reads as ink. Add a **grain overlay at 3–4%** on large dark areas:

```css
.grain::after {
  content: '';
  position: absolute; inset: 0;
  background-image: url('/textures/grain.png');
  opacity: .035;
  pointer-events: none;
  mix-blend-mode: overlay;
}
```

The reference does this on the AIOS section. It is the difference between "dark div" and "film".

---

## 3. Spacing

### 3.1 Base scale

4px base, but the reference only uses a subset:

```
2   4   8   12   16   20   24   32   40   48   60   80   100   120   180
```

Note **60** and **100/120/180** — these are the ones generic Tailwind projects never use, and they are the ones that create the reference's air.

### 3.2 Layout

| Token | 1440 | 1024 | 768 | 390 |
|-------|------|------|-----|-----|
| Page gutter | **60** | 40 | 24 | 20 |
| Max content | **1320** | 944 | 720 | 350 |
| Narrow content | **1200** | 900 | 700 | 350 |
| Prose max | 720 | 680 | 640 | 350 |
| Grid gap (cards) | 24 | 20 | 16 | 12 |
| Grid gap (tiles) | **4** | 4 | 4 | 4 |

At 1440: `1320 = 1440 − 2×60`. At 1024: `944 = 1024 − 2×40`. The gutter is 4.2% of viewport, consistently.

### 3.3 Section padding

| Section type | Padding (block) | Example |
|--------------|-----------------|---------|
| Logo slab | `80px 60px 0` | Clients |
| Standard | `100px 60px` | Statement, industries |
| Cinematic | `120px 60px` | Closer |
| Closing CTA | `120px 60px` | Built for The Enterprise |
| Dark band | `24px 60px 0` | AIOS (tight top, bleeds) |
| Bleed carousel | `0` | Cards |
| Footer | `60px` | L |
| Hero | `0` (full-bleed) | — |

**Do not use `py-24` on everything.** The variation is the design.

### 3.4 Internal rhythm

| Context | Value |
|---------|-------|
| Eyebrow → heading | 16px |
| Heading → lead | 24px |
| Lead → CTA | 40px |
| Heading → first row | 48px |
| Between accordion rows | 0 (hairline only), row padding 24px 0 |
| Between feature rows | 0 (hairline only), row padding 32px 0 |
| Card padding (large) | 44px |
| Card padding (small) | 24px |
| Form row gap | 24px |
| Footer link pitch | 26.5px |

---

## 4. Radii

| Token | Value | Use |
|-------|-------|-----|
| `--r-0` | 0 | Logo tiles, full-bleed media, dark bands |
| `--r-sm` | 4px | Inline code, tiny chips |
| `--r-md` | 8px | Inputs, blog card images, form button |
| `--r-lg` | 10px | Case-study carousel cards (10.37 measured) |
| `--r-xl` | 12px | Industry cards, about/careers cards, article banner |
| `--r-pill` | 50px | All marketing buttons, tabs, chips |

**Rule:** marketing CTAs are pills (50px). Form submits and inputs are 8px. Cards are 10–12px. Nothing is 16px or 24px. `rounded-2xl` and `rounded-3xl` do not exist in this system.

---

## 5. Buttons

### 5.1 Marketing buttons

| Variant | Height | Padding | Radius | BG | Text | Border | Type |
|---------|--------|---------|--------|----|------|--------|------|
| **Primary** | 50 | `6px 18px` | 50 | `#fff` (on dark) / `--ink` (on light) | inverse | none | 16/400, lh 26, ls −0.5 |
| **Secondary** | 50 | `6px 18px` | 50 | transparent | current | 1px currentColor @ 40% | 16/400 |
| **Nav CTA** | 36 | `6px 12px` | 50 | `#fff` | `#000` | none | 12/400, lh 1, ls −0.5 |
| **Footer CTA** | 37 | `8px 16px` | 50 | `#fff` | `#171719` | none | 14/400, lh 21, ls −0.28 |
| **Tab (inactive)** | 40 | `8px 16px` | 50 | transparent | `--ink-2` | 1px `--line` | 14/500 |
| **Tab (active)** | 40 | `8px 16px` | 50 | `--ink` | `#fff` | none | 14/500 |

**Minimum hit area:** 44×44. The nav CTA is 36px tall, so it needs a transparent `::before` extending to 44px.

### 5.2 Form button

| Variant | Height | Padding | Radius | BG | Text |
|---------|--------|---------|--------|----|------|
| Submit | 44 | `0 24px` | 8 | `--ink` | `#fff` |
| Submit hover | 44 | — | 8 | `#2a2c2a` | `#fff` |

### 5.3 States

```css
/* Primary on dark */
.btn-primary { transition: background-color .18s ease, color .18s ease; }
.btn-primary:hover { background: #f0f0f0; }
.btn-primary:active { background: #e2e2e2; }

/* Secondary */
.btn-secondary { transition: background-color .18s ease, border-color .18s ease; }
.btn-secondary:hover { background: rgba(255,255,255,.10); border-color: rgba(255,255,255,.7); }

/* Focus — visible, not a blue ring */
.btn:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
```

**No scale transforms on hover.** No shadow growth. No gradient shifts. The reference only changes background value and, occasionally, an arrow's x-translation by 4px.

### 5.4 Arrow links

Text links with a trailing arrow use a 4px translate on hover:

```css
.link-arrow svg { transition: transform .2s cubic-bezier(.2,0,0,1); }
.link-arrow:hover svg { transform: translateX(4px); }
```

---

## 6. Grid

### 6.1 Homepage / section grids

| Layout | Columns | Gap |
|--------|---------|-----|
| Logo slab | 6 | 4px |
| Case carousel | 2.35 visible | 16px |
| Industry tabs | auto | 8px |
| Feature 3-up | 3 | 24px |
| Feature 4-up | 4 | 24px |
| About/Careers | 2 | 24px |
| Blog index | 3 | 24px × 48px |
| Footer | 5 + brand | 60px |
| Contact | 2 (50/50) | 0 |

### 6.2 Breakpoint behaviour

| Breakpoint | Logo slab | Carousel | 3-up | Blog |
|------------|-----------|----------|------|------|
| ≥1280 | 6×2 | 583px cards | 3 | 3 |
| 1024–1279 | 6×2 | 480px cards | 3 | 3 |
| 768–1023 | 4×3 | 420px cards | 2 | 2 |
| <768 | 3×4 | 330px cards | 1 | 1 |

Mobile logo grid measured at **342px wide, 3 columns** → each tile ~111px, still 4px gap.

---

## 7. Elevation & borders

The reference has **almost no shadows**. Measured `box-shadow` values:

| Element | Shadow |
|---------|--------|
| Dropdown panel | `0 12px 32px rgba(0,0,0,.10)` |
| Sticky nav (scrolled) | `0 1px 0 rgba(0,0,0,.06)` + `backdrop-filter: blur(12px)` |
| Cards | **none** |
| Buttons | **none** |
| Images | **none** |

Borders:

| Use | Value |
|-----|-------|
| Hairline on light | `1px solid #e6e6e6` |
| Hairline on dark | `1px solid rgba(255,255,255,.10)` |
| Tab inactive | `1px solid #e6e6e6` |
| Card | **none** |
| Input | **none** (fill only) |

**Do not add `border border-slate-700/50` to cards.** If a card needs separation, change its background or give it an image. That single rule will remove most of the current site's generic feel.

---

## 8. Z-index

```
--z-base:        0
--z-media:       1
--z-scrim:       2
--z-content:     3
--z-sticky:      40
--z-nav:         50
--z-dropdown:    60
--z-modal:       70
--z-toast:       80
```

Nav sits at 50 because the announcement bar is fixed at 10 in the reference and the nav scrolls under it. If MindMedix drops the announcement bar, the nav can be 50 alone.

---

## 9. Media treatment

| Property | Value |
|----------|-------|
| Hero image/video | `object-fit: cover`, full-bleed, `background: #000` |
| Hero scrim | `linear-gradient(180deg, rgba(0,0,0,.30) 0%, rgba(0,0,0,.10) 40%, rgba(0,0,0,.55) 100%)` |
| Case card scrim | `linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.65) 100%)` |
| Industry card overlay | `rgba(0,0,0,.35)` flat + bottom gradient |
| Closer blur | `filter: blur(14px)` on a pre-blurred asset, `scale(1.06)` to hide edges |
| Logo images | `filter: grayscale(1)`, `opacity: .47` |
| Article banner | radius 12, no shadow |
| Blog card image | radius 8, 16:9, no shadow |

---

## 10. Tailwind mapping

Replace `tailwind.config.ts` theme with:

```ts
theme: {
  extend: {
    colors: {
      paper:        '#ffffff',
      'paper-2':    '#fafafa',
      'paper-3':    '#f4f5f4',
      line:         '#e6e6e6',
      'line-strong':'#d4d6d4',
      ink:          '#141614',
      'ink-2':      '#3d403d',
      'ink-3':      '#6d716d',
      'ink-4':      '#9aa09a',
      void:         '#0a0b0a',
      'void-2':     '#131513',
      critical:     '#e5484d',
      warning:      '#e8a33d',
      stable:       '#2f9e6e',
      info:         '#3b7ea1',
    },
    fontFamily: {
      display: ['var(--font-display)', 'sans-serif'],
      sans:    ['var(--font-ui)', 'sans-serif'],
      mono:    ['var(--font-mono)', 'monospace'],
    },
    fontSize: {
      'mega':    ['12.5rem', { lineHeight: '1.05', letterSpacing: '-0.06em', fontWeight: '300' }],
      'display-1':['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.05em', fontWeight: '300' }],
      'display-2':['4rem',   { lineHeight: '1.05', letterSpacing: '-0.06em', fontWeight: '300' }],
      'display-3':['3rem',   { lineHeight: '1.05', letterSpacing: '-0.04em', fontWeight: '300' }],
      'display-4':['2.625rem',{ lineHeight: '1.15', letterSpacing: '-0.05em', fontWeight: '300' }],
      'title-1':  ['2rem',   { lineHeight: '1.15', letterSpacing: '-0.04em', fontWeight: '300' }],
      'title-2':  ['1.625rem',{ lineHeight: '1.25', letterSpacing: '-0.05em', fontWeight: '300' }],
      lead:       ['1.25rem',{ lineHeight: '1.25', letterSpacing: '-0.02em' }],
      body:       ['1rem',   { lineHeight: '1.625' }],
      ui:         ['0.875rem',{ lineHeight: '1.2', letterSpacing: '-0.035em', fontWeight: '500' }],
      micro:      ['0.75rem',{ lineHeight: '1.1', letterSpacing: '-0.01em' }],
    },
    spacing: {
      gutter: '60px',
      'gutter-md': '40px',
      'gutter-sm': '24px',
      'gutter-xs': '20px',
      section: '100px',
      'section-lg': '120px',
      'section-xl': '180px',
    },
    maxWidth: {
      content: '1320px',
      narrow: '1200px',
      prose: '720px',
    },
    borderRadius: {
      card: '12px',
      carousel: '10px',
      input: '8px',
      pill: '50px',
    },
  },
}
```

---

## 11. The ten rules

If the implementation follows only these, it will already be 80% of the way there.

1. Display type is **300 weight**, tracking **−0.04 to −0.06em**, line-height **1.05**.
2. Section padding is **80 / 100 / 120 / 180**, never 24.
3. Page gutter is **60px** at 1440; content is **1320px**.
4. Backgrounds are **`#fff` / `#fafafa` / `#080808`** — three values, no gradients as decoration.
5. **No card borders.** Separate with background value or media.
6. **No shadows** except dropdowns and the scrolled nav.
7. Buttons are **50px pills**; form controls are **8px**.
8. Signal colours are **semantic only** — one per viewport.
9. Every page has **exactly one** giant object (a 200px word, a dashboard, a globe, a number).
10. **Motion is entrance-only and scroll-linked.** Nothing loops except the hero video and the lattice pulse.
