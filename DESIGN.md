# Bloom Cafe Brand — Design Brief

**Direction:** Expressive warm modernism — editorial typography, a restrained accent colour, tactile café imagery, clean composition, and subtle motion.

**Scope of this document:** design intent and one source of design values. The current static page consumes these tokens across the header, hero, menu, about, hours, and location; Step 6 and later may extend the layout.

## Modern baseline target

**Browser baseline:** Chrome 120+, Edge 120+, Firefox 120+, Safari 17.4+ (desktop and mobile equivalents). The site is a static HTML/CSS document with one small vanilla-JS dialog enhancement, no build step, and no package dependency.

**Performance budget (Step 10 target):** total CSS is capped at 50 KB uncompressed, total JavaScript at 30 KB uncompressed, images loaded in the initial viewport at 500 KB, and the hero image at 100 KB. The project has no build-time minification; budget checks use uncompressed byte counts.

**Progressive enhancement:** CSS layers, custom properties, `clamp()`, `text-wrap`, `@property`, `light-dark()`, and container queries are used only where they improve the baseline; where viewport-height sizing is needed, `dvh` with a `vh` fallback is the policy. The booking dialog currently declares max-height: 90vh before max-height: 90dvh. Where a browser lacks `light-dark()`, `@supports not` plus `@media (prefers-color-scheme: dark)` provides the dark values; where it lacks `oklch()`, sRGB hex values remain. No content is hidden behind a feature query.

**Dark mode strategy:** Automatic, system-preference only. `color-scheme: light dark` is set on `:root`; `light-dark()` supplies paired light/dark values; the fallback media query covers engines without `light-dark()`. There is no JavaScript theme toggle and no stored preference in this retrofit. The two `theme-color` metas match the light canvas (`#faf6f0`) and dark canvas (`#15110e`). Both themes use the same component structure; only token values change. Surfaces are opaque, so `prefers-reduced-transparency` does not require a visual fallback.

**Motion policy:** Motion is limited to short colour, underline, and transform transitions (120-480 ms). `prefers-reduced-motion: reduce` collapses animation and transition durations to 0.01 ms and disables smooth scrolling. `prefers-reduced-transparency: reduce` is respected by keeping surfaces opaque and avoiding backdrop filters. `prefers-reduced-data: reduce` is respected by shipping no autoplay media, no background video, no web fonts, and no decorative image downloads; future imagery must be lazy-loaded and must not gate content. Motion never delays access to content or navigation, and no parallax, scroll-jacking, or infinite decorative loops are permitted.

**Container query policy:** Page-level layout switches use viewport media queries. Component reflow uses `container-type: inline-size` on the component's own container and `@container` queries for its descendants; containers are named only when more than one query container can be in scope. The menu grid is the first inline-size container: the featured card spans two columns with `@container (min-width: 56rem)`, while the original `@media (min-width: 64rem)` rule remains inside `@supports not (container-type: inline-size)`. A one-column menu at narrow widths remains a grid-level viewport rule because an element cannot query its own inline size. Container queries enhance layout; they never hide content or replace semantic order.

**Accessibility target:** The project targets WCAG 2.2 Level AA. This is a target and a design commitment, not a conformance claim; Steps 9–10 record the static audit, while browser and assistive-technology confirmation remains pending. Targeted success criteria include 1.3.1 Info and Relationships, 1.4.1 Use of Color, 1.4.3 Contrast (Minimum), 1.4.4 Resize Text, 1.4.10 Reflow, 1.4.11 Non-text Contrast, 1.4.12 Text Spacing, 1.4.13 Content on Hover or Focus, 2.1.1 Keyboard, 2.1.2 No Keyboard Trap, 2.2.2 Pause, Stop, Hide, 2.3.1 Three Flashes or Below Threshold, 2.4.1 Bypass Blocks, 2.4.3 Focus Order, 2.4.6 Headings and Labels, 2.4.7 Focus Visible, 2.4.11 Focus Not Obscured (Minimum), 2.5.7 Dragging Movements, 2.5.8 Target Size (Minimum), 3.2.3 Consistent Navigation, 3.2.4 Consistent Identification, 3.2.6 Consistent Help, 3.3.7 Redundant Entry, 4.1.2 Name, Role, Value, and 4.1.3 Status Messages. Form-specific criteria (3.3.1, 3.3.3, 3.3.4) apply to the Step 6 booking mockup; static checks are recorded in Step 9.

**Contrast values:** Light ratios are recorded in section 9; dark ratios are recorded in section 9.2. All pairings used by the current components meet at least 4.5:1 for body text, 3:1 for large text and non-text UI boundaries, and 3:1 for the focus indicator against the surrounding page or surface where the offset ring is drawn. Decorative hairlines are exempt and are not used as the sole state indicator.

## 1. Brand personality

Bloom Cafe should feel warm, considered, and quietly confident: a neighbourhood café with an editorial point of view rather than a chain or a novelty theme.

- **Warm, not sugary.** Hospitality through tone, texture, and generous whitespace — not through cute illustrations or loud colour.
- **Editorial, not corporate.** Serif display type, strong hierarchy, short lines, and image-led sections.
- **Tactile, not decorative.** Real materials and real café imagery: ceramic, linen, timber, steam, daylight.
- **Calm, not static.** Small, purposeful movements that confirm interaction; nothing that competes with reading.
- **Human, not performative.** Plain, specific language. No invented history, awards, sourcing claims, or prices.

**Avoid:** excessive gradients, neon or high-saturation colours, random doodles, parallax, autoplay carousels, glassmorphism, and stock-photo clichés.

## 2. Colour roles

The project contained no existing site files or identifiable brand colours, so this palette was derived from the stated direction. It uses a warm neutral base, one dark readable text colour, and two restrained accents.

| Token | sRGB hex | oklch | Role |
|---|---|---|---|
| --color-bg | #faf6f0 | oklch(97.46% 0.0090 78.28) | Page canvas; warm paper |
| --color-surface | #fffdfa | oklch(99.47% 0.0045 78.30) | Cards, header, form fields |
| --color-surface-muted | #f3ebe2 | oklch(94.39% 0.0148 70.88) | Quiet bands, media placeholders |
| --color-ink | #241c17 | oklch(23.43% 0.0157 53.75) | Primary text and icons |
| --color-muted | #6a5b50 | oklch(48.25% 0.0261 58.34) | Secondary text, metadata, captions |
| --color-line | #e6dacd | oklch(89.44% 0.0220 69.76) | Hairline borders and dividers only |
| --color-accent | #a94424 | oklch(51.77% 0.1406 37.65) | Terracotta: primary accent, links, primary actions |
| --color-accent-strong | #7a2e14 | oklch(40.66% 0.1127 38.40) | Hover/pressed accent, focus ring |
| --color-olive | #566345 | oklch(48.00% 0.0488 127.18) | Olive: secondary accent, tags, categories |
| --color-on-accent | #fffdfa | oklch(99.47% 0.0045 78.30) | Text on accent and olive fills |
| --color-focus | #7a2e14 | oklch(40.66% 0.1127 38.40) | Focus ring |

### Canonical semantic tokens and legacy aliases

The retrofit keeps every Step 2 token name. Non-overlapping legacy names now point at canonical names; `--color-surface`, `--color-accent`, and `--color-on-accent` are themselves canonical. Values below are light-mode sRGB; dark-mode values are in section 9.2. `--color-surface-raised` and `--color-surface-subtle` are additive.

| Canonical token | Light value | Legacy alias |
|---|---|---|
| --color-background | #faf6f0 | --color-bg |
| --color-surface | #fffdfa | retained |
| --color-surface-raised | #fffdfa | none (new) |
| --color-surface-subtle | #f3ebe2 | --color-surface-muted |
| --color-on-surface | #241c17 | --color-ink |
| --color-on-surface-muted | #6a5b50 | --color-muted |
| --color-border | #e6dacd | --color-line |
| --color-accent | #a94424 | retained |
| --color-accent-hover | #7a2e14 | --color-accent-strong |
| --color-secondary | #566345 | --color-olive |
| --color-on-accent | #fffdfa | retained |
| --color-focus-ring | #7a2e14 | --color-focus |

The legacy focus token `--focus-ring-color` now aliases `--color-focus-ring`. `--focus-ring-width` and `--focus-ring-offset` remain available for compatibility, but the shared global ring uses 2px width and 2px offset.

### Dark-mode palette

The dark palette is a derived companion to the approved light palette, not a new brand direction. Each value has an sRGB hex fallback and an `oklch()` upgrade in `css/tokens.css`.

| Canonical token | sRGB hex | oklch | Role |
|---|---|---|---|
| --color-background | #15110e | oklch(18.14% 0.0090 59.04) | Dark page canvas |
| --color-surface | #1e1814 | oklch(21.48% 0.0123 55.64) | Cards, header, fields |
| --color-surface-raised | #261f1a | oklch(24.57% 0.0143 57.54) | Overlays and raised cards |
| --color-surface-subtle | #2a211c | oklch(25.65% 0.0167 50.69) | Quiet bands, placeholders |
| --color-on-surface | #f4ece3 | oklch(94.69% 0.0148 70.89) | Primary text |
| --color-on-surface-muted | #c9b8a8 | oklch(79.25% 0.0295 65.67) | Secondary text, metadata |
| --color-border | #4a3c32 | oklch(36.80% 0.0258 57.35) | Hairlines and dividers |
| --color-accent | #e28a63 | oklch(71.75% 0.1204 44.31) | Terracotta accent |
| --color-accent-hover | #f0a886 | oklch(79.28% 0.0973 46.15) | Hover/pressed accent |
| --color-secondary | #a8b58e | oklch(75.26% 0.0558 122.72) | Olive secondary accent |
| --color-on-accent | #1b130f | oklch(19.55% 0.0155 47.91) | Text on accent fills |
| --color-focus-ring | #f3b18d | oklch(81.37% 0.0915 49.63) | Keyboard focus ring |

**Usage rules**

- Accent colour is for emphasis, not atmosphere: links, primary buttons, small rules, one focal detail per view. Keep accent-filled areas well below half the viewport.
- Olive is secondary and functional: category tags, quiet labels, a single supporting panel. Do not use terracotta and olive as competing button colours in the same group.
- Body text is always ink or muted on a neutral background. Never set body copy in accent or olive.
- The line colour is decorative only; never use it for text or as the sole indicator of state.
- No colour conveys meaning alone. Pair state changes with text, an icon, or an underline.

## 3. Type scale

**Families**

- Display: a system serif stack — ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Times New Roman", serif. No web font is loaded in this step.
- Body/UI: a system sans stack — ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif.

| Token | Size | Line height | Intended use |
|---|---|---|---|
| --text-display | clamp(2.75rem, 1.6rem + 5.2vw, 5.25rem) | 1.02 | One hero statement per page; display serif |
| --text-3xl | clamp(2rem, 1.4rem + 2.4vw, 3rem) | 1.1 | Section headings |
| --text-2xl | clamp(1.625rem, 1.35rem + 1.2vw, 2.125rem) | 1.15 | Sub-sections, feature titles |
| --text-xl | 1.375rem | 1.3 | Lead paragraphs, card titles |
| --text-lg | 1.125rem | 1.45 | Emphasised body, navigation |
| --text-base | 1rem | 1.6 | Body copy |
| --text-sm | 0.875rem | 1.45 | Captions, metadata, helper text |
| --text-xs | 0.75rem | 1.45 | Uppercase labels, legal notes |

**Rules**

- Display and heading tracking: -0.03em. Uppercase labels: 0.08em, --text-xs, usually --color-muted.
- Body measure: 62–72 characters; hero display lines: 12–16 words maximum.
- Use no more than three sizes in one content block. Hierarchy comes from size, weight, and space — not colour alone.
- Headings use the display serif; body, labels, buttons, and navigation use the sans stack. Do not set long paragraphs in the display face.

## 4. Spacing scale

A 4px base with a restrained set of steps. Prefer the middle steps; reserve 9–10 for section separation.

| Token | Value | Typical use |
|---|---|---|
| --space-1 | 0.25rem / 4px | Icon-to-label gap |
| --space-2 | 0.5rem / 8px | Tight inline gaps |
| --space-3 | 0.75rem / 12px | Control padding |
| --space-4 | 1rem / 16px | Paragraph spacing, small card padding |
| --space-5 | 1.5rem / 24px | Card padding, stack gap |
| --space-6 | 2rem / 32px | Block spacing |
| --space-7 | 3rem / 48px | Sub-section spacing |
| --space-8 | 4rem / 64px | Section padding, small screens |
| --space-9 | 6rem / 96px | Large section spacing |
| --space-10 | 8rem / 128px | Hero breathing room, desktop only |
| --space-section | clamp(3rem, 6vw, 6rem) | Vertical rhythm between sections |
| --gutter | clamp(1rem, 4vw, 3rem) | Page side padding |

## 5. Radius rules

| Token | Value | Applies to |
|---|---|---|
| --radius-xs | 4px | Small inline details, image caption chips |
| --radius-sm | 8px | Buttons, inputs, selects, small controls |
| --radius-md | 12px | Cards, images, media figures |
| --radius-lg | 20px | Large feature panels and hero media |
| --radius-pill | 999px | Tags, avatars, optional pill buttons |

- Full-bleed sections and dividers use 0 radius.
- Keep one radius family per component. Do not mix a 4px and a 20px corner in the same card.
- Nested corners: inner radius = outer radius − inner padding, never larger.
- Images inside cards inherit the card radius; do not add a second, tighter radius.
- Pills are for short labels only; long text stays in 8px or 12px containers.

## 6. Image treatment

- **Source:** real café imagery — hands, cups, counter, light, texture. Prefer photographs supplied by the user; do not substitute unrelated stock imagery or invent captions.
- **Crops:** landscape 3:2 for wide editorial bands; portrait 4:5 for people and product detail; square only for small thumbnails.
- **Grade:** natural daylight, warm but not orange. A slight warm grade and gentle contrast are acceptable; no heavy filters, duotone, neon, or artificial grain overlays.
- **Framing:** one clear subject per image, with negative space that lets type sit nearby rather than on top. Avoid text over busy areas; when overlay text is unavoidable, use a solid or near-solid scrim and verify contrast in context.
- **Corners and borders:** --radius-md for inline images, --radius-lg for feature media, 0 for full-bleed bands. No decorative frames or tape effects.
- **Captions:** --text-sm, --color-muted, placed below the image, never over it.
- **Alt text:** describe the subject and purpose; decorative images use empty alt text. Do not repeat the caption verbatim.

## 7. Motion rules

| Token | Value | Use |
|---|---|---|
| --duration-fast | 120ms | Hover, focus, colour changes |
| --duration-base | 200ms | Buttons, links, small transforms |
| --duration-slow | 320ms | Panels, menus, image reveals |
| --duration-reveal | 480ms | One-time content entrance |
| --ease-standard | cubic-bezier(0.2, 0, 0, 1) | Default UI movement |
| --ease-out | cubic-bezier(0.16, 1, 0.3, 1) | Entrances and reveals |

- Animate opacity and transform only; avoid animating layout properties.
- Hover lift is at most 2px; no scaling above 1.02.
- Reveal content once, with a short stagger, and never hide content that is already in the viewport on load.
- No parallax, no scroll-jacking, no infinite decorative loops, no autoplay video with sound.
- Under prefers-reduced-motion: reduce, remove transforms and reveals; keep instant state changes and a visible focus ring.
- Motion must never delay access to content or navigation.

## 8. Mobile-to-desktop layout changes

Breakpoints: 480px, 768px, 1024px, 1280px. Content is capped by --content-max (72rem); wide media may use --content-wide (84rem); prose uses --content-narrow (42rem).

- **Mobile (base, under 480px):** single column; page gutters from --gutter; display type at the low end of its clamp; the native navigation remains a wrapping link row (no JavaScript toggle); cards stack with --space-5 gaps; images are full-width within the gutter.
- **Large mobile / small tablet (480–767px):** same single column; increase section spacing; allow two small tags per row; keep body measure under 72 characters.
- **Tablet (768–1023px):** two-column grids for cards and image/text pairs; navigation may become a horizontal row if it fits; hero may place text beside a 4:5 image; section spacing reaches the middle of --space-section.
- **Desktop (1024–1279px):** 12-column grid inside --content-max; asymmetric editorial splits (for example 7/5 or 8/4); sticky header allowed; hero display type at the high end of its clamp.
- **Wide desktop (1280px and up):** keep the same content widths and increase outer whitespace only; do not stretch body text or add extra columns. No layout changes that depend on hover.
- **Across all sizes:** content order stays the same as the DOM order; tap targets are at least 44×44px; focus states remain visible; no horizontal scrolling at 320px width.

## 9. Contrast record

Ratios are calculated from the sRGB hex values using the WCAG relative-luminance formula; the oklch values are perceptual representations of the same colours. Ratios are rounded to two decimals and recorded for design review. **The project targets WCAG 2.2 AA, but this document makes no conformance claim**; verify colours in context and re-check if any token changes.

### 9.1 Light-mode text on backgrounds

| Foreground | Background | Ratio |
|---|---|---|
| Ink #241c17 | Background #faf6f0 | 15.56:1 |
| Ink #241c17 | Surface #fffdfa | 16.50:1 |
| Ink #241c17 | Surface muted #f3ebe2 | 14.19:1 |
| Muted #6a5b50 | Background #faf6f0 | 6.05:1 |
| Muted #6a5b50 | Surface #fffdfa | 6.41:1 |
| Muted #6a5b50 | Surface muted #f3ebe2 | 5.52:1 |
| Accent #a94424 | Background #faf6f0 | 5.51:1 |
| Accent #a94424 | Surface #fffdfa | 5.84:1 |
| Accent #a94424 | Surface muted #f3ebe2 | 5.03:1 |
| Accent strong #7a2e14 | Background #faf6f0 | 8.75:1 |
| Accent strong #7a2e14 | Surface #fffdfa | 9.28:1 |
| Accent strong #7a2e14 | Surface muted #f3ebe2 | 7.98:1 |
| Olive #566345 | Background #faf6f0 | 5.97:1 |
| Olive #566345 | Surface #fffdfa | 6.33:1 |
| Olive #566345 | Surface muted #f3ebe2 | 5.45:1 |
| On-accent #fffdfa | Accent #a94424 | 5.84:1 |
| On-accent #fffdfa | Accent strong #7a2e14 | 9.28:1 |
| On-accent #fffdfa | Olive #566345 | 6.33:1 |

### 9.1 Light-mode non-text and decorative pairs

| Pair | Ratio | Note |
|---|---|---|
| Focus #7a2e14 on background #faf6f0 | 8.75:1 | Focus ring against the page |
| Focus #7a2e14 on surface #fffdfa | 9.28:1 | Focus ring against cards |
| Focus #7a2e14 on surface muted #f3ebe2 | 7.98:1 | Focus ring over a hovered nav item |
| Focus #7a2e14 on accent #a94424 | 1.59:1 | Not used adjacently; rings sit in the page-background gap created by the offset |
| Line #e6dacd on background #faf6f0 | 1.28:1 | Decorative hairline only; never text |
| Line #e6dacd on surface #fffdfa | 1.35:1 | Decorative hairline only; never text |

### 9.2 Dark-mode contrast record

Ratios use the same WCAG relative-luminance formula and the dark hex values from section 2. The oklch values are perceptual representations of the same colours.

#### Text on backgrounds

| Foreground | Background | Ratio |
|---|---|---|
| Ink #f4ece3 | Background #15110e | 16.05:1 |
| Ink #f4ece3 | Surface #1e1814 | 15.01:1 |
| Ink #f4ece3 | Surface raised #261f1a | 13.88:1 |
| Ink #f4ece3 | Surface subtle #2a211c | 13.47:1 |
| Muted #c9b8a8 | Background #15110e | 9.75:1 |
| Muted #c9b8a8 | Surface #1e1814 | 9.12:1 |
| Muted #c9b8a8 | Surface raised #261f1a | 8.43:1 |
| Muted #c9b8a8 | Surface subtle #2a211c | 8.18:1 |
| Accent #e28a63 | Background #15110e | 7.20:1 |
| Accent #e28a63 | Surface #1e1814 | 6.73:1 |
| Accent #e28a63 | Surface subtle #2a211c | 6.04:1 |
| Accent hover #f0a886 | Background #15110e | 9.52:1 |
| Accent hover #f0a886 | Surface #1e1814 | 8.91:1 |
| Accent hover #f0a886 | Surface subtle #2a211c | 7.99:1 |
| Olive #a8b58e | Background #15110e | 8.64:1 |
| Olive #a8b58e | Surface #1e1814 | 8.08:1 |
| Olive #a8b58e | Surface subtle #2a211c | 7.25:1 |
| On-accent #1b130f | Accent #e28a63 | 7.02:1 |
| On-accent #1b130f | Accent hover #f0a886 | 9.29:1 |
| On-accent #1b130f | Olive #a8b58e | 8.43:1 |

#### Non-text and decorative pairs

| Pair | Ratio | Note |
|---|---|---|
| Focus #f3b18d on background #15110e | 10.27:1 | Focus ring against the page |
| Focus #f3b18d on surface #1e1814 | 9.60:1 | Focus ring against cards |
| Focus #f3b18d on surface subtle #2a211c | 8.62:1 | Focus ring over a hovered nav item |
| Focus #f3b18d on accent #e28a63 | 1.43:1 | Not used adjacently; the 2px offset draws the ring on the page/surface |
| Border #4a3c32 on background #15110e | 1.77:1 | Decorative hairline only; never text |
| Border #4a3c32 on surface #1e1814 | 1.66:1 | Decorative hairline only; never text |

## Contrast safety margins

The tightest pairing in the current palette is **`--color-accent` on `--color-surface-subtle` (light mode) at 5.03:1**. The internal floor is **5:1**, leaving a margin of **0.03** above the floor — **tight**. Any change to `--color-accent` or `--color-surface-subtle` must re-verify this pair before the change is accepted.

## Focus ring contract

- The global focus ring uses **2px width** and **`outline-offset: 2px`** (`--focus-ring-width` and `--focus-ring-offset`).
- No component overrides the global ring; component rules may only refine the radius.
- The ring is tested against the surrounding surface (**7.98:1** for `--color-focus-ring` on `--color-surface-subtle`), not against the element's own background.
- If `outline-offset` is changed to **0**, the focus-vs-accent contrast (**1.59:1**) becomes relevant and would fail WCAG 1.4.11 Non-text Contrast.

## Final contrast (Step 9)

Static measurements from the current sRGB token values using the WCAG relative-luminance formula, rounded to two decimals. Both light and dark modes are listed. No browser or rendered verification was available.

### Current text pairs

| Use | Foreground / background | Light | Dark |
|---|---|---:|---:|
| Body copy, hero h1, section copy | `--color-on-surface` / `--color-background` | 15.56:1 | 16.05:1 |
| Hero eyebrow and accent text on the page | `--color-accent` / `--color-background` | 5.51:1 | 7.20:1 |
| Hero lede and section lede | `--color-muted` / `--color-background` | 6.05:1 | 9.75:1 |
| Header brand/nav, footer brand, menu title, secondary button text, hours value, input text | `--color-on-surface` / `--color-surface` | 16.50:1 | 15.01:1 |
| Brand status, menu notes, footer note | `--color-muted` / `--color-surface` | 6.41:1 | 9.12:1 |
| Nav hover | `--color-accent-strong` / `--color-surface-subtle` | 7.98:1 | 7.99:1 |
| Brand hover and menu price | `--color-accent-strong` / `--color-surface` | 9.28:1 | 8.91:1 |
| Primary button | `--color-on-accent` / `--color-accent` | 5.84:1 | 7.02:1 |
| Primary button hover | `--color-on-accent` / `--color-accent-strong` | 9.28:1 | 9.29:1 |
| Secondary button hover, featured title, form status | `--color-on-surface` / `--color-surface-subtle` | 14.19:1 | 13.47:1 |
| Featured price | `--color-accent-strong` / `--color-surface-subtle` | 7.98:1 | 7.99:1 |
| Featured note, placeholder text, form note | `--color-muted` / `--color-surface-subtle` | 5.52:1 | 8.18:1 |
| Dialog title, labels, field error | `--color-on-surface` / `--color-surface-raised` | 16.50:1 | 13.88:1 |
| Dialog optional label | `--color-muted` / `--color-surface-raised` | 6.41:1 | 8.43:1 |
| Selection | `--color-on-accent` / `--color-accent` | 5.84:1 | 7.02:1 |

All current text pairs exceed 4.5:1; all large text exceeds 3:1. The tightest measured text pair is 5.51:1 (light), and the palette's tightest pairing overall remains the 5.03:1 accent-on-subtle border pair below.

### Current non-text and focus pairs

| Use | Pair | Light | Dark |
|---|---|---:|---:|
| Focus ring against page | `--color-focus-ring` / `--color-background` | 8.75:1 | 10.27:1 |
| Focus ring against header/card surface | `--color-focus-ring` / `--color-surface` | 9.28:1 | 9.60:1 |
| Focus ring against dialog surface | `--color-focus-ring` / `--color-surface-raised` | 9.28:1 | 8.88:1 |
| Focus ring against hovered nav/featured surface | `--color-focus-ring` / `--color-surface-subtle` | 7.98:1 | 8.62:1 |
| Input and secondary-button boundary | `--color-on-surface-muted` / `--color-surface` | 6.41:1 | 9.12:1 |
| Invalid input boundary | `--color-accent-strong` / `--color-surface` | 9.28:1 | 8.91:1 |
| Featured card border | `--color-accent` / `--color-surface-subtle` | 5.03:1 | 6.04:1 |
| Focus ring vs accent fill (not adjacent; 2px offset gap) | `--color-focus-ring` / `--color-accent` | 1.59:1 | 1.43:1 |
| Decorative hairline on page | `--color-line` / `--color-background` | 1.28:1 | 1.77:1 |
| Decorative hairline on surface | `--color-line` / `--color-surface` | 1.35:1 | 1.66:1 |
| Decorative hairline on subtle surface | `--color-line` / `--color-surface-subtle` | 1.16:1 | 1.49:1 |

The focus ring is 2 CSS px thick with a 2px offset; its minimum adjacent contrast is 7.98:1 light and 8.62:1 dark. Control boundaries that identify inputs and secondary buttons are 6.41:1 or better. Decorative hairlines are not UI boundaries, are never the sole indicator of state, and are exempt from the 3:1 non-text requirement.

WCAG numbering note: 2.4.11 is **Focus Not Obscured (Minimum)** and 2.4.12 is **Focus Not Obscured (Enhanced, AAA)**; **Focus Appearance** is 2.4.13 (AAA). The focus-appearance check is recorded here as a quality target, not as an AA conformance claim.

## 10. Assumptions and open items

- No existing brand colours, logo, fonts, or imagery were present in the project, so the palette and type stacks above are proposals derived only from the stated direction.
- No business facts (history, sourcing, hours, prices, awards) are defined here; content must come from the user.
- No web fonts, frameworks, or packages were added. Only system font stacks are specified.
- tokens.css is linked from index.html together with typography.css and site.css. Linking the token file does not change layout by itself; all page styles read their values from it.
- The contrast table covers every foreground/background combination defined in this brief. Any later token change requires a fresh check.

- The dark palette is a derived companion to the approved light palette; no dark-mode brand assets or photography exist in the project.
- Safari 17.4, Chrome 120, and Edge 120 are supported through the `light-dark()` fallback even where that function is unavailable; the fallback is a compatibility path, not a second design.
- No browser or layout engine was available in the Step 9 environment, so rendered light/dark, focus, reflow, keyboard, and assistive-technology checks remain pending.
- The `sitemap.xml` location contains a `[to confirm]` placeholder, and `robots.txt` uses the site-relative placeholder `/sitemap.xml`; both must become absolute production URLs before launch.
- No hero image exists in the Step 3 markup, so no image preload was added; add one only after a verified hero asset and URL exist.
