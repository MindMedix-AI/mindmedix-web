# Content architecture — current state and consolidation path

This pass documents the three parallel content systems. It does not move or rewrite user-modified files.

## 1. Current responsibilities

| System | Files | Live consumers | Responsibility |
|---|---|---|---|
| Active homepage dictionary | `src/content/homepage/en.ts`, `it.ts` | `src/components/home/*`, `src/components/hero/HeroCinematic.tsx` | Canonical copy for the current homepage sections, hero, canonical six-stage workflow and maturity labels. This is the source of truth for the homepage. |
| Active platform dictionary | `src/content/platform/en.ts`, `it.ts`, `demo-data.ts` | `src/components/pages/PlatformPage.tsx`, `src/components/platform/*` | Product capability labels, maturity states, canonical workflow, FAQ and all illustrative workspace data. Source of truth for the platform experience. |
| Legacy page dictionary | `src/content/en/home.ts`, `it/home.ts` | Only the removed legacy section components | Old homepage/section copy, including a non-canonical six-step workflow. Retained because the files are modified user work. |
| Shared translation dictionary | `src/lib/translations.ts` | `LanguageContext`, careers/legal pages, legacy components | Locale strings for legal, careers and shared UI. Still live; cannot be removed. Contains a few legacy claims that were corrected in this pass. |
| File-based content | `content/blog/`, `content/careers/`, `content/authors/` | Blog and careers routes via `src/lib/posts.ts`, `src/lib/careers.ts` | MDX articles, job postings and author metadata. `content/blog/` currently has no published posts. |
| Site constants | `src/content/site.ts`, `src/lib/seo.ts` | Layout, JSON-LD, metadata, sitemap | Brand name, canonical host, contact addresses, metadata builders. |

## 2. Conflicts and duplication

- The same homepage sections (`hero`, `problem`, `product`, `evidence`, `faq`, `finalCta`) are defined in both `src/content/homepage/*` and `src/content/en|it/home.ts`. Only the `homepage/*` pair drives the live homepage.
- `src/content/en|it/home.ts` contains a second workflow (`Forecast / Explain / Simulate / Decide / Coordinate / Learn`) that conflicts with the canonical `Connect → Understand → Predict → Simulate → Decide → Learn` used by `homepage/*`, `platform/*` and JSON-LD.
- `src/lib/translations.ts` still holds legacy product copy for sections that are no longer mounted. It is also used for live legal/careers strings, so it cannot be deleted wholesale.
- `src/components/layout/Footer.tsx` (shared) and `src/components/home/HomeFooter.tsx` (homepage only) overlap in purpose and links.
- Page composition uses three patterns: server route → `pages/*Page` client component; server route → `home/*` client sections; route itself renders Nav/Footer. This is a structural, not a content, inconsistency.

## 3. Safest future consolidation approach

1. **Freeze first:** commit the current working tree so every file has a recoverable baseline.
2. **Update consumers before deleting sources:** change any remaining importer of `src/content/en|it/home.ts` to `src/content/homepage/*`, then verify with a build and only then retire the legacy dictionary.
3. **Split `translations.ts` along usage lines:** extract legal and careers keys into dedicated locale dictionaries, leaving shared UI strings. Move consumers one at a time and validate each locale route.
4. **Type-check parity:** annotate the Italian objects with their English counterparts (`export const homepageIt: HomepageEn = { … }`, and the same for platform) so missing keys fail the build.
5. **Unify footers last:** compare link sets, choose one component, switch all routes, then remove the other. This is a visual change and should be reviewed as such.
6. **No moves in this pass:** all of these files are modified or untracked user work. Moving them now would risk imports and would obscure the release diff.
