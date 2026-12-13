# Bloom Cafe — Final Report

**Step 10 final review — 2026-12-13.**
**Status:** All 10 steps complete. The original Step 10 delivery used intentional placeholders for unverified business content; a post-Step 10 demo content refresh now supplies temporary visible copy and an inline logo.

**Post-Step 10 demo content refresh — 2026-12-13.** Visible placeholder copy in the hero, menu, about, hours, location, and footer has been replaced with the requested temporary demo content. The header now uses a temporary inline SVG logo (a coffee cup with a small flower) drawn with currentColor, and the café and map media slots use styled CSS gradient boxes with inline icons. Current static sizes after the desktop refresh are: CSS 32,614 bytes; HTML 15,952 bytes; JavaScript 2,964 bytes; external image requests 0 bytes. A desktop refresh adds a 1200px centered container, a two-column hero, an image-left About layout, a three-column menu, a two-column Hours/Location visit grid, and a wider centered booking form. The demo prices, hours, address, and brand story are illustrative and not verified business facts. Browser, rendered visual, console, Core Web Vitals, and assistive-technology checks remain not run. The Step 10 measurements and placeholder references below are retained as historical context; this note is current where they conflict.

## Summary

Bloom Cafe is a single-page static website built with semantic HTML, hand-written CSS, and one small vanilla-JavaScript enhancement. There is no framework, package dependency, build command, web font, raster image, external SVG asset, or external asset request.

Step 10 measured the uncompressed payload and found it comfortably inside the stated budgets: CSS is 30,805 bytes, JavaScript is 2,964 bytes, and external initial-viewport and hero image payloads are 0 bytes because the only graphics are inline SVG markup. The local static server returned HTTP 200 for the page and every local asset. The static markup, link and ARIA references, CSS syntax, JavaScript syntax, token references, and sitemap XML were re-checked.

No browser or layout engine was available. Lighthouse, axe, and pa11y were not installed and offline `npx --no-install` probes returned `ENOTCACHED`. Core Web Vitals, browser console/network, rendered cross-browser, viewport, keyboard, dark-mode, and assistive-technology checks are therefore **not measured or not run**, not passed. The site is ready for content and production-metadata completion, but not ready for a production launch or a WCAG conformance claim.

## Files changed

Delivered project files:

- `AGENTS.md` — project rules: preserve user content, invent no business facts, and report only verified tests.
- `DESIGN.md` — design brief, baseline target, design tokens, contrast records, and the Step 10 performance budget.
- `PLAN.md` — step checklist, implementation records, Step 10 record, and final report summary.
- `REPORT.md` — this report (new in Step 10).
- `index.html` — semantic single-page markup, metadata, dialog, and placeholders.
- `css/tokens.css` — colour, type, spacing, focus, motion, and registered custom-property tokens.
- `css/typography.css` — system-font typography and text defaults.
- `css/site.css` — layout, components, dialog, motion, and preference guards.
- `js/booking.js` — native-dialog booking mockup; no data is sent.
- `robots.txt` — crawl policy with a placeholder sitemap path.
- `sitemap.xml` — one page entry with a placeholder production URL.

Step 10 specifically changed `DESIGN.md`, `PLAN.md`, `css/site.css`, `css/typography.css`, and `js/booking.js`, and added `REPORT.md`. `index.html` was not changed in Step 10. The only CSS removed was the unused `.placeholder-note` utility; no page copy was overwritten.

## Features added

- **Steps 2–5 — foundation:** semantic header, wrapping navigation, single-H1 hero, menu grid, about, hours, and location sections; a responsive single-column/multi-column layout; design tokens; automatic light/dark colour strategy; global focus ring; and a container-query enhancement for the featured menu card.
- **Step 6 — booking mockup:** a native `<dialog>` opened by a secondary button, `showModal()`, `#page.inert`, focus return, labels and error descriptions, native HTML5 validation, `aria-invalid`, and a visible status message. The form never sends data.
- **Step 7 — asset decision (superseded by the demo refresh):** the original build used a temporary text wordmark. The refresh adds an inline SVG logo; no external SVG, raster, font, or social image asset was invented.
- **Step 8 — motion guards:** short colour/transform transitions, dialog entrance/exit using `@starting-style` and discrete transitions where available, and reduced-motion, reduced-transparency, more-contrast, and reduced-data preference guards. No parallax, autoplay, or scroll-jacking.
- **Step 9 — accessibility and metadata:** one-h1/heading-order and landmark audit, skip link, footer, visible focus contract, 44px target minimums, WCAG 2.2 static checks, title/description/OG/Twitter/canonical/theme-color metadata, and `robots.txt` plus `sitemap.xml` placeholders.
- **Step 10 — performance and cleanup:** `content-visibility: auto` with `contain-intrinsic-size: 1px 500px` on `#about`, `#hours`, and `#location` only; removed one unused utility; replaced the `:has()`-based scroll lock with a JavaScript-managed `.dialog-open` class; added an `aria-invalid` sibling fallback for visible field errors; and recorded the performance budget in `DESIGN.md`.
- **Intentional non-features:** no analytics, booking backend, CMS, framework, build step, npm dependency, web font, external image asset, social image, or JSON-LD block.

## Placeholders

- **Hero:** `[Headline]` and `[Supporting line — verified café copy pending.]`.
- **Menu:** `[Menu items and prices are pending verified copy.]`; five item names, five prices, and descriptions are placeholders.
- **About:** `[Brand story to be provided]` and `[Café image to be provided]`.
- **Hours:** `[Opening hours]`.
- **Location:** `[Address to be provided]` and `[Map to be provided]`.
- **Footer:** the status note says business details are pending verification.
- **Metadata and crawl files:** canonical, `og:image`, `og:url`, and the sitemap `<loc>` are `[to confirm]`. The robots sitemap path is site-relative pending an absolute production URL.
- **No verified facts are invented:** there is no telephone number, street address, opening hours, menu price, booking endpoint, award, rating, social account, or production origin in the project.
- The intentional `role="img"` media placeholders have no image files; the image budgets are therefore zero rather than an unmeasured asset total.

## Verified metadata

| Item | Verified value or status |
|---|---|
| Language, charset, viewport | `lang="en"`; `<meta charset="utf-8">`; `width=device-width, initial-scale=1`. |
| Title | `Bloom Cafe — Website in progress` — 32 characters. |
| Description | Progress statement that menu, prices, hours, address, and booking details are placeholders — 139 characters. |
| Open Graph | `og:title` and `og:description` repeat the verified title/description; `og:type=website`. |
| Twitter | `twitter:card=summary_large_image`. |
| Theme colours | Light `#faf6f0`; dark `#15110e`. |
| Canonical | `[to confirm]` — **not verified**. |
| OG image and URL | `[to confirm]` — **not verified**; no 1200×630 social image exists. |
| Robots | `User-agent: *`, `Allow: /`, and `Sitemap: /sitemap.xml`. The sitemap path is a site-relative placeholder. |
| Sitemap | Valid XML; one `<loc>` entry currently `[to confirm]`; `changefreq=monthly` and `priority=1.0`. |
| JSON-LD | Intentionally omitted. `CafeOrCoffeeShop` needs verified name, address, opening hours, and telephone; only the name is verified. |

## WCAG criteria

The target is **WCAG 2.2 Level AA** as a design commitment, not a conformance claim. Step 9 performed a static audit; Step 10 re-checked the HTML structure and references. No browser, screen reader, zoom, reflow, focus-visibility, or assistive-technology test was run.

| Area | Criteria checked statically | Static result |
|---|---|---|
| Structure and navigation | 1.3.1, 2.4.1, 2.4.6, 3.2.3, 3.2.4 | One `h1`; heading order has no skips; one header/nav/main/footer; skip link is first; navigation labels are consistent. |
| Keyboard and focus order | 2.1.1, 2.1.2, 2.4.3, 2.4.7 | Native links/buttons/dialog; no positive tabindex; global 2px ring with 2px offset; focus is moved into the modal and returned to the trigger. Rendered focus was not tested. |
| Focus not obscured | 2.4.11 | Static pass only: header is not sticky or fixed; the only fixed element is the native modal, and the page is inert while it is open. |
| Target size | 2.5.8 | Static pass: shared `--tap-target` is 2.75rem (44px), with explicit minimums on links, buttons, skip link, brand, and form controls. |
| Colour and non-text contrast | 1.4.1, 1.4.3, 1.4.11 | Step 9 contrast table: lowest text ratio 5.51:1 light; focus ring 7.98:1 light and 8.62:1 dark; input/UI boundary 6.41:1 light and 9.12:1 dark. Decorative hairlines are exempt and not sole indicators. |
| Resize, reflow, and text spacing | 1.4.4, 1.4.10, 1.4.12 | Static CSS uses relative units, wrapping, min-content-safe grid tracks, and no fixed text-height containers. 320/375/768/1024/1440 rendered checks were not run. |
| Forms and errors | 3.3.1, 3.3.3, 3.3.4, 4.1.2 | Eight explicit labels and eight fields; required marks are visible; native validation plus `aria-invalid` and linked error descriptions; no duplicate entry path in the mockup. |
| Status and names | 4.1.3 | Visible booking status uses `role="status"`; labels, button names, and ARIA references resolve statically. |
| Motion, flashing, dragging | 2.2.2, 2.3.1, 2.5.7 | No autoplay, no flashing, no drag-only interaction; reduced-motion guard is present. |
| AAA criteria | 2.4.12, 2.4.13 | Not targeted. **2.4.11 is Focus Not Obscured (Minimum); 2.4.12 and 2.4.13 are AAA.** |

**Not verified:** actual focus visibility, 200% zoom/400% reflow, text-spacing overrides, browser validation timing, dialog focus trap, screen-reader announcement, target-size rendering, and dark/light rendering. These are reported as not run.

## Performance measured

No build command exists, so the site was served as static files with `python3 -m http.server`. The budget uses uncompressed bytes and the project has no build-time minification. The stated limits are 50 KB CSS, 30 KB JavaScript, 500 KB initial-viewport images, and 100 KB hero image; the actual values are below either the decimal or binary interpretation of those limits.

| Budget | Limit | Actual | Status |
|---|---:|---:|---|
| Total CSS | 50 KB | 32,614 bytes / 31.85 KiB / 32.61 KB | **PASS** |
| Total JavaScript | 30 KB | 2,964 bytes / 2.89 KiB / 2.96 KB | **PASS** |
| Initial-viewport images | 500 KB | 0 external bytes; four inline SVG marks | **PASS** |
| Hero image | 100 KB | 0 bytes; no external hero image (inline SVG placeholder) | **PASS** |

The external initial-viewport image total is zero because the page ships no image file; the four SVG graphics are inline markup. This is a measured fact, not an image-optimisation claim. There are no web fonts or `@font-face` rules, so there is no font-download budget or font-display decision to measure.

**Core Web Vitals — not measured — tool not available.** No Lighthouse, browser, or layout engine was available. The following is code inspection only:

- **LCP risk:** the likely LCP candidate is the hero heading text. There is no external hero image, no web font, and no image preload. Three hand-written CSS files (31.85 KiB total) are render-blocking in the head. No score was measured.
- **INP risk:** six event listeners cover dialog open/close, native invalid/input, and submit. The handlers are synchronous, scan at most eight form fields, and perform no network request. No interaction latency was measured.
- **CLS risk:** no `<img>`, no `@font-face`, and placeholders use `aspect-ratio` rather than late-loading assets, which removes common image/font shift sources. The new below-fold `content-visibility` uses a 500px intrinsic placeholder; if a section's real height differs, scrollbar geometry can change when it first renders. This trade-off and print behaviour were not measured.

## Browser/viewport matrix

**Tested browsers: none.** No Chromium, Chrome, Firefox, or Safari binary and no layout engine is installed. The baseline target is therefore compared statically only.

| Target | Target versions | Tested | Result |
|---|---|---|---|
| Chrome | 120+ desktop/mobile equivalent | No | Not run. |
| Edge | 120+ desktop/mobile equivalent | No | Not run. |
| Firefox | 120+ desktop/mobile equivalent | No | Not run. |
| Safari | 17.4+ desktop/mobile equivalent | No | Not run. |

Feature audit by code inspection. Support versions below are known platform support, not runtime measurements in this environment:

| Feature | Use in this project | Fallback / baseline note |
|---|---|---|
| `@layer` | Layer order and token/base layers in `tokens.css`. | No `@supports` fallback. Baseline browsers support layers; older browsers are outside the target. |
| `@container` | Featured and wide menu cards span two columns at container width 51rem. | `@supports not (container-type: inline-size)` plus `@media (min-width: 64rem)` retains the viewport fallback. |
| `light-dark()` | Paired light/dark colour tokens. | `@supports not (color: light-dark(white, black))` plus `prefers-color-scheme: dark` and sRGB hex values. Chrome/Edge 120 and Safari 17.4 take the fallback. |
| `@starting-style` | Dialog and backdrop entrance states. | No `@supports` branch. Unsupported browsers ignore the entrance enhancement and still show/open the dialog. Firefox 120 and Safari 17.4 may skip the animation. |
| `:has()` | Field-error visibility enhancement. | Sibling `input[aria-invalid="true"] + .field-error` / textarea equivalent fallback. Scroll lock no longer depends on `:has()`; it uses the JavaScript-managed `.dialog-open` class. No `@supports` branch. Firefox 120 may ignore `:has()` but the error fallback remains. |
| `dvh` | `max-height: 90dvh` on the booking dialog. | Preceded by `max-height: 90vh`. All target browsers support `dvh`; the fallback is still present. |
| `content-visibility` (Step 10) | Deferred rendering for `#about`, `#hours`, and `#location`. | Progressive property; unsupported browsers ignore it. It is not applied to the hero. No rendered performance or print result was measured. |

Viewport checks:

| Width | Horizontal scroll | Overlapping text | Bad image cropping | Result |
|---:|---|---|---|---|
| 320px | Not checked | Not checked | Not applicable; no images | **Not run** — no browser. |
| 375px | Not checked | Not checked | Not applicable; no images | **Not run** — no browser. |
| 768px | Not checked | Not checked | Not applicable; no images | **Not run** — no browser. |
| 1024px | Not checked | Not checked | Not applicable; no images | **Not run** — no browser. |
| 1440px | Not checked | Not checked | Not applicable; no images | **Not run** — no browser. |

## Tests run

| Check | Observed result |
|---|---|
| Build command | **No build command exists.** No `package.json`, lockfile, bundler, or test script was found. Static files were served with `python3 -m http.server`. |
| Local HTTP smoke test | **PASS:** `/` and `/index.html` 200 `text/html`; `css/tokens.css`, `css/typography.css`, `css/site.css` 200 `text/css`; `js/booking.js` 200 `text/javascript`; `robots.txt` 200 `text/plain`; `sitemap.xml` 200 `text/xml`. |
| HTML parser and structure | **PASS static:** 31 unique IDs, no duplicates; one `h1`; 10 headings with no order skips; one header/nav/main/footer; 3 buttons; 8 form fields. |
| Internal links | **PASS static:** 7 fragment links; every fragment resolves to an ID; 0 external anchors; stylesheet and script paths resolve over HTTP. |
| ARIA and labels | **PASS static:** 16 ARIA references resolve; 8 explicit labels match field IDs; no rough unlabelled field; no positive tabindex; no icon-only button. |
| Metadata lengths | **PASS:** title 27 characters; description 121 characters. |
| CSS syntax | **PASS static balance:** tokens 21/21 braces and 84/84 parentheses; typography 14/14 and 33/33; site 167/167 and 317/317. |
| CSS token references | **PASS static:** 78 token definitions, 66 distinct uses; the only missing use is the intentional `var(--header-height, 5rem)` fallback. |
| CSS cleanup | **PASS static:** brand__status, hours-panel__value, and placeholder-note removed; the new logo, media, and hours-table classes have rules; no current HTML class lacks a rule except the JavaScript-added dialog-open state. Repeated selectors are intentional theme/state/media overrides, not accidental duplicates. |
| JavaScript | **PASS:** `node --check js/booking.js`; 6 listeners, all with existing targets; no `fetch`, `XMLHttpRequest`, `sendBeacon`, or `WebSocket`. |
| Performance budgets | **PASS:** 32,614 bytes CSS; 2,964 bytes JS; 0 external image bytes; 0 hero bytes. |
| Crawl files | **PASS static:** `sitemap.xml` parses as XML and has one `loc`; `robots.txt` contains `Allow: /` and `Sitemap:`. The values remain placeholders. |
| Git hygiene | **PASS:** `git diff --check` reports no whitespace errors. |
| Browser console and failed requests | **Not run** — no browser. HTTP smoke tests cannot detect console errors or rendered request failures. |
| Lighthouse/Core Web Vitals | **Not measured** — no Lighthouse installation and offline `npx --no-install` returned `ENOTCACHED`. |
| axe/pa11y | **Not run** — offline `npx --no-install` returned `ENOTCACHED` for both; no browser binary. |

## Tests NOT run

- **Production build:** none defined; no `package.json` or build tooling.
- **Browser console/network:** no browser; console errors and failed requests are not verified.
- **Lighthouse and Core Web Vitals:** not measured — tool not available. No Lighthouse, no browser, and no installation was attempted. No LCP, INP, CLS, TBT, or performance score is claimed.
- **axe or pa11y:** packages were not cached; offline `npx --no-install` returned `ENOTCACHED`. No install or network fetch was attempted.
- **Rendered browser checks:** Chrome, Edge, Firefox, and Safari were not run; no screenshots or DevTools inspection exist.
- **Viewport checks:** 320, 375, 768, 1024, and 1440px were not rendered; horizontal scroll, text overlap, and image cropping are **not verified**.
- **Visual check after the demo refresh:** not run; the new inline logo, gradient media boxes, hours table, and content-visibility are unrendered.
- **Keyboard/focus/dialog/form:** Tab and Shift+Tab order, focus trap, Escape, focus return, validation timing, and visible error text were not run in a browser.
- **Dark/light rendering and preferences:** not run; static token/contrast checks are not a rendered theme test.
- **Assistive technology:** no screen-reader/AT test was run.
- **Print and find-in-page:** not run; `content-visibility` behaviour in print is unverified.
- **Image loading/LCP:** not applicable to the current zero-image page; any future image must be measured separately.

## Known issues/deferrals

- **No production metadata:** canonical, `og:url`, `og:image`, and the sitemap `<loc>` remain `[to confirm]`; the robots sitemap path is relative and must become absolute. Launch would fail metadata/crawl expectations until these are supplied.
- **No verified business content:** the visible hero, menu, about, hours, address, map label, and footer now use requested demo copy. Prices, hours, address, and brand story are illustrative, not verified. No telephone, booking endpoint, award, rating, or social account was invented.
- **No JSON-LD:** intentionally deferred until name, address, opening hours, and telephone are verified.
- **No external images or social image:** the image/hero budgets pass at zero external bytes because the page uses only inline SVG markup; a real hero or 1200×630 social image would need optimisation and measurement.
- **No production booking service:** the form is a front-end mockup and never sends data. A real endpoint, spam protection, privacy notice, and error handling are deferred.
- **Core Web Vitals are unmeasured:** LCP/INP/CLS claims are not made. Code inspection suggests low image/font risk, but the render-blocking CSS and `content-visibility` placeholder behaviour need real measurement.
- **`content-visibility` trade-off:** `contain-intrinsic-size: 1px 500px` may cause a scrollbar shift when a deferred section first renders, and print/find-in-page behaviour is unverified. The hero is deliberately excluded.
- **Target-browser gaps:** Firefox 120 may ignore `:has()` and `@starting-style`; Safari 17.4 may ignore `light-dark()` and `@starting-style`; Chrome/Edge 120 take the `light-dark()` fallback. The error-text and scroll-lock fallbacks reduce `:has()` dependency, but no target browser was run.
- **No build/minification:** CSS and JS are hand-written and uncompressed; the measured sizes are still within budget.
- **No accessibility conformance claim:** static checks and contrast arithmetic cannot substitute for rendered focus, zoom/reflow, browser validation, or screen-reader testing.
- **Demo content is not final verified content:** the visible page now uses requested temporary copy. Approved business facts, menu prices, hours, and production metadata still need to replace it before launch.

## Open questions

1. What is the production origin and canonical URL, and what absolute sitemap URL should replace the relative robots path?
2. Is there a verified 1200×630 social image, and what is its URL and alt text?
3. What are the verified business name, address, telephone, opening hours, menu items, prices, and booking policy?
4. Should the booking form remain a no-send mockup, or should it connect to an approved endpoint with privacy, spam, and failure handling?
5. Is “Bloom Cafe” final, or should the temporary wordmark and metadata name remain temporary?
6. What final hero, about, menu, and footer copy is approved, and who owns sign-off?
7. Which real browsers/devices and assistive technologies must be tested before launch?
8. Should the deferred `content-visibility` be retained if print or scrollbar behaviour fails in the target browsers?
