---
name: Md. Sabbir Hossen — Developer Portfolio
description: Navy bands, large plain headings, short ruled lists and one yellow button.
colors:
  navy: '#1b1c57'
  on-navy: '#d5d6f0'
  navy-line: '#7477b8'
  cta: '#ffc629'
  cta-hover: '#ffd75e'
  cta-ink: '#14153a'
  indigo: '#5a5dc9'
  indigo-light: '#a9acf0'
  indigo-dark: '#3b3ea8'
  day-page: '#ffffff'
  day-mist: '#f1f2f8'
  day-line: '#d9dbe6'
  night-page: '#0d0e24'
  night-mist: '#1a1c3d'
  night-line: '#2e3159'
  ink-primary-day: '#14153a'
  ink-secondary-day: '#35385a'
  ink-muted-day: '#50536b'
  ink-primary-night: '#f4f5fb'
  ink-secondary-night: '#d3d5e6'
  ink-muted-night: '#b4b7d0'
typography:
  headline:
    fontFamily: 'Anek Latin, Anek Bangla, Noto Kufi Arabic, sans-serif'
    fontSize: 'clamp(3.25rem, 7.2vw, 6.75rem)'
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: '-0.02em'
  contact:
    fontSize: 'clamp(2.75rem, 6vw, 5.5rem)'
    fontWeight: 750
  section:
    fontSize: 'clamp(2.375rem, 4.6vw, 4rem)'
    fontWeight: 750
  item:
    fontSize: '2rem'
    fontWeight: 700
  row:
    fontSize: '1.5rem'
    fontWeight: 700
  reading:
    fontSize: 'clamp(1.25rem, 1.8vw, 1.5rem)'
    fontWeight: 400
  small:
    fontSize: '1.125rem'
    fontWeight: 400
rounded:
  xs: '0.5rem'
  sm: '0.75rem'
spacing:
  page-gutter: 'clamp(1.25rem, 5vw, 5rem)'
  page-max: '90rem'
  band-block: 'clamp(4.5rem, 9vw, 8rem)'
components:
  button-cta:
    backgroundColor: '{colors.cta}'
    textColor: '{colors.cta-ink}'
    rounded: '{rounded.xs}'
    height: '64px'
  button-light:
    backgroundColor: '#ffffff'
    textColor: '{colors.navy}'
    rounded: '{rounded.xs}'
  button-primary:
    backgroundColor: '{colors.indigo-dark}'
    textColor: '#ffffff'
    rounded: '{rounded.xs}'
---

# Design System: Md. Sabbir Hossen — Developer Portfolio

## Overview

The site should be understood in seconds. Each page opens with a navy band and one very large heading. Below it are short lists separated by thin lines. The one yellow thing on the screen is the button that sends a message.

It replaced an earlier look with glass cards, badges, icons and small text. Do not bring those back.

The values above describe `src/index.css`, which is the source of truth.

## Colour

- **Navy** (`on-navy`): the header, page openings, contact band and footer. It is the same in both themes. Supporting text on it uses `text-on-navy`; lines use `border-navy-line`.
- **Yellow** (`cta`): messaging Sabbir, and nothing else.
- **Indigo** (`accent-primary-dark`): other filled buttons and selected options.
- **Page and mist** (`bg-background`, `bg-mist`): the two quiet surfaces that sections alternate between.
- **Lines** (`border-line`): the only decoration lists need.
- **Text:** `text-primary`, `text-secondary` and `text-muted` follow the theme. Do not use them on navy, where they override the white text.

**The Yellow Rule.** If a yellow button does not start a message, it is the wrong colour.

## Typography

One family per script: Anek Latin, Anek Bangla and Noto Kufi Arabic. The browser picks by letter. Caveat is loaded only for the letters in the hero signature.

Use the `Typography` variants, largest to smallest: `headline` (homepage hero), `contact` (page headings and the closing question), `section`, `item`, `row`. Running text uses `text-reading`, `text-xl` or `text-lg`.

**The 18px Rule.** Nothing a visitor needs to read is under 18px (`text-lg`). The ring of text in the hero stamp is decoration.

**The Script Rule.** No uppercase or letter-spacing on Arabic or Bengali. Both scripts need taller lines, which `index.css` sets.

## Layout

- `wide-shell` sets the page width and side padding. `band` sets the space above and below a section.
- Text starts at the reading edge; it is not centred.
- On wide screens a section title sits beside its content. On phones it sits above.
- Use logical classes (`ps-`, `me-`, `text-start`) so Arabic mirrors by itself.
- The hero portrait is the exception. It stays on the left in every language because he looks to the right, towards the headline.
- Header links show from `md`. The language and theme pickers show from `lg`; below that they are in the menu.

## Components

- **Button:** `cta` for messaging, `light` for other main actions on navy, `primary` elsewhere. Secondary actions are underlined `text-link`s, not more buttons.
- **PageHeader, PageSection, ContactBand:** the opening, middle and end of every inner page.
- **RuledRow:** a dated or labelled line in a list.
- **Disclosure:** hides long detail until someone asks for it.
- **OptionButton / ChoiceButton:** pick one of a few options, on a page surface or on navy.
- **ProjectTile, ProjectScreenshot:** a project with a real screenshot that follows the theme.
- **SiteMenu, GuidePanel:** native dialogs that slide in from the end edge.
- **HeroPortrait:** black and white cutout inside a thin ring.

## Logo

An angular S between two brackets, `<S>`. Every angle is 90 or 45 degrees, like the star in the profile banners. The masters and their source are in `brand/logo/`; run `build.mjs` to redraw them and `export.mjs` to write the icons and share image into `public/`.

- **On navy or dark:** white S, light indigo brackets. **On white:** navy S, indigo brackets. Never yellow, gradients or an outline.
- **Under 48px wide:** the heavier small drawing (`Logo` component, `mark-small.svg`).
- **Browser tab:** the S alone on indigo. The brackets blur at 16px.
- It reads left to right in every language, so never flip it for Arabic.
- **Header:** the mark shows from 390px. Below that the name and the button need the room.

## Motion

Motion is short and happens once, using `src/lib/motion.js`. Every animation respects `prefers-reduced-motion`. Nothing loops or floats.

**The loader** is the logo: the brackets open once, then the S fills from left to right as the page loads. It waits near 90% until the page is ready, and never shows for loads under 0.2 seconds. It lives in `index.html` and is driven by `src/lib/pageLoader.js`. Wrap every lazy page in `loadPage`.

## Words

- Say the fact and stop. Put detail in a case study or a Disclosure.
- Write as Sabbir, in the first person.
- Every line exists in English, Arabic and Bengali, in `src/i18n/locales` or in the `i18n` field of a data entry.

## Before calling it done

- Check light and dark themes, Arabic (right to left) and Bengali.
- Check widths of 320, 390, 768 and 1440 pixels.
- Check that there is one clear main action on the screen.
