# Bloom Cafe Brand — Plan

**Recovery point (Step 0):** /root/workspace/bloom-cafe-brand-backup-20261213-013552

> State at backup time: the project directory contained **0 files** (empty). No website files were changed. The backup is a byte-for-byte copy of that empty state and was verified with `diff -r` (no differences).

## Checklist

- [x] **Step 0 — Recovery point.** Non-destructive sibling backup created at /root/workspace/bloom-cafe-brand-backup-20261213-013552; backup existence and contents verified.
- [x] **Step 1 — Backup and safety.** Confirm a current backup, recommend a Git snapshot, and keep changes incremental.
- [x] **Step 2 — Design brief and design tokens.** Create DESIGN.md and css/tokens.css with colour, type, spacing, radius, layout, focus, and motion values; record contrast ratios.
- [x] **Step 3 — Header, navigation, hero, and typography.** Build semantic header, primary navigation, single-H1 hero, typography rules, and keyboard/touch focus states.
- [x] **Step 4 — Menu section with a bento grid.** Build a semantic menu grid with a wide featured card, verified-data placeholders, and one-column mobile collapse.
- [x] **Step 5 — About, opening hours, and location.** Build three uniquely labelled sections with placeholder-only facts and an asymmetric desktop / single-column mobile layout.
- [x] **Step 2–5 retrofit — Modern baseline.** DONE. Bounded additive retrofit of the completed Steps 2–5: layered tokens, automatic light/dark mode, semantic aliases, modern head metadata, global focus ring, container-query menu enhancement, and crawl files. Not Step 6; no form work.
- [ ] **Step 6 — Responsive behavior.** Verify layout at mobile, tablet, and desktop widths; fix overflow and readability issues.
- [ ] **Step 7 — Accessibility.** Check headings, contrast, focus states, alt text, and keyboard navigation.
- [ ] **Step 8 — Assets and performance.** Optimize images/SVGs/fonts that already exist; avoid adding unverified assets.
- [ ] **Step 9 — Testing.** Run the project's documented test/build commands and record only verified results.
- [ ] **Step 10 — Final review.** Re-check all pages, confirm no user content was overwritten, and summarize verified outcomes.

## Step 2–5 retrofit record

**Status:** DONE (Step 5R). Step 6 has not been started.

**Scope guard:** This retrofit is additive. No approved copy, business fact, menu item, price, heading, landmark, or content order was changed. No framework, package, build tool, JavaScript, image, font, or SVG was added.

### Git and recovery

- The target directory was **not** a Git repository at the start of Step 5R (verified with `git -C . rev-parse --show-toplevel`). A local repository was initialized on branch `main` and the pre-retrofit state was committed as `ba602f3` (message: `chore: import steps 0-5 baseline`). This creates metadata only and does not delete or rewrite project files.
- The required retrofit commit follows that baseline.

### Files changed or created

| File | Change |
|---|---|
| `index.html` | Added light and dark `theme-color` metas. Verified `lang="en"`. Kept the existing skip link as the first focusable element in `body` and kept `<main id="main">`. No hero preload added (no hero image exists). |
| `css/tokens.css` | Rewritten with `@layer` order, `color-scheme: light dark`, canonical semantic colours, legacy aliases, `light-dark()`, fallback dark media query, `oklch()` upgrades, `@property` registrations, global focus ring, and `scroll-padding-top`. |
| `css/typography.css` | Removed the duplicate focus-ring rule so the single global ring in `tokens.css` is authoritative. No copy or type value changed. |
| `css/site.css` | Added skip-link `:focus` fallback and focus radius; preserved nav focus radius; added `container-type: inline-size` to the menu grid; converted the featured-card span to `@container (min-width: 56rem)`; retained the original `@media (min-width: 64rem)` rule inside `@supports not (container-type: inline-size)`. |
| `DESIGN.md` | Added the Modern baseline target, dark-mode strategy, motion and preference policy, container-query policy, WCAG 2.2 AA target criteria, canonical/legacy token map, dark palette, and dark contrast record. |
| `PLAN.md` | This record. |
| `robots.txt` | **New.** `Allow: /` with a `Sitemap: [to confirm]` placeholder. |
| `sitemap.xml` | **New.** One `<url>` entry with `<loc>[to confirm]</loc>`. |

**Skip-link CSS:** No new CSS file was needed. The existing `.skip-link` rules remain in `css/site.css`; Step 5R added a `:focus` fallback alongside `:focus-visible` and preserved the 8px focus radius. The link is still the first focusable item in `body` and targets `#main`.

**Head/meta:** Added exactly two `meta name="theme-color"` tags: light `#faf6f0` and dark `#15110e`. `<html lang="en">` matches the English page copy. Hero image preload was skipped because Step 3 contains no hero image URL or asset; deferred to Step 7.

### Tokens added, retained, renamed, and aliased

**Added canonical tokens**

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--color-background` | #faf6f0 | #15110e | Page canvas |
| `--color-surface-raised` | #fffdfa | #261f1a | Raised cards/overlays; light value intentionally equals `--color-surface` |
| `--color-surface-subtle` | #f3ebe2 | #2a211c | Quiet bands and placeholders |
| `--color-on-surface` | #241c17 | #f4ece3 | Primary text |
| `--color-on-surface-muted` | #6a5b50 | #c9b8a8 | Secondary text/metadata |
| `--color-border` | #e6dacd | #4a3c32 | Hairlines and dividers |
| `--color-accent-hover` | #7a2e14 | #f0a886 | Hover/pressed accent |
| `--color-secondary` | #566345 | #a8b58e | Olive secondary accent |
| `--color-focus-ring` | #7a2e14 | #f3b18d | Keyboard focus ring |

**Retained as canonical names (not renamed, not self-aliased):** `--color-surface`, `--color-accent`, `--color-on-accent`. Their existing names and light values are unchanged.

**Renamed:** None. No token was removed.

**Existing tokens now aliased to new names**

| Existing token | Alias target |
|---|---|
| `--color-bg` | `--color-background` |
| `--color-surface-muted` | `--color-surface-subtle` |
| `--color-ink` | `--color-on-surface` |
| `--color-muted` | `--color-on-surface-muted` |
| `--color-line` | `--color-border` |
| `--color-accent-strong` | `--color-accent-hover` |
| `--color-olive` | `--color-secondary` |
| `--color-focus` | `--color-focus-ring` |
| `--focus-ring-color` | `--color-focus-ring` |

**Dark values added for all 12 canonical colour tokens:** background, surface, surface-raised, surface-subtle, on-surface, on-surface-muted, border, accent, accent-hover, secondary, on-accent, focus-ring. Each has an sRGB hex fallback and an `oklch()` upgrade inside `light-dark()`. The fallback for browsers without `light-dark()` is `@supports not (color: light-dark(white, black))` plus `@media (prefers-color-scheme: dark)`.

**Registered with `@property` (only durations and radii):** `--duration-fast`, `--duration-base`, `--duration-slow`, `--duration-reveal`, `--radius-xs`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`. All other tokens are unregistered.

**Unchanged token families:** typography, spacing, layout, focus-ring width/offset, and easing values. `--focus-ring-width` and `--focus-ring-offset` remain 3px for compatibility, but the global focus rule uses the Step 5R 2px width and 2px offset.

**New global rules:** `html { scroll-padding-top: var(--header-height, 5rem); }` (no `--header-height` token is declared; the 5rem fallback is used) and `:where(*):focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 2px; border-radius: inherit; }`.

### Container query and mobile navigation

- `.menu-grid` is now `container-type: inline-size`.
- The only media-based card rule, `.menu-card--featured { grid-column: span 2; }`, now runs in `@container (min-width: 56rem)` when container queries are supported. The original `@media (min-width: 64rem)` rule remains inside `@supports not (container-type: inline-size)`.
- The one-column menu at `@media (max-width: 40rem)` remains a grid-level viewport rule. A container cannot query its own inline size, so converting that rule would require moving containment to a wrapper and was judged a regression risk; it is a deliberate design decision, not hidden content.
- Mobile navigation was already native, non-JS, and wrapping (no checkbox, `<dialog>`, popover, or inline-style toggle). It was left unchanged. No menu-button refactor was needed.

### Deferrals and not-applicable work

| Item | Outcome / reason |
|---|---|
| Hero image preload | Deferred to Step 7. No hero image element, URL, or asset exists in Step 3. |
| `vh` to `dvh` replacement in hero/header sizing | Not applicable. Static scan found zero `vh` declarations in the project. |
| Mobile nav refactor to `<dialog>`/popover | Not applicable. Navigation is native non-JS HTML and CSS already. |
| Form-specific WCAG criteria (3.3.1, 3.3.3, 3.3.4) | Deferred to Step 6. No form exists and Step 5R must not start Step 6. |
| Rendered browser checks (light/dark, tab, focus, console, 320/1440 reflow, container reflow) | Deferred to Step 7/9. No browser or layout engine is available in this environment; only static audits and an HTTP smoke test were run. |
| Production sitemap URL | Deferred until a real origin is supplied. Both crawl files use the required `[to confirm]` placeholder. |
| Manual theme toggle / stored preference | Not implemented. The approved strategy is automatic system preference only; no JavaScript was added. |
| `prefers-reduced-transparency` / `prefers-reduced-data` runtime branches | No code branch needed yet: all surfaces are opaque, and no images, video, web fonts, or autoplay media exist. The policy is documented for future assets. |

### Placeholders added in Step 5R

- `[to confirm]` — `robots.txt` `Sitemap:` line (production sitemap URL unknown).
- `[to confirm]` — `sitemap.xml` `<loc>` value (production URL unknown).

No new business-fact placeholders were added. All Step 2–5 placeholders remain in place and unchanged.

### Tests actually run and observed results

| Check | Result |
|---|---|
| File inventory | 9 project files: `AGENTS.md`, `PLAN.md`, `DESIGN.md`, `index.html`, three CSS files, `robots.txt`, `sitemap.xml`. No JS or SVG files. |
| CSS brace/paren balance (static) | tokens.css 21/21 braces and 76/76 parens; typography.css 18/18 and 41/41; site.css 58/58 and 148/148. |
| Token definitions vs `var()` uses | 75 definitions, 58 distinct uses, **0 missing** (excluding the intentional `--header-height` fallback). All 66 pre-existing token names present. All 9 required semantic tokens present. |
| Required feature checks | PASS: `@layer` at top; `color-scheme: light dark`; `light-dark()` support block; `@supports not` fallback; dark media query; `oklch()` upgrade; `@property` duration/radius; global focus ring; `scroll-padding-top`; menu `container-type`; `@container`; container fallback. |
| HTML structure | PASS: `lang="en"`; two theme-color metas; skip link is the first focusable element; `<main id="main">` exists; no unclosed tags detected; all in-page anchors resolve; no form or script. |
| Crawl files | PASS: `robots.txt` has `User-agent: *`, `Allow: /`, and the placeholder sitemap line; `sitemap.xml` parses as XML and contains one `<loc>` entry. |
| `vh` / JS / SVG scan | `vh` occurrences: none. JS files: none. SVG files: none. |
| Light/dark contrast (sRGB hex from `light-dark()`) | 12 light/dark pairs parsed; 21 component-pair checks all pass in both themes: body/UI text at least 4.5:1, focus ring at least 3:1, accent fills with on-accent text at least 4.5:1. Lowest tested text ratio: light accent on surface-subtle 5.03:1. Lowest tested focus ratio: light focus on surface-subtle 7.98:1. |
| Local HTTP smoke test | PASS: `/` and `/index.html` 200 text/html; all three CSS files 200 text/css; `robots.txt` 200 text/plain; `sitemap.xml` 200 text/xml. |
| Git | Local repo initialized; baseline commit `ba602f3` created. Retrofit commit recorded after these checks. |

### Browser tests not run (no browser/layout engine available)

- DevTools light/dark toggle and actual rendered dark-mode check.
- Keyboard Tab order and actual skip-link jump.
- Rendered focus ring on every focusable control.
- Browser console CSS parse errors and undefined custom-property warnings.
- 320px and 1440px horizontal-scroll checks.
- Container-query reflow at the 56rem threshold.
- Any build/test command: the project has no `package.json`, build script, or documented test command.

These are reported as **not run**, not as passing. Static checks cannot substitute for a rendering engine.

### Retrofit assumptions

- `light-dark()` is used as progressive enhancement; Chrome/Edge 120 and Safari 17.4 may take the fallback while later versions take `light-dark()`.
- The dark palette is a derived companion to the approved light palette. No dark brand assets exist.
- `--color-surface-raised` intentionally matches `--color-surface` in light mode and is slightly lighter in dark mode; no current component uses it yet.
- The container threshold `56rem` is an approximation of the old `64rem` viewport breakpoint at the capped content width. Step 6 should confirm it visually and adjust only if needed.
- `--header-height` is not defined; the 5rem fallback is intentional because the header is not sticky and its height varies with wrapping.
- No production origin was supplied, so no URL was fabricated in `robots.txt` or `sitemap.xml`.

## Placeholders introduced in Step 5

- [Brand story to be provided] — About body copy.
- [Café image to be provided] — About media slot (no image asset exists).
- [Opening hours] — Hours panel placeholder (no verified hours; no dl/table used).
- [Address to be provided] — Location address.
- [Map to be provided] — Location map slot (no map embed; no verified address).

Earlier placeholders from Steps 3–4 remain in place: [Headline], [Supporting line — verified café copy pending.], [Menu items and prices are pending verified copy.], and the menu card placeholders.

## Assumptions

- The project root is /root/workspace/bloom-cafe-brand, as specified. It existed but was empty at the time of this step.
- The request referred to "Steps 1–10 below" but did not include an explicit list; the checklist above is a neutral, reversible plan and may be replaced when the actual steps are supplied.
- Two similarly named `bloom-cafe-chatbot` projects exist elsewhere under /root/workspace; they were **not** treated as this project and were not copied or modified.
