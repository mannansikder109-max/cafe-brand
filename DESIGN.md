# Bloom Cafe Brand — Design Brief

**Direction:** Expressive warm modernism — editorial typography, a restrained accent colour, tactile café imagery, clean composition, and subtle motion.

**Scope of this document:** design intent and one source of design values. The Step 3 page consumes these tokens; no page-layout decisions beyond the header and hero are defined here.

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
| --color-accent | #b04a2a | oklch(53.79% 0.1412 37.69) | Terracotta: primary accent, links, primary actions |
| --color-accent-strong | #7a2e14 | oklch(40.66% 0.1127 38.40) | Hover/pressed accent, focus ring |
| --color-olive | #566345 | oklch(48.00% 0.0488 127.18) | Olive: secondary accent, tags, categories |
| --color-on-accent | #fffdfa | oklch(99.47% 0.0045 78.30) | Text on accent and olive fills |
| --color-focus | #7a2e14 | oklch(40.66% 0.1127 38.40) | Focus ring |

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

- **Mobile (base, under 480px):** single column; page gutters from --gutter; display type at the low end of its clamp; navigation collapses to a simple menu button with a full-width panel; cards stack with --space-5 gaps; images are full-width within the gutter.
- **Large mobile / small tablet (480–767px):** same single column; increase section spacing; allow two small tags per row; keep body measure under 72 characters.
- **Tablet (768–1023px):** two-column grids for cards and image/text pairs; navigation may become a horizontal row if it fits; hero may place text beside a 4:5 image; section spacing reaches the middle of --space-section.
- **Desktop (1024–1279px):** 12-column grid inside --content-max; asymmetric editorial splits (for example 7/5 or 8/4); sticky header allowed; hero display type at the high end of its clamp.
- **Wide desktop (1280px and up):** keep the same content widths and increase outer whitespace only; do not stretch body text or add extra columns. No layout changes that depend on hover.
- **Across all sizes:** content order stays the same as the DOM order; tap targets are at least 44×44px; focus states remain visible; no horizontal scrolling at 320px width.

## 9. Contrast record

Ratios are calculated from the sRGB hex values using the WCAG relative-luminance formula; the oklch values are perceptual representations of the same colours. Ratios are rounded to two decimals and recorded for design review. **This document makes no WCAG conformance claim**; verify colours in context and re-check if any token changes.

### Text on backgrounds

| Foreground | Background | Ratio |
|---|---|---|
| Ink #241c17 | Background #faf6f0 | 15.56:1 |
| Ink #241c17 | Surface #fffdfa | 16.50:1 |
| Ink #241c17 | Surface muted #f3ebe2 | 14.19:1 |
| Muted #6a5b50 | Background #faf6f0 | 6.05:1 |
| Muted #6a5b50 | Surface #fffdfa | 6.41:1 |
| Muted #6a5b50 | Surface muted #f3ebe2 | 5.52:1 |
| Accent #b04a2a | Background #faf6f0 | 5.05:1 |
| Accent #b04a2a | Surface #fffdfa | 5.36:1 |
| Accent #b04a2a | Surface muted #f3ebe2 | 4.61:1 |
| Accent strong #7a2e14 | Background #faf6f0 | 8.75:1 |
| Accent strong #7a2e14 | Surface #fffdfa | 9.28:1 |
| Accent strong #7a2e14 | Surface muted #f3ebe2 | 7.98:1 |
| Olive #566345 | Background #faf6f0 | 5.97:1 |
| Olive #566345 | Surface #fffdfa | 6.33:1 |
| Olive #566345 | Surface muted #f3ebe2 | 5.45:1 |
| On-accent #fffdfa | Accent #b04a2a | 5.36:1 |
| On-accent #fffdfa | Accent strong #7a2e14 | 9.28:1 |
| On-accent #fffdfa | Olive #566345 | 6.33:1 |

### Non-text and decorative pairs

| Pair | Ratio | Note |
|---|---|---|
| Focus #7a2e14 on background #faf6f0 | 8.75:1 | Focus ring against the page |
| Focus #7a2e14 on surface #fffdfa | 9.28:1 | Focus ring against cards |
| Focus #7a2e14 on surface muted #f3ebe2 | 7.98:1 | Focus ring over a hovered nav item |
| Focus #7a2e14 on accent #b04a2a | 1.73:1 | Not used adjacently; rings sit in the page-background gap created by the offset |
| Line #e6dacd on background #faf6f0 | 1.28:1 | Decorative hairline only; never text |
| Line #e6dacd on surface #fffdfa | 1.35:1 | Decorative hairline only; never text |

## 10. Assumptions and open items

- No existing brand colours, logo, fonts, or imagery were present in the project, so the palette and type stacks above are proposals derived only from the stated direction.
- No business facts (history, sourcing, hours, prices, awards) are defined here; content must come from the user.
- No web fonts, frameworks, or packages were added. Only system font stacks are specified.
- tokens.css is linked from index.html together with typography.css and site.css. Linking the token file does not change layout by itself; all page styles read their values from it.
- The contrast table covers every foreground/background combination defined in this brief. Any later token change requires a fresh check.
