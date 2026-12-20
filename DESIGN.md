---
name: Md. Sabbir Hossen — Developer Portfolio
description: A calm, after-dark workshop where verified full-stack work sits on frosted glass.
colors:
  workshop-indigo: "#6366f1"
  workshop-indigo-light: "#818cf8"
  workshop-indigo-deep: "#4f46e5"
  signal-cyan: "#06b6d4"
  signal-cyan-light: "#22d3ee"
  signal-cyan-deep: "#0891b2"
  signal-cyan-ink: "#0e7490"
  verified-green: "#10b981"
  caution-amber: "#f59e0b"
  fault-red: "#ef4444"
  night-bg: "#0b0f19"
  night-surface: "#111827"
  night-card: "#151b2d"
  night-card-hover: "#1a2238"
  night-border: "#1e293b"
  night-border-hover: "#334155"
  day-bg: "#f1f4f9"
  day-surface: "#ffffff"
  day-card-hover: "#f8fafc"
  day-border: "#cbd5e1"
  day-border-hover: "#94a3b8"
  ink-primary-night: "#f8fafc"
  ink-secondary-night: "#cbd5e1"
  ink-muted-night: "#94a3b8"
  ink-primary-day: "#0f172a"
  ink-secondary-day: "#334155"
  ink-muted-day: "#64748b"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Space Grotesk, Plus Jakarta Sans, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
  lead:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.02em"
  eyebrow:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.35em"
  mono:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  full: "9999px"
spacing:
  page-gutter: "1.5rem"
  page-max: "80rem"
  section-block: "clamp(3rem, 5vw, 4.5rem)"
  heading-gap: "0.75rem"
  heading-to-content: "3rem"
  card-padding: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.workshop-indigo}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.workshop-indigo-deep}"
  button-secondary:
    backgroundColor: "{colors.signal-cyan}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
    height: "42px"
  button-secondary-hover:
    backgroundColor: "{colors.signal-cyan-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary-night}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
    height: "42px"
  card:
    backgroundColor: "{colors.night-card}"
    rounded: "{rounded.md}"
    padding: "{spacing.card-padding}"
  badge-primary:
    backgroundColor: "rgba(99, 102, 241, 0.10)"
    textColor: "{colors.workshop-indigo}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  input:
    backgroundColor: "rgba(17, 24, 39, 0.7)"
    textColor: "{colors.ink-primary-night}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
---

# Design System: Md. Sabbir Hossen — Developer Portfolio

## Overview

**Creative North Star: "The Night Workshop"**

A calm, lit workspace after dark. The room is deep navy (night-bg #0b0f19). Two faint pools of light, indigo from the top left and cyan from the top right, show where the work is. The work itself (shipped apps, case studies, credentials) sits on frosted-glass benches lifted just off the floor. Nothing shouts. The visitor should feel they have walked into a working studio, not a showroom: the tools are put away, the evidence is on the table, and the person who built it is one message away.

Light mode is the same workshop in daylight. Navy becomes a cool paper grey (day-bg #f1f4f9), the glass turns to clean white cards with barely any shadow, and the accents darken (indigo to #4338ca, cyan to #0e7490) so they keep their contrast. Both themes are equal citizens, and so are all three scripts: Arabic and Bengali take over the type without the layout losing its calm.

The system rejects four things. **Generic template look:** a theme that could belong to any developer. **Neon and heavy glow:** cyberpunk excess and gradient text everywhere. **Corporate stiffness:** a cold, plain feel with no personality. **Busy motion:** things that float or bounce all the time and get in the way of reading.

**Key Characteristics:**
- Deep navy room with two faint corner light pools (indigo top left, cyan top right), fixed to the viewport.
- Frosted glass panels (16px blur, 180% saturation) with hairline white borders at 5–6% opacity.
- Indigo is the action color; cyan is the signal color for eyebrows, highlights and secondary emphasis.
- Generous, soft corners (12–16px on controls and cards, full pills on badges).
- One easing curve, snappy and smooth (cubic-bezier(0.16, 1, 0.3, 1)), on every transition.

## Colors

A cool, low-light navy base carrying two restrained accents, indigo for action and cyan for signal, plus three functional status colors.

### Primary
- **Workshop Indigo** (#6366f1): the action color. Primary buttons, focus rings, card hover borders, links, the selection highlight, and the indigo light pool in the background. Light (#818cf8) is for text on dark surfaces where more contrast is needed. Deep (#4f46e5) is the hover and active state; in light mode #4338ca stands in wherever indigo is used as text.

### Secondary
- **Signal Cyan** (#06b6d4): the signal color. Section eyebrows, required-field asterisks, secondary buttons, and the cyan light pool. In light mode it always becomes Signal Cyan Ink (#0e7490), because the bright cyan fails contrast on white.

### Tertiary (status)
- **Verified Green** (#10b981): success, live and "available" states.
- **Caution Amber** (#f59e0b): in-progress and warning states.
- **Fault Red** (#ef4444): form errors and destructive actions only.

### Neutral
- **Night Background** (#0b0f19): the room. Body background in dark mode.
- **Night Surface / Card / Card Hover** (#111827 / #151b2d / #1a2238): three tonal steps up from the floor. Dropdowns, then cards, then hovered cards.
- **Night Border / Border Hover** (#1e293b / #334155): structural dividers. Card edges use translucent white instead (6% at rest, 12% on hover).
- **Day Background** (#f1f4f9) and **Day Surface** (#ffffff): the daylight equivalents. Day borders are slate (#cbd5e1 at 70–75%).
- **Ink, night** (#f8fafc primary, #cbd5e1 secondary, #94a3b8 muted) and **Ink, day** (#0f172a, #334155, #64748b). Always applied through the `text-primary`, `text-secondary` and `text-muted` utilities, never directly.

### Named Rules
**The Two Lights Rule.** Only indigo and cyan may carry brand color. A new accent hue needs a functional reason (status), never a decorative one.

**The Daylight Ink Rule.** Any accent used as text in light mode switches to its ink variant (#4338ca indigo, #0e7490 cyan). Test: no accent text sits below 4.5:1 on day-bg.

## Typography

**Body font:** Plus Jakarta Sans (with system-ui and -apple-system fallbacks). A warm, open geometric sans that keeps long case-study copy friendly rather than corporate.
**Display font:** Space Grotesk (falling back to Plus Jakarta Sans). Used for section headlines (h2) through `font-display`; its slightly technical letterforms say "engineer" without becoming monospace.
**Mono font:** JetBrains Mono, for code, API endpoints and technical identifiers.
**Script fonts:** Noto Sans Arabic replaces the whole stack when `lang="ar"` or `dir="rtl"`; Hind Siliguri replaces it when `lang="bn"`.

### Hierarchy
- **Display** (800, 2.25rem → 3rem → 3.75rem across breakpoints, tight tracking, solid primary ink): page h1 and hero name only. Weight and size carry it; never a gradient.
- **Headline** (Space Grotesk 700, its heaviest loaded weight; clamp(2rem, 4vw, 3.5rem), line-height 1.05, -0.04em): section titles through `SectionWrapper`, always balanced (`text-wrap: balance`).
- **Title** (600, 1.25rem → 1.5rem): card and sub-section headings (h3), stepping down through h4 and h5 in 0.125rem increments.
- **Lead** (400, 1.125rem → 1.25rem, relaxed leading): section descriptions, capped by the 42rem heading column.
- **Body** (400, 1rem at every breakpoint, line-height 1.625, `text-wrap: pretty`): running text in secondary ink.
- **Label** (600, 0.75rem, +0.02em): badges, captions, metadata. 0.75rem (12px) is the floor: no text is set smaller.
- **Eyebrow** (600, 0.75rem, uppercase, +0.35em, cyan): the single line above every section title.

### Named Rules
**The Script Parity Rule.** Never set Latin-only tracking, uppercase or letter-spacing that would break Arabic or Bengali. Eyebrow tracking and uppercase are fine in Latin scripts but must not be forced on Arabic or Bengali glyphs. `index.css` enforces this: letter-spacing is reset to 0 under `html[lang='ar']` and `html[lang='bn']`.

**The 12px Floor Rule.** No text is smaller than 0.75rem (12px, `text-xs`). Arbitrary sizes like `text-[10px]` or `text-[11px]` are not part of the scale; Bengali and Arabic glyphs become illegible below it.

## Layout

- **Page container:** `page-shell`, width min(100%, 80rem), centred, 1.5rem side padding.
- **Section rhythm:** `section-shell` gives clamp(3rem, 5vw, 4.5rem) above and below each section, with a 5rem scroll margin to clear the fixed header.
- **Section heading:** a centred grid, max 42rem wide, 0.75rem gap (eyebrow → title → lead), then 3rem before content.
- **Breakpoints:** Tailwind defaults (sm 640px, md 768px, lg 1024px, xl 1280px). Type steps up at sm and md.
- **Density:** comfortable. Cards pad at 1.5rem; grids gap at 1.5rem (gap-6) as the default rhythm.
- **Direction:** layouts use logical properties so RTL mirrors cleanly; directional icons opt in to `.rtl-flip`.

## Elevation & Depth

Layered glass. In dark mode, depth comes from translucency, a backdrop blur, and one wide, soft ambient shadow. In light mode, cards sit almost flat with a whisper of shadow. Hover lifts a card by 4px and lights its border indigo, never with a stronger shadow.

**Shadow Vocabulary**
- **Ambient Soft** (`0 18px 60px rgba(15, 23, 42, 0.16)`): every `.surface` card in dark mode.
- **Daylight Rest** (`0 1px 3px 0 rgba(15,23,42,0.03), 0 4px 14px -2px rgba(15,23,42,0.04)`): `.surface` cards in light mode.
- **Menu Float** (`0 20px 25px -5px rgba(0,0,0,0.6), 0 8px 10px -6px rgba(0,0,0,0.6)`): dropdowns and other floating layers in dark mode (opacities 0.10/0.05 in light mode).
- **Accent Lift** (`shadow-lg` tinted indigo or cyan at 20%, 30% on hover): filled buttons only.
- **Glow** (`0 0 20px rgba(99,102,241,0.15), 0 0 60px rgba(99,102,241,0.05)`): `.glow-primary` and `.glow-secondary`; reserved for one focal element per view.

### Named Rules
**The Lift, Don't Light Rule.** A hover state moves a surface (−4px) and recolors its border; it never adds a stronger glow. Glows are reserved for a single focal element per view.

**The Frosted Glass Rule.** Glass (`.glass`: 60% night card, 16px blur, 180% saturation, 5% white border) is for surfaces that float over moving content, such as the header, modals and the chat window. Content cards use `.surface`.

## Shapes

Soft and friendly, never sharp. Controls and inputs use 0.75rem (12px) corners; cards use 1rem (16px); large hero panels and modals go to 1.5–2rem. Badges, status dots and avatar chips are full pills. Borders are always 1px hairlines: translucent white in dark mode, slate in light mode. `.gradient-border` (an indigo-to-cyan 1px mask border) is the only gradient edge and marks featured items.

## Components

### Buttons
Confident and tactile. They lift slightly toward the cursor.
- **Shape:** 12px corners, semibold, icon gap 0.5rem. Sizes: sm 36px tall (0.75rem text), md 42px (0.875rem), lg 48px (1rem), icon 40×40.
- **Primary:** Workshop Indigo fill, white text, indigo-tinted shadow. Hover: lifts 2px, deepens to #4f46e5, shadow strengthens. Active: returns to rest.
- **Secondary:** the same, in Signal Cyan.
- **Outline:** hairline border, secondary ink. Hover: indigo border at 50%, a 5% indigo wash, indigo text.
- **Ghost:** text only, with the outline hover wash.
- **Danger:** Fault Red fill; destructive actions only.
- **Focus:** 2px indigo ring with a 2px offset in the theme's background color. **Disabled/loading:** 50% opacity, an inline spinner and `aria-busy`.

### Badges
Quiet labels, not buttons.
- Full pill, 2px × 10px padding, 0.75rem semibold label type. Tinted variants are a 10% fill, a 25% border and full-strength text (primary, secondary, success, warning, info); neutral uses the hairline border on a 70% surface. A `dot` presentation adds a 6px current-color dot for live states.

### Cards
The workbench. Every piece of evidence sits on one.
- 16px corners, 1.5rem padding, `.surface` by default, `.glass` on request. Hover (`.surface-hover`): lifts 4px with an indigo border over 0.25s.
- Optional **spotlight:** a 450px radial indigo wash that follows the cursor (12% in dark mode, 5% in light), disabled on touch devices.
- Optional **gradient border** for featured items.

### Inputs
Calm wells.
- 12px corners, 12px × 16px padding, hairline border on a 70% surface, primary ink. Focus: indigo border plus a 2px indigo ring at 20%. Error: Fault Red border at 60%, a red ring, and a red message linked by `aria-describedby`. A required field shows a cyan asterisk.

### Section Header (signature)
Every homepage section opens the same way: a cyan eyebrow, a Space Grotesk headline, and a muted lead, centred in a 42rem column, fading up 24px over 0.6s when it enters view (instant under reduced motion).

### Technology Icon Button (signature)
A 40px square, 12px-corner icon tile. On hover or focus it lifts 2px, takes on the technology's own brand color (`--brand-color`), and shows a dark tooltip that scales in over 0.2s.

## Do's and Don'ts

### Do:
- **Do** use the semantic utilities (`text-primary`, `text-secondary`, `text-muted`, `surface`, `glass`, `border-default`) so dark and light themes stay correct.
- **Do** reach for the shared primitives first: `Typography`, `Button`, `Card`, `Badge`, `Input`, `SectionWrapper`.
- **Do** use the shared easing curve (cubic-bezier(0.16, 1, 0.3, 1)) and the motion tokens in `src/lib/motion.js` (fast 0.2s, normal 0.35s, medium 0.5s, slow 0.7s).
- **Do** gate every entrance animation with `useReducedMotion`, as `SectionWrapper` does.
- **Do** switch accent text to its daylight ink (#4338ca, #0e7490) in light mode.
- **Do** test every new surface in Arabic RTL and in Bengali before calling it done.
- **Do** keep text at 12px (`text-xs`) or larger, and body copy at 16px (`text-base`) on every screen size.

### Don't:
- **Don't** use gradient text. The `.gradient-text` utility has been removed; headings and metrics use solid ink, with weight and size for emphasis.
- **Don't** stack glows, neon outlines or multiple light effects on one view (neon excess is a confirmed anti-reference).
- **Don't** add looping ambient motion (`animate-float`, shimmer loops) to content; motion should play once on entrance or answer an interaction.
- **Don't** use hardcoded hex colors or `dark:`-only styling in components when a semantic token exists.
- **Don't** fall back on the generic template pattern (hero, three identical icon cards, CTA) when the real evidence (screenshots, case studies, credential IDs) can lead instead.
- **Don't** make it cold or corporate: keep the soft corners, warm sans and calm lighting that make the workshop feel inhabited.
