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
- [x] **Step 6 — Booking form (accessible, modern).** DONE. Add a dialog-based front-end booking mockup with native validation, token-only light/dark styling, a visible no-send notice, and a recorded 56rem/64rem pre-check.
- [x] **Step 7 — Logo, SVG assets, and images (modern).** DONE. Reuse the existing text wordmark and label it temporary; no SVG, raster, or font asset exists, so asset cleanup, responsive variants, and LCP preload are recorded as not applicable or deferred.
- [x] **Step 8 — Motion and interaction (modern).** DONE. Add guarded CSS-only hover/focus animation, a dialog entrance/exit with @starting-style and allow-discrete, and global reduced-motion, reduced-transparency, contrast, and reduced-data guards. No JavaScript reveal or parallax.
- [x] **Step 9 — Accessibility, metadata, and social sharing (modern).** DONE. Static WCAG 2.2 checks, one-h1/heading order, landmarks and footer, accessible names, 2.4.11/2.4.12 focus checks, 2.5.8 target sizes, final light/dark contrast table, title/description/OG/Twitter/canonical/theme-color metadata, robots/sitemap audit. No rendered or automated browser test was possible.
- [x] **Step 10 — Final review.** DONE. Re-checked the single page, verified payload budgets, audited browser features and fallbacks, added below-fold rendering deferral, removed one unused CSS utility, and created REPORT.md. No browser or layout engine was available, so rendered, Core Web Vitals, console, viewport, and assistive-technology checks remain not run.

## Step 6 record — Booking form

**Status:** Step 6 DONE.

**Scope guard:** The form is a front-end mockup. No verified booking endpoint, email address, phone number, opening hours, address, price, or booking policy exists in the project. No data is sent, stored, or posted to a third party. The visible notice reads exactly: “This form does not send bookings yet.” No package, framework, build tool, or web font was added.

### Pre-check at 56rem and 64rem

- A browser or layout engine is **not available** in this environment, so an actual resize could not be run. The check below is static width arithmetic, not a rendered screenshot.
- `56rem` = 896px: gutter 35.84px; section content 824.32px; menu auto-fit yields 3 columns. The menu container is 824.32px, below the `56rem` (896px) container threshold, so the featured card spans one column.
- `64rem` = 1024px: gutter 40.96px; section content 942.08px; menu auto-fit yields 3 columns. The container is above the threshold, so the featured card spans two columns.
- Header/nav width is below the available inner width at both sizes in the static calculation; no breakpoint change was made. The existing `56rem` container threshold and `64rem` fallback remain unchanged.
- Rendered confirmation remains pending because Step 10 found no browser or layout engine.

### Form behavior before this step

- Exactly as found: no `<form>`, no form endpoint, no submit handler, and no Book/Contact trigger. The hero contained only the `View the menu` link.
- Because there was no endpoint to preserve, the form is intentionally a front-end mockup. No action URL was invented.

### Implementation

- `index.html`: added a `#page` wrapper for modal `inert`; added a secondary `Book a table` button; added `<dialog id="booking">` with a visible close button; added the exact no-send notice; added the booking form.
- Fields: name (text, `autocomplete="name"`), email (`type="email"`, `autocomplete="email"`, `inputmode="email"`), phone (`type="tel"`, `autocomplete="tel"`, `inputmode="tel"`), optional organisation (`autocomplete="organization"`), preferred date (`type="date"`), preferred time (`type="time"`), guests (`type="number"`, `inputmode="numeric"`, `min="1"`), and optional notes. All required fields use visible labels, visible required marks, `required`, `enterkeyhint`, and linked error descriptions.
- `css/site.css`: added token-only dialog, form, field, error, and status styles; added `:user-invalid` error styling and visible field errors; no `:invalid` selector; input borders use `--color-on-surface-muted` for 6.41:1 light / 9.12:1 dark non-text contrast; no component outline override.
- `js/booking.js`: vanilla JavaScript only. Opens the native dialog with `showModal()`, sets `#page.inert = true`, closes on the close button, removes `inert` on close, and returns focus to the trigger. It also updates the visible `role="status"` summary and `aria-invalid`; it never sends data.
- Native HTML5 validation runs first because the form has no `novalidate` and no action endpoint. Submit is intercepted only after native validation passes, so the mockup cannot navigate or transmit field values.
- No shake/slide animation was added. The existing reduced-motion rule remains the guard for all transitions and animations.

### New placeholder or mockup copy

- `This form does not send bookings yet.` — visible dialog notice, also referenced by `aria-describedby`.
- No new bracketed business-fact placeholders. Existing Step 3–5 placeholders remain unchanged.

### Contrast records for new form states

| Pair | Light | Dark |
|---|---:|---:|
| Input text / input surface | 16.50:1 | 15.01:1 |
| Input border / input surface (non-text) | 6.41:1 | 9.12:1 |
| Invalid border (`accent-hover`) / input surface (non-text) | 9.28:1 | 8.91:1 |
| Note text / note surface | 5.52:1 | 8.18:1 |
| Focus ring / dialog raised surface | 9.28:1 | 8.88:1 |
| Submit text / submit fill | 5.84:1 | 7.02:1 |

### Tests actually run

| Check | Result |
|---|---|
| Static form audit | PASS: 8 explicit labels, 8 labelled fields, 6 required fields, all `aria-describedby` references resolve, no duplicate IDs, no unclosed tags, no `action`, no `novalidate`. |
| Attribute audit | PASS: `type="email"`, `type="tel"`, `type="date"`, `type="time"` present; `autocomplete` `name`/`email`/`tel`/`organization` present; `inputmode` `email`/`tel`/`numeric` present; `enterkeyhint` present on all 8 fields. |
| CSS selector audit | PASS: `:user-invalid` used; no bare `:invalid` selector; no component `outline` declaration; all 29 `var()` names in the form block resolve to defined tokens. |
| JS syntax | PASS: `node --check js/booking.js`. |
| No data service | PASS: no `fetch`, `XMLHttpRequest`, `sendBeacon`, or external URL in `js/booking.js`; no third-party script or iframe. |
| Contrast arithmetic | PASS for the six pairs above in light and dark. |
| HTTP smoke test | PASS: `/`, three CSS files, `js/booking.js`, `robots.txt`, and `sitemap.xml` all return 200 with expected content types. |
| No packages/build | PASS: no `package.json`, dependency install, or build step added. |

### Browser tests skipped (no browser/layout engine)

- Empty submit → native validation on every required field.
- Invalid email → `:user-invalid` error state and visible error text.
- Tab through every field → label announcement and visible global focus ring.
- Open dialog → background not tabbable with `#page.inert`.
- Close dialog → focus returns to the `Book a table` trigger.
- Dark mode → rendered dialog/form readability.
- Console errors → not checked in a browser; `node --check` only verifies JavaScript syntax.

These are **not reported as passing**. Static checks and width arithmetic cannot substitute for a rendering engine.

## Step 7 record — Logo, SVG assets, and images

**Status:** Step 7 DONE.

**Scope guard:** No image, SVG, or font asset exists in the project. No image was added, replaced, generated, or deleted. No package, framework, build tool, or new font was added. The existing text wordmark is preserved and now visibly labelled temporary.

### Pre-change asset audit

- `index.html`: the existing brand was a text link, `Bloom Cafe`; no `<img>`, `<picture>`, `<source>`, `<svg>`, hero image, or image preload existed.
- All three CSS files: no `url()`, `background-image`, or active @font-face declarations. The only image-like elements are the existing CSS `.media-placeholder` blocks, which are `role="img"` boxes with no network payload.
- Filesystem: no `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.gif`, `.svg`, `.woff`, `.woff2`, `.ttf`, or `.otf` files.
- Therefore logo/SVG/image/font optimization is mostly not applicable; no asset was invented to fill the gap.

### Implementation and deferrals

| Task | Result |
|---|---|
| Logo | Reused the existing text wordmark `Bloom Cafe`; added a visible `(temporary)` status and an HTML comment. The wordmark inherits `--color-ink` through the existing `.brand` colour; the status uses `--color-muted`. No SVG logo exists, so `fill="currentColor"` and SVG `title`/`role="img"` rules were not applicable. |
| SVG hygiene | 0 SVG files. No `<metadata>`, comments, editor attributes, or 5 KB limit issue to clean. `svgo` is not installed or available in `PATH`; it was not run. |
| Responsive images | 0 `<img>` elements. No `width`/`height`, `decoding`, `loading`, `srcset`, `sizes`, or `<picture>` changes were possible. |
| Alternative formats | `cwebp` and `avifenc` are not installed or available in `PATH`; no AVIF/WebP variants were generated. No original image exists to preserve or replace. |
| Hero / LCP | 0 hero images and 0 preload links. No `fetchpriority="high"` or image preload was added because no URL or asset exists; no URL was fabricated. |
| Aspect ratio | Existing CSS placeholders already use `aspect-ratio: 4 / 3` (café) and `16 / 11` (map); no image container was needed. |
| Alt text | No raster or informative image exists. Existing `role="img"` placeholder labels remain; no unseen content was described. |
| Fonts | 0 active @font-face declarations; system stacks only. No new fonts were introduced. Subsetting is not applicable; no external font tool was needed. |

### Image budget — initial viewport

| Asset | Format | Size | Loading strategy |
|---|---|---:|---|
| None | — | 0 KB | No image request |

- **Total image payload:** 0 KB per viewport, below the 500 KB limit.
- Existing café/map blocks are CSS placeholders with 0 KB network payload; they are not stored images.

### Tests actually run

| Check | Result |
|---|---|
| Static asset scan | PASS: 0 image/SVG/font files; 0 `<img>`/`<picture>`/`<source>`/`<svg>`; 0 `url()`/`background-image`; no active @font-face rules. |
| Logo semantics | PASS: the existing text wordmark is still the link; the visible `(temporary)` label is present; no image logo or invented SVG. |
| Token/contrast check | PASS by arithmetic: wordmark `--color-ink` on `--color-surface` is 16.50:1 light / 15.01:1 dark; temporary status `--color-muted` on surface is 6.41:1 light / 9.12:1 dark. |
| HTML structure | PASS: no unclosed tags or duplicate IDs; no `<img>` or preload-link elements. |
| CSS structure | PASS: brace counts balanced; all `var()` names in the changed brand block resolve. |
| HTTP smoke test | PASS: `/`, CSS files, `js/booking.js`, `robots.txt`, and `sitemap.xml` return 200; no image requests exist. |
| SVGO / converters | NOT RUN: `svgo`, `cwebp`, and `avifenc` are not available in `PATH`. No install was attempted. |

### Browser tests skipped

- 320px / 375px / 768px / 1440px rendered widths: no horizontal scroll and image cropping cannot be confirmed without a browser. Static scan found no image assets and CSS uses fluid containers.
- Network panel: no browser; no image requests exist to inspect.
- Cache-disabled hero reload / CLS / Lighthouse: no browser and no hero image; not run.
- Dark-mode logo: static token contrast checked; actual rendered logo visibility not tested.

These are **not reported as passing**. There is no hero or below-fold image to lazy-load, so the LCP/lazy-load checks are not applicable rather than verified.

## Step 8 record — Motion and interaction

**Status:** Step 8 DONE.

**Scope guard:** CSS-only motion. No JavaScript was added or changed for reveal; no parallax, scroll-driven reveal, framework, font, image, or build tool was added. No HTML was changed. All non-default motion states are redundant visual feedback; the page remains usable and visible without motion.

### Implementation

| Area | Result |
|---|---|
| Transition scope | Removed unguarded transitions from `typography.css` and component rules. Every motion transition now lives inside `@media (prefers-reduced-motion: no-preference)`. The only other `transition-*` declarations are the reduce guard's mandated `0.01ms` duration and `0ms` delay overrides. |
| Links and buttons | `a`, `.brand`, `.nav-list a`, `.button`, and `.skip-link` use `--duration-fast` (120ms) for colour, background, underline thickness, or transform. Focus outlines remain in `tokens.css` and are not transitioned. |
| Menu cards | `.menu-card` border colour transitions at `--duration-fast` (120ms). Hover adds only a redundant border cue; cards remain non-clickable `article` elements with no pointer cursor or hover-only copy. `:focus-within` is future-proofing for an interactive child; no card is made focusable. |
| Dialog entrance / exit | The open dialog is `opacity: 1` and `transform: translateY(0)`. Under no-preference, `:not([open])` uses opacity 0 and a `--space-2` offset. `@starting-style` supplies the opening state. `display` and `overlay` are added through `transition-behavior: allow-discrete` inside `@supports` so closing can animate too. |
| Reduced motion | Global reduce block sets animation and transition duration to `0.01ms`, delay to `0ms`, one iteration, and scroll behaviour to `auto`. All entry/exit rules are inside no-preference, so a reduced-motion dialog opens visible with no transition. |
| Reduced transparency | No backdrop blur existed. A defensive `backdrop-filter: none` applies to all elements and the dialog/backdrop; the dialog surface stays a solid `--color-surface-raised` and the backdrop opacity rises to 0.85. |
| More contrast | Token overrides in the preference media query: light border `#9b7f68` and muted `#4a3c32`; dark border `#8b7360` and muted `#ecdfd1`. Static contrast arithmetic: border 3.16–3.67:1 light and 3.54–4.22:1 dark; muted 8.97–10.43:1 light and 12.04–14.34:1 dark. |
| Reduced data | No hero image and no CSS `background-image` request exist. The guard sets `background-image: none` on the hero, header, and dialog for any future decorative background. CSS cannot stop a real `img` request; there is no image to stop. |
| Scroll reveal / parallax | **Skipped intentionally.** The page is complete without reveal; no `animation-timeline`, view-timeline, reveal class, JavaScript observer, or parallax exists. No content is hidden pending scroll. |
| `@property` motion tokens | `--duration-fast`, `--duration-base`, `--duration-slow`, and `--duration-reveal` are registered as `time` with initial values 120/200/320/480ms. Motion uses only fast and base; the tokens are consumed as transition durations, not animated themselves. Static audit only; browser interpolation was not exercised. |

### Tests actually run

| Check | Result |
|---|---|
| Transition guard scan | PASS: 0 motion `transition-*` declarations outside the no-preference block, excluding the reduce guard. All component transitions were moved into it. |
| Duration audit | PASS: links/buttons/menu use 120ms; dialog uses 200ms; both ≤250ms. No hardcoded transition milliseconds outside the mandated reduce guard. |
| CSS structure | PASS: brace depth 0 in all three files; `tokens.css` 21/21, `typography.css` 15/15, `site.css` 127/127. This is a structural scan, not a full CSS parser or render. |
| HTML structure | PASS: parser found no unclosed tags or duplicate IDs; no HTML was changed. |
| Dialog state audit | PASS by static inspection: base open state is visible; `opacity: 0` appears only for the closed/starting dialog states inside no-preference; `display`/`overlay` are only added under the `allow-discrete` supports query. |
| Contrast arithmetic | PASS: high-contrast tokens exceed 3:1 for the border and 4.5:1 for muted text across the surfaces where they are used. |
| JavaScript syntax | PASS: `node --check js/booking.js`. No JavaScript was changed. |
| HTTP smoke test | PASS: `/`, all CSS files, `js/booking.js`, `robots.txt`, and `sitemap.xml` return 200. |
| `git diff --check` | PASS. |

### Browser tests skipped

- OS setting → `prefers-reduced-motion: reduce`: **not run**. No browser/layout engine is available. Static inspection confirms the reduce block disables timed motion and the dialog has no starting-state opacity outside no-preference.
- DevTools → `prefers-reduced-transparency: reduce`: **not run**. No browser is available, so the preference cannot be emulated; `prefers-reduced-transparency` support is also unverified.
- DevTools → `prefers-contrast: more`: **not run**. No browser is available; the token arithmetic above is the only contrast check.
- Open and close the dialog: **not run**. Entrance/exit behaviour and `allow-discrete` support are unverified in a renderer.
- Hover a menu card: **not run**. The transition declaration is present, but no rendered hover was observed.
- Keyboard Tab → focus ring: **not run**. Static inspection confirms the focus ring has no transition; actual tab order and ring rendering were not exercised.
- `prefers-reduced-data`: **not run**. No browser is available to emulate it; there are no image requests to observe.

These are reported as **not run**, not passing. No browser is available in this environment, so none of the OS/DevTools preference emulations could be performed.

## Step 9 record — Accessibility, metadata, and social sharing

**Status:** Step 9 DONE.

**Scope guard:** No business fact, production URL, phone number, address, opening hours, image, or JSON-LD value was invented. No package, framework, build tool, web font, or external asset was added. The metadata placeholders are explicitly recorded below. This is a static audit, not a WCAG conformance claim.

### Markup and landmarks

| Check | Result |
|---|---|
| Exactly one h1 | PASS: one h1 ([Headline]). The final headline remains a content placeholder. |
| Heading order | PASS: h1, then h2 Menu, five h3 menu cards, h2 About, h2 Hours, h2 Location, and dialog h2 Book a table. No skipped levels. |
| Landmarks | PASS: one header (banner), one nav with aria-label Primary navigation, one main id main, and one new footer (contentinfo). The footer sits inside page, so it becomes inert with the rest of the page while the modal is open. |
| Section labels | PASS: all five visible sections have aria-labelledby; the dialog has aria-labelledby booking-title and aria-describedby booking-note. |
| IDs and fragments | PASS: 31 IDs, no duplicates; all aria-labelledby, aria-describedby, aria-controls, and fragment href targets resolve. |
| Tabindex / JSON-LD / external code | PASS: no tabindex; zero JSON-LD scripts; zero external scripts or iframes. |

### Accessible names and controls

| Check | Result |
|---|---|
| Links | PASS: 7 links; all have visible text. Skip to content, Bloom Cafe (temporary), Menu, About, Hours, Visit, and View the menu are meaningful out of context. |
| Buttons | PASS: 3 buttons with names Book a table, Close booking form (explicit aria-label), and Request booking. No icon-only buttons exist. |
| Fields | PASS: 8 fields, 8 explicit label-for associations; every field has a label; all aria-describedby error references resolve. |
| Non-interactive images | PASS: both role=img placeholders have aria-label (Café image placeholder, Map placeholder). |
| Keyboard wiring | Static PASS: the booking trigger has a click listener, both close controls use data-booking-close, the native form submit listener runs after HTML validation, and the close event returns focus to the trigger. No positive tabindex exists. |

### Focus and target size

| Criterion / check | Result |
|---|---|
| Focus appearance (2.4.13 AAA; the focus-appearance check requested for this step) | PASS static: global ring is 2 CSS px wide with 2px offset. No component overrides outline. Ring contrast is 7.98–9.28:1 light and 8.62–10.27:1 dark. |
| 2.4.11 Focus Not Obscured (Minimum) | PASS static: the header is not sticky or fixed. The only fixed element is the native modal dialog, which renders in the top layer; the page behind it is inert. scroll-padding-top remains 5rem via the header-height fallback for anchor scrolling. |
| 2.4.12 Focus Not Obscured (Enhanced, AAA) | PASS static for the same reason; no author-created sticky header or overlay covers focused content. |
| 2.5.8 Target Size (Minimum) | PASS static: tap-target is 2.75rem = 44px at the default 16px root. Skip link, brand, nav links, and buttons have explicit 44×44 minimums. Inputs are 100% wide with a 44px minimum height; the textarea is 100% wide and 96px high. There are no inline prose links, so no 24px inline exception is being relied on. Primary actions are at least 44×44. |

WCAG numbering note: official WCAG 2.2 assigns Focus Not Obscured (Minimum) to 2.4.11, Focus Not Obscured (Enhanced) to 2.4.12, and Focus Appearance to 2.4.13. The project checks focus appearance as a quality target, not as an AA conformance claim.

### Contrast

The complete measured light/dark table is in DESIGN.md under Final contrast (Step 9). Summary:

- All current text pairs exceed 4.5:1; the tightest current text pair is 5.51:1 light (accent on the page background). The palette's tightest pair is the 5.03:1 accent-on-subtle border, above both the text and 3:1 UI thresholds.
- Input and secondary-button boundaries are 6.41:1 light / 9.12:1 dark; invalid input boundaries are 9.28:1 / 8.91:1.
- Focus ring minimums are 7.98:1 light and 8.62:1 dark.
- Decorative hairlines are 1.16–1.77:1. They are not UI component boundaries, are never the sole indicator of state, and are exempt from the 3:1 non-text requirement.

### Metadata and crawl files

| Item | Result |
|---|---|
| html lang | PASS: en. |
| Title | Bloom Cafe — Website in progress; 32 characters (60 or fewer). A truthful progress title, not final marketing copy. |
| Description | 139 characters (120–160); truthful placeholder-status copy based on the current page. |
| Canonical | link rel=canonical href=[to confirm]; production URL is not verified. |
| Open Graph | og:title, og:description, og:type=website, og:image=[to confirm], and og:url=[to confirm] are present. No 1200×630 image exists, so no image URL or dimensions were invented. |
| Twitter | twitter:card=summary_large_image present. |
| Theme colour | PASS: light #faf6f0, dark #15110e. |
| JSON-LD | Skipped intentionally. CafeOrCoffeeShop requires name, address, openingHours, and telephone; only name is verified. Address remains [Address to be provided], hours remain [Opening hours], and no business telephone exists. |
| Sitemap | sitemap.xml parses as XML; one public page exists (index.html) and one loc entry is present. The location is [to confirm] because no production origin exists. |
| Robots | robots.txt contains Allow: / and references Sitemap: /sitemap.xml as a site-relative placeholder; it must become an absolute production URL before launch. |

### Automated and manual browser checks

- axe / pa11y: not available. npx --no-install with npm offline mode returned ENOTCACHED for both packages; no browser binary is installed. No network fetch or install was attempted.
- Manual keyboard pass: not run; no browser/layout engine is available. Static order is: Skip to content, Bloom Cafe, Menu, About, Hours, Visit, View the menu, Book a table. With the dialog open, the inert page is removed from the tab order and native modal focus begins inside the dialog: Close booking form, Name, Email, Phone, Organisation, Preferred date, Preferred time, Guests, Notes, Request booking. Shift+Tab reverses that order. Native links use Enter; native buttons use Enter/Space; the form uses normal submit. Escape/close handling and focus return are wired but were not rendered.
- Sticky points: none. The header is static; the only fixed element is the modal dialog. No rendered test was possible.

### Tests actually run

| Check | Result |
|---|---|
| HTML parser | PASS: tags balanced; one h1; heading order has no skips; header/nav/main/footer each appear once. |
| IDs and ARIA | PASS: 31 unique IDs; all required ARIA and fragment references resolve. |
| Names and labels | PASS: 7 links, 3 buttons, and 8 fields have accessible names; 8 explicit labels; no icon-only button. |
| Metadata lengths | PASS: title 32; description 139. |
| XML | PASS: sitemap.xml parses; one loc. |
| CSS structure | PASS: brace depth 0 in all three files; only the global focus outline rule exists; one fixed rule (dialog). |
| JavaScript syntax | PASS: node --check js/booking.js. |
| HTTP smoke test | PASS: /, three CSS files, js/booking.js, robots.txt, and sitemap.xml return 200 with expected content types. |
| git diff --check | PASS. |

### Pending for launch or rendered verification (Step 10 could not run browser checks)

- Production origin for canonical, og:url, sitemap.xml loc, and the absolute robots Sitemap URL.
- A verified 1200×630 Open Graph image and its URL.
- Final title, description, and OG/Twitter copy after business content is verified; current copy is intentionally a progress statement.
- Final h1, hero lede, menu items, prices, about copy, hours, address, map, and footer copy; these remain placeholders and are not reported as final content.
- CafeOrCoffeeShop JSON-LD only after name, address, openingHours, and telephone are all verified.
- Rendered/browser checks: axe or pa11y, light/dark rendering, 320/1440 reflow, keyboard Tab/Shift+Tab, Enter/Space, dialog focus trap and return, and assistive-technology announcement.
- Rendered confirmation of 2.4.11, 2.4.12, and 2.5.8 at actual font sizes and zoom levels.

## Step 10 record — Performance, cross-browser, final report

**Status:** Step 10 DONE.

### Build and serving

- No build command exists: the project has no `package.json`, lockfile, bundler, test script, or dependency install. The static site was served with `python3 -m http.server`.
- HTTP smoke test: `/` and `/index.html` returned 200 `text/html`; all three CSS files returned 200 `text/css`; `js/booking.js` returned 200 `text/javascript`; `robots.txt` returned 200 `text/plain`; `sitemap.xml` returned 200 `text/xml`.
- Browser console and failed-request checks were **not run**: no browser binary or layout engine is installed. The HTTP smoke test cannot substitute for DevTools.

### Performance budget

Budgets are uncompressed and the project has no build-time minification.

| Budget | Limit | Actual | Status |
|---|---:|---:|---|
| Total CSS | 50 KB | 29,169 bytes / 28.49 KiB / 29.17 KB | PASS |
| Total JavaScript | 30 KB | 2,964 bytes / 2.89 KiB / 2.96 KB | PASS |
| Initial-viewport images | 500 KB | 0 bytes; no image, picture, or SVG element | PASS |
| Hero image | 100 KB | 0 bytes; no hero image exists | PASS |

The zero image totals are measured facts, not an image-optimisation claim. The page has no `<img>`, `<picture>`, SVG, background-image request, `@font-face`, or web font request.

### Core Web Vitals — not measured — tool not available

- Lighthouse was not installed. Offline `npx --no-install lighthouse --version` returned `ENOTCACHED`; no install or network fetch was attempted.
- **LCP:** code inspection only. The likely candidate is the hero heading text; there is no hero image, no web font, and no image preload. Three hand-written CSS files (29.17 KB total) are render-blocking in the head. No LCP score was measured.
- **INP:** code inspection only. Six listeners cover dialog open/close, native invalid/input, and submit. The handlers are synchronous, scan at most eight fields, and send no network request. No interaction latency was measured.
- **CLS:** code inspection only. There are no images or `@font-face` rules, and placeholders use `aspect-ratio`. The new below-fold `content-visibility` uses a 500px intrinsic placeholder; if a section's real height differs, scrollbar geometry can change when it first renders. This risk and print behaviour were not measured.
- No LCP, INP, CLS, TBT, or Lighthouse score is claimed.

### Rendering deferral

- Added `content-visibility: auto` and `contain-intrinsic-size: 1px 500px` to `#about`, `#hours`, and `#location` only.
- The hero and menu were intentionally excluded. Unsupported browsers ignore the declarations. Rendered performance, scrollbar stability, and print/find-in-page behaviour were not checked.

### Browser baseline and feature audit

**Tested browsers: none.** The target is Chrome 120+, Edge 120+, Firefox 120+, and Safari 17.4+ (desktop and mobile equivalents). No Chromium, Chrome, Firefox, or Safari binary and no layout engine is available. Support versions below are known platform support, not runtime measurements in this environment.

| Feature | Project use | Fallback and baseline note |
|---|---|---|
| `@layer` | Layer order and token/base layers in `tokens.css`. | No `@supports` fallback. All target browsers support layers; older browsers are outside the target. |
| `@container` | Featured menu card spans two columns at container width 56rem. | `@supports not (container-type: inline-size)` plus `@media (min-width: 64rem)` fallback. |
| `light-dark()` | Paired light/dark colour tokens. | `@supports not` plus `prefers-color-scheme: dark` and sRGB hex values. Chrome/Edge 120 and Safari 17.4 take the fallback. |
| `@starting-style` | Dialog and backdrop entrance states. | No `@supports` branch; unsupported browsers ignore the entrance enhancement and still open the dialog. Firefox 120 and Safari 17.4 may skip the animation. |
| `:has()` | Visible field-error enhancement. | Sibling `input[aria-invalid="true"] + .field-error` and textarea equivalent fallback. Scroll lock moved to the JavaScript-managed `.dialog-open` class. No `@supports` branch. Firefox 120 may ignore `:has()` but the error fallback remains. |
| `dvh` | `max-height: 90dvh` on the booking dialog. | Preceded by `max-height: 90vh`. All target browsers support `dvh`; the fallback remains. |
| `content-visibility` (Step 10) | Deferred rendering for about, hours, and location. | Progressive property; unsupported browsers ignore it. Not applied to the hero. No rendered result was measured. |

### Cleanup and listener audit

- Removed the unused `.placeholder-note` rule from `css/typography.css`. No current HTML uses it; no page copy changed.
- No harmful duplicate selectors were found. Repeated selectors are intentional theme, state, media, container, or supports overrides.
- `body:has(.booking-dialog[open])` was replaced with `body.dialog-open`. The class is added on open, removed on close, and removed if `showModal()` throws.
- Error text still uses `:has()` as an enhancement, with the `aria-invalid` sibling fallback for browsers without `:has()`.
- All six JavaScript listeners target existing elements: booking open button, close buttons, dialog close, form invalid, form input, and form submit. No orphan listener or missing selector was found.
- No `fetch`, `XMLHttpRequest`, `sendBeacon`, or `WebSocket` exists in `js/booking.js`.
- `index.html` was not changed in Step 10. No user-supplied copy existed; the only removal was one unused CSS utility.

### Static re-check

| Check | Result |
|---|---|
| HTML structure | 31 unique IDs; no duplicates; one `h1`; 11 headings with no order skips; one header/nav/main/footer; 3 buttons; 8 form fields. |
| Links and fragments | 7 fragment links; all 7 resolve; 0 external anchors; stylesheet and script paths return 200. |
| Labels and ARIA | 8 explicit labels for 8 fields; 15 ARIA references resolve; no rough unlabelled field; no positive tabindex; no icon-only button. |
| Internal resources | All eight HTTP targets return 200 with expected content types; sitemap XML parses; robots contains `Allow: /` and a `Sitemap:` line. |
| CSS syntax | Braces/parentheses balanced: tokens 21/21 and 84/84; typography 14/14 and 33/33; site 132/132 and 278/278. |
| Token references | 77 definitions and 65 distinct uses; only `var(--header-height, 5rem)` is intentionally undefined. |
| JavaScript | `node --check js/booking.js` passes; six listeners; no network primitives. |
| Metadata lengths | Title 27 characters; description 121 characters. |
| Git hygiene | `git diff --check` passes. |
| WCAG | Static Step 9 checks remain unchanged; no rendered or assistive-technology confirmation was possible. |

### Browser and viewport checks — not run

- Chrome, Edge, Firefox, and Safari: not run.
- 320, 375, 768, 1024, and 1440px: not run; horizontal scroll, text overlap, and image cropping are not verified.
- Dark/light rendering, keyboard Tab/Shift+Tab, focus ring, dialog trap, focus return, native validation timing, and screen-reader announcement: not run.
- axe/pa11y: offline `npx --no-install` returned `ENOTCACHED`; no install or network fetch was attempted.
- Visual check after the CSS cleanup and `content-visibility` addition: not run.

### Final report

`REPORT.md` now contains the requested sections: Summary; Files changed; Features added; Placeholders; Verified metadata; WCAG criteria; Performance measured; Browser/viewport matrix; Tests run; Tests NOT run; Known issues/deferrals; Open questions. The project is delivered pending verified business content, production URLs, and a real social image. No production launch or conformance claim is made.

## Step 2–5 retrofit record

**Status:** DONE (Step 5R). Steps 6–7 were completed separately; see the **Step 6 record** and **Step 7 record** above.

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

**Head/meta:** Added exactly two `meta name="theme-color"` tags: light `#faf6f0` and dark `#15110e`. `<html lang="en">` matches the English page copy. Hero image preload was skipped because Step 3 contains no hero image URL or asset; Step 7 confirmed that no hero image or preload exists.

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

**Unchanged token families:** typography, spacing, layout, focus-ring width/offset, and easing values. `--focus-ring-width` and `--focus-ring-offset` are 2px; the global focus rule uses that 2px width and 2px offset.

**New global rules:** `html { scroll-padding-top: var(--header-height, 5rem); }` (no `--header-height` token is declared; the 5rem fallback is used) and `:where(*):focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 2px; border-radius: inherit; }`.

### Container query and mobile navigation

- `.menu-grid` is now `container-type: inline-size`.
- The only media-based card rule, `.menu-card--featured { grid-column: span 2; }`, now runs in `@container (min-width: 56rem)` when container queries are supported. The original `@media (min-width: 64rem)` rule remains inside `@supports not (container-type: inline-size)`.
- The one-column menu at `@media (max-width: 40rem)` remains a grid-level viewport rule. A container cannot query its own inline size, so converting that rule would require moving containment to a wrapper and was judged a regression risk; it is a deliberate design decision, not hidden content.
- Mobile navigation was already native, non-JS, and wrapping (no checkbox, `<dialog>`, popover, or inline-style toggle). It was left unchanged. No menu-button refactor was needed.

### Deferrals and not-applicable work

| Item | Outcome / reason |
|---|---|
| Hero image preload | Deferred at Step 5R. Step 7 confirmed no hero image element, URL, or asset exists, so no preload was added. |
| `vh` to `dvh` replacement in hero/header sizing | Not applicable. Static scan found zero `vh` declarations in the project. |
| Mobile nav refactor to `<dialog>`/popover | Not applicable. Navigation is native non-JS HTML and CSS already. |
| Form-specific WCAG criteria (3.3.1, 3.3.3, 3.3.4) | Deferred to Step 6 at the time. Completed in Step 6; see the Step 6 record. |
| Rendered browser checks (light/dark, tab, focus, console, 320/1440 reflow, container reflow) | Deferred to Step 10; Step 10 confirmed no browser or layout engine, so rendered checks are still not run. Step 9 and Step 10 checks are static only. |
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
| File inventory (at Step 5R) | 9 project files: `AGENTS.md`, `PLAN.md`, `DESIGN.md`, `index.html`, three CSS files, `robots.txt`, `sitemap.xml`. No JS or SVG files at that time; Step 6 adds js/booking.js. |
| CSS brace/paren balance (static) | tokens.css 21/21 braces and 76/76 parens; typography.css 18/18 and 41/41; site.css 58/58 and 148/148. |
| Token definitions vs `var()` uses | 75 definitions, 58 distinct uses, **0 missing** (excluding the intentional `--header-height` fallback). All 66 pre-existing token names present. All 9 required semantic tokens present. |
| Required feature checks | PASS: `@layer` at top; `color-scheme: light dark`; `light-dark()` support block; `@supports not` fallback; dark media query; `oklch()` upgrade; `@property` duration/radius; global focus ring; `scroll-padding-top`; menu `container-type`; `@container`; container fallback. |
| HTML structure (at Step 5R) | PASS: `lang="en"`; two theme-color metas; skip link is the first focusable element; `<main id="main">` exists; no unclosed tags detected; all in-page anchors resolve; no form or script at that time. |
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
- `--color-surface-raised` intentionally matches `--color-surface` in light mode and is slightly lighter in dark mode; Step 6 now uses it for the booking dialog.
- The container threshold `56rem` is an approximation of the old `64rem` viewport breakpoint at the capped content width. Step 6 recorded a static pre-check; rendered confirmation remains pending because Step 10 had no browser or layout engine.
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

## Final report

**Status:** All 10 steps complete. The original delivery used intentional placeholders; a post-Step 10 refresh now supplies temporary demo content and an inline logo. It is not a production launch and makes no WCAG conformance claim.

| Area | Outcome |
|---|---|
| Scope | Semantic single-page site: header/nav, hero, menu, about, hours, location, footer, and a native-dialog booking mockup. |
| Payload | CSS 32,614 bytes (31.85 KiB); JavaScript 2,964 bytes (2.89 KiB); external images 0 bytes; hero 0 bytes. All stated budgets pass. |
| Build | No build command, package, framework, dependency install, web font, external SVG, or image asset. Static HTTP smoke test returned 200 for every local resource. |
| Verification | Static HTML/link/ARIA/CSS/JS/XML checks pass. Lighthouse, axe, pa11y, browser, rendered viewport, dark-mode, keyboard, and assistive-technology checks are not run. |
| Metadata | Title 27 characters; description 121 characters; light/dark theme colours verified; canonical, `og:image`, `og:url`, and sitemap `<loc>` remain `[to confirm]`; no JSON-LD. |
| Accessibility | WCAG 2.2 AA target; static audit only. One h1, no heading skips, unique IDs, resolving references, 2px focus ring, 44px target minimums, and recorded contrast ratios. No rendered or AT conformance claim. |
| Performance | LCP/INP/CLS not measured — tool not available. Code inspection finds no image or font LCP requests; the hero text is the likely LCP candidate; six listeners and no network calls; below-fold `content-visibility` has an unmeasured CLS/print trade-off. |
| Browser baseline | Chrome 120+, Edge 120+, Firefox 120+, Safari 17.4+ target; none tested. Feature fallbacks are recorded in the Step 10 record and REPORT.md. |
| Launch blockers | Approved hero/menu/about/hours/address/map/footer content; production origin and canonical/OG/sitemap URLs; social image; booking endpoint, privacy, and spam/error handling; browser/AT verification. |

The full report, including the browser/viewport matrix, tests actually run, tests not run, known issues, and open questions, is in `REPORT.md`.

## Post-Step 10 demo content refresh (2026-12-13)

- Replaced visible placeholders with the requested temporary demo copy: the hero headline and lede, four menu cards with prices and descriptions, the brand story, the hours table, the address, and the footer note.
- Added a temporary inline SVG logo of a coffee cup with a small flower in the header. The SVG uses currentColor throughout and is hidden from assistive technology because the adjacent visible wordmark supplies the link name.
- Replaced the café and map media placeholders with styled CSS gradient boxes, inline icons, and meaningful role=img labels.
- Added a semantic hours table with row headers and an accessible name; the Friday, Saturday, and Sunday opening time is treated as 7 AM, matching the Monday–Thursday opening time.
- Updated the title, description, and Open Graph title/description to match the demo content. Production canonical, og:image, og:url, and sitemap URL placeholders remain unresolved rather than fabricated.
- Rebalanced the four-card menu grid so the fourth card spans two columns at the three-column breakpoint. Adjusted the container-query threshold to 51rem to match the grid's three-column minimum.
- Static checks after the refresh: 31 unique IDs; one h1; 7 fragment links and 0 external anchors; 8 labels for 8 fields; 16 resolving ARIA references; all three inline SVGs parse as XML; CSS braces and parentheses balanced; Node syntax check passes; local HTTP smoke test returns 200 for the page and every local asset; git diff whitespace check passes.
- Current sizes after the desktop refresh: CSS 32,614 bytes; HTML 15,952 bytes; JavaScript 2,964 bytes; external image requests 0 bytes. Browser, rendered viewport, dark-mode, keyboard, console, Core Web Vitals, and assistive-technology checks remain not run.

## Desktop layout refresh (2026-12-13)

- Raised the shared content maximum to 1200px and kept every main inner container centered with margin-inline auto.
- Added a desktop hero grid: copy on the left and a large CSS/SVG visual placeholder on the right; the visual is hidden on smaller screens.
- Kept the header as a single row at 1024px and above with the brand left and horizontal navigation right. No hamburger control exists in the markup.
- Set the menu to a three-column desktop grid while retaining the featured and wide two-column spans.
- Reversed About to image-left/text-right at desktop and combined Hours and Location into a two-column visit grid.
- Widened the booking dialog to 40rem and gave the form a centered 600px maximum.
- Static checks pass: 31 unique IDs; one h1; 10 headings; 7 fragment links; 8 labels for 8 fields; 16 resolving ARIA references; four inline SVGs parse as XML; CSS braces and parentheses balanced; no HTML class lacks a rule; Node syntax check passes; HTTP smoke test returns 200 for every local asset; git diff whitespace check passes.
- Browser, rendered viewport, dark-mode, keyboard, console, Core Web Vitals, and assistive-technology checks remain not run.
