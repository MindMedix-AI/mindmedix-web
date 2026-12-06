# 04 — Motion & Media

Motion in the reference is **entrance-only, scroll-linked, and slow**. There are no looping decorations, no hover gymnastics, no cursor effects. The site moves the way a camera moves, not the way a toy moves.

This document specifies the five patterns worth porting, the media production requirements, and the performance budget.

---

## 1. Motion principles

1. **Nothing moves without a reason.** Every animation either reveals content (entrance), encodes progress (scroll), or communicates state (hover/active). If it does none of those, remove it.
2. **Reveal once.** Entrance animations do not replay on scroll-back. Use `once: true`.
3. **Scroll is the clock.** Scroll-linked animation is bound to document position, not to a timer. This makes it feel physical.
4. **Duration scales with distance.** A 24px slide is 300ms; a full-viewport reveal is 700ms. A fixed 200ms everywhere reads mechanical.
5. **Ease out, never bounce.** The reference uses a decelerating curve throughout. No spring, no overshoot, no `cubic-bezier(.68,-.55,.27,1.55)`.

### Easing tokens

```css
--ease-out:    cubic-bezier(.16, 1, .3, 1);      /* primary — reveals, panels */
--ease-in-out: cubic-bezier(.65, 0, .35, 1);     /* cross-fades, tab swaps */
--ease-linear: linear;                            /* scroll-linked only */
```

`--ease-out` (`easeOutExpo`-ish) is the workhorse. It starts fast and settles slowly, which reads as "expensive".

### Duration tokens

```css
--d-fast:   180ms;   /* hover colour, link arrow */
--d-base:   300ms;   /* small reveals, dropdown */
--d-slow:   600ms;   /* section reveals */
--d-cinema: 900ms;   /* full-bleed media, hero elements */
```

---

## 2. The five patterns

### Pattern A — Word-by-word reveal (headline entrance)

**Where:** the Clients label, the About/Careers headline, any 26–48px heading.
**Reference behaviour:** each word is a `<span>` at `opacity: 0.001`; on intersection they stagger to `1`.

```css
.word { display: inline-block; opacity: 0; transform: translateY(.35em); }
.word.in { opacity: 1; transform: none;
  transition: opacity .6s var(--ease-out), transform .6s var(--ease-out); }
```

```js
// stagger 28ms per word, group by line if possible
words.forEach((w, i) => {
  w.style.transitionDelay = `${i * 28}ms`;
  observer.observe(w);
});
```

**Do not** use this on every heading. It is for **one** statement per page. Overuse turns it into a gimmick.

---

### Pattern B — Scroll-progress colour reveal (the statement block)

**Where:** the 800px-tall `Main` section on the homepage, and the careers statement.
**Reference behaviour:** words sit at `rgba(144,144,144,.26)`; as the block crosses the viewport they pass through `#4a4a4a` to `#000`.

This is the single most valuable pattern to port. It costs ~40 lines and delivers the "editorial confidence" that the current site entirely lacks.

```js
const block = document.querySelector('[data-reveal-text]');
const words = [...block.querySelectorAll('.word')];

function update() {
  const r = block.getBoundingClientRect();
  const vh = innerHeight;
  // 0 when block top hits 80% vh, 1 when block bottom hits 30% vh
  const start = vh * 0.85;
  const end   = vh * 0.25;
  const raw = (start - r.top) / (start - end + r.height * 0.6);
  const p = Math.min(1, Math.max(0, raw));
  const lit = Math.floor(p * words.length);
  words.forEach((w, i) => {
    w.dataset.state = i < lit ? 'on' : (i < lit + 2 ? 'mid' : 'off');
  });
}
addEventListener('scroll', update, { passive: true });
```

```css
.word[data-state="off"] { color: rgba(144,144,144,.26); }
.word[data-state="mid"] { color: #4a4a4a; }
.word[data-state="on"]  { color: var(--ink); }
.word { transition: color .25s linear; }
```

**Spec:**
- Section height ~800px at 1440 (roughly 90vh)
- One sentence, 18–24 words
- Display size 56–64px, weight 300, tracking −0.05em
- Max width 1100px, centred or left-aligned at the 60px gutter
- No CTA, no image, no eyebrow

For MindMedix the sentence should be the thesis, not a platitude. Candidates:
- "A hospital does not run out of beds. It runs out of warning."
- "We do not predict the future. We give you three weeks of it."
- "The shortage is structural. The response does not have to be."

---

### Pattern C — Section entrance

**Where:** every section below the hero.
**Behaviour:** the section's inner container rises 24px and fades from 0 to 1 over 600ms when 15% visible.

```css
[data-enter] { opacity: 0; transform: translateY(24px); }
[data-enter].in {
  opacity: 1; transform: none;
  transition: opacity .6s var(--ease-out), transform .6s var(--ease-out);
}
```

```js
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) {
    e.target.classList.add('in');
    io.unobserve(e.target);
  }
}, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('[data-enter]').forEach(el => io.observe(el));
```

**Stagger children** by 60ms when the section is a grid:

```js
[...el.children].forEach((c, i) => c.style.transitionDelay = `${i * 60}ms`);
```

**Respect reduced motion** — see §5.

---

### Pattern D — Nav state change

**Where:** the fixed nav.
**Reference behaviour:** at rest the nav is transparent with white text over the hero. After ~100px of scroll it gains `backdrop-filter: blur(12px)`, a translucent light fill, and dark text.

```css
.nav { transition: background-color .3s ease, color .3s ease, backdrop-filter .3s ease; }
.nav[data-scrolled="true"] {
  background: rgba(255,255,255,.72);
  backdrop-filter: blur(12px) saturate(1.2);
  color: var(--ink);
  box-shadow: 0 1px 0 rgba(0,0,0,.06);
}
```

**Gotcha:** if the nav is transparent over a dark hero and the next section is white, the text must flip *before* the hero ends. Trigger on `scrollY > heroHeight - navHeight`, not on a fixed 100px.

For MindMedix the simplest robust solution is: **nav is always light** (`rgba(255,255,255,.72)` + blur) once scrolled past the hero, and transparent-white over the hero. Two states, no third.

---

### Pattern E — Horizontal filmstrip

**Where:** case studies, ward stories.
**Reference behaviour:** native horizontal scroll with drag, 583px cards, 16px gaps, no snap, no arrows, no dots. The peeking card is the affordance.

```css
.strip {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  padding-inline: 60px;
  scroll-padding-inline: 60px;
}
.strip::-webkit-scrollbar { display: none; }
.strip > * { flex: 0 0 583px; scroll-snap-align: start; }
```

**Enhancement over the reference:** add a subtle drag cursor and keyboard support (`ArrowLeft`/`ArrowRight` on a focusable track). The reference is drag-only, which is an accessibility gap we should not copy.

**Do not** auto-scroll the strip. It is not a carousel; it is a shelf.

---

## 3. The signature object: clinical lattice

The reference's AIOS section is a dot lattice with one travelling light. MindMedix's equivalent should be a **ward network** — the product's actual mental model.

### Spec

- Container: full-bleed, `#0a0b0a`, height 855px at 1440
- Nodes: ~40 ward nodes arranged on a loose grid (not perfect lattice — hospitals are irregular)
- Edges: 1px `rgba(255,255,255,.08)` connecting adjacent wards + a few longer "transfer" edges
- Each node: 3px dot, `rgba(255,255,255,.25)`
- One **pulse**: a 6px dot with a 24px glow that traverses an edge path every ~6s, leaving a 400ms trail
- Three nodes are **stateful**: one `--signal-critical`, one `--signal-warning`, one `--signal-stable`, each with a slow 3s breathing opacity (0.5 → 1 → 0.5)
- Grain overlay at 3.5%
- Parallax: the node field translates at 0.85× scroll; the labels at 1.0×

### Implementation

SVG for edges and nodes (crisp at any DPR), CSS for the pulse and breathing. Total DOM: ~80 elements. No canvas, no WebGL, no library.

```html
<svg viewBox="0 0 1440 855" aria-hidden="true">
  <g class="edges">…</g>
  <g class="nodes">…</g>
  <circle class="pulse" r="3" />
</svg>
```

Animate the pulse along a `<path>` with `offset-path`:

```css
.pulse {
  offset-path: path('M120,300 L360,300 L360,520 L620,520');
  animation: travel 6s linear infinite;
  filter: drop-shadow(0 0 8px rgba(229,72,77,.8));
}
@keyframes travel { to { offset-distance: 100%; } }
```

`offset-path` is supported in all current browsers. Fallback: hide the pulse, keep the static nodes.

### Why not video
A video lattice cannot recolour to the signal palette, cannot be read by a screen reader as a labelled diagram, and costs 2–4 MB. SVG costs ~6 KB and is themeable. Use SVG.

---

## 4. Media

### 4.1 Hero video

**Reference spec (measured):**

| Property | Value |
|----------|-------|
| Resolution | 1920×1080 |
| Duration | 47.4s |
| File size | 18.48 MB |
| Bitrate | ~3.12 Mbps |
| Codec | H.264 MP4 |
| Audio | none |
| Loop | yes |
| Attributes | `muted playsinline preload="auto"` |
| Poster | separate JPG from CDN |

18.5 MB is too heavy for a healthcare site whose users are often on hospital networks. MindMedix should target **≤6 MB**.

**Recommended encode ladder:**

| Variant | Resolution | Bitrate | Target size |
|---------|-----------|---------|-------------|
| Desktop | 1920×1080 | 1.6 Mbps | 5.5 MB / 28s |
| Desktop (AV1) | 1920×1080 | 0.9 Mbps | 3.2 MB |
| Tablet | 1280×720 | 1.0 Mbps | 3.4 MB |
| Mobile | 854×480 | 0.6 Mbps | 2.1 MB |

```html
<video autoplay muted loop playsinline preload="metadata"
       poster="/media/hero-poster.jpg" aria-hidden="true">
  <source src="/media/hero-1080.av1.mp4" type="video/mp4; codecs=av01.0.05M.08">
  <source src="/media/hero-1080.mp4" type="video/mp4">
</video>
```

**Rules:**
- No audio track at all (not even silent) — it halves nothing but avoids autoplay edge cases
- `preload="metadata"` not `auto` — the poster is what paints first
- Poster must be the **first frame**, colour-graded identically, ≤120 KB
- Never autoplay on `prefers-reduced-motion: reduce` — show the poster instead
- Never autoplay on metered connections (`navigator.connection.saveData`)

### 4.2 Hero video content brief (MindMedix)

The reference video is abstract texture. MindMedix should be **concrete but anonymous**. A 28-second loop in four 7-second movements:

1. **Shift change, 06:40** — a corridor, nurses walking toward camera, shallow depth of field, faces out of frame or blurred. Cool light.
2. **The board** — over-the-shoulder of a bed-management screen, hands moving, screen glow on a face (not identifiable).
3. **Night ward** — a long corridor at 02:00, one light on, a figure at the far end.
4. **The handover** — a table, paper, two pairs of hands, a clock.

**Grade:** desaturated, cool shadows, warm practicals. No teal-orange. No lens flares. No drone shots.

**Critical constraint:** the bottom 30% of every frame must be dark enough for 72px white type. If it isn't, grade it down — do not add a scrim over the whole frame, which flattens the image.

**Legal:** no identifiable patients, no legible patient data on screens, no hospital logos. Use a partner hospital with a release, or shoot in a training facility.

### 4.3 Product stills

Six images, all rendered from the actual product at 2× DPR:

| # | Image | Use |
|---|-------|-----|
| 1 | 21-day forecast horizon (line + band) | Hero secondary, platform page |
| 2 | Ward heatmap (7×14 grid, red/amber/green) | How it works |
| 3 | Staffing gap waterfall | Evidence page |
| 4 | Model facts panel (recall, precision, AUC) | Trust section |
| 5 | CSV upload → forecast flow (3 frames) | How it works |
| 6 | Alert detail (a single predicted crisis) | Case study card |

**Treatment:** dark UI (`#131513`) on a `#0a0b0a` field, radius 12, no browser chrome, no drop shadow, 1px `rgba(255,255,255,.08)` border. Export as WebP at 2×, ≤180 KB each.

### 4.4 Case-study imagery

The reference uses **full-bleed photography with a gradient scrim** for case cards. MindMedix has no hospital photography yet. Three options, in order of preference:

1. **Commission 4–6 images** from a partner hospital: corridor, ward desk, handover, night exterior. Budget €1,500–3,000.
2. **Use the video frames** as stills — free, consistent grade, already licensed.
3. **Use abstract data imagery** (the heatmap, the lattice) instead of photography. Weakest option; a healthcare site without a single human image loses trust.

**Do not** use generic stock "doctor with tablet". It is the single fastest way to look fake, and hospital buyers recognise it instantly.

### 4.5 Icons

The reference uses almost none. Where it does (deployment models, footer social), they are 1.5px stroke, 24px, monochrome, `currentColor`.

MindMedix should adopt **Lucide** at 1.5px stroke, 20 or 24px, `currentColor`, no fills. Maximum one icon per row. No icon in a coloured rounded square — that is the generic-AI tell.

---

## 5. Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
  [data-enter] { opacity: 1; transform: none; }
  .word { opacity: 1; transform: none; color: var(--ink); }
  video { display: none; }
  .hero-poster { display: block; }
}
```

**Also** gate the word-reveal and scroll-progress scripts:

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) { initWordReveal(); initScrollProgress(); }
```

The reference does not do this well. We should.

---

## 6. Performance budget

| Metric | Target | Reference |
|--------|--------|-----------|
| LCP (mobile, 4G) | < 2.5s | ~3.8s (video hero) |
| CLS | < 0.05 | ~0.02 |
| INP | < 200ms | — |
| Total JS (route) | < 180 KB gz | ~340 KB (Framer runtime) |
| Hero video | ≤ 6 MB | 18.5 MB |
| Fonts | ≤ 4 files, ≤ 120 KB | 3 families |
| Images above fold | 1 (poster) | 1 |

**Rules:**
- Self-host fonts, `font-display: swap`, subset to Latin + Latin-Ext
- Poster image is `priority`; everything below the fold is `loading="lazy"`
- The lattice SVG is inline, not a request
- No animation library. The five patterns are ~120 lines of vanilla JS total.
- No Framer Motion, no GSAP, no Lottie for these patterns

The reference pays a heavy runtime cost for Framer. MindMedix should get the same look for a fraction of the JS by implementing the five patterns directly.

---

## 7. Motion inventory for the new site

| Section | Pattern | Duration | Trigger |
|---------|---------|----------|---------|
| Hero | video autoplay + text fade-up | 900ms | on load, 200ms delay |
| Logo slab | word fade + tiles fade | 600ms, 40ms stagger | intersection |
| Statement | scroll colour reveal | scroll-linked | scroll |
| Lattice | pulse + breathing nodes + parallax | 6s loop / scroll | continuous |
| Ward stories | filmstrip drag | native | user |
| How it works | step entrance | 600ms, 80ms stagger | intersection |
| Evidence | number count-up (once) | 1,200ms | intersection |
| Industries | tab cross-fade | 300ms | click |
| Closer | parallax image | scroll-linked | scroll |
| Footer | wordmark rise 12px | 700ms | intersection |
| Nav | backdrop + colour flip | 300ms | scroll threshold |
| Dropdown | fade + 8px rise | 250ms | hover |

Twelve motions, five patterns. That is the whole system.
