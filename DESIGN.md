---
name: Karim Ben Boubaker, personal website
description: A quiet reading site. Navy ink on white, one blue, one news typeface, rows instead of cards.
colors:
  page: "#ffffff"
  surface: "#f3f5f9"
  ink: "#16213a"
  body: "#35415a"
  muted: "#5a667e"
  line: "#dce1ea"
  line-strong: "#7c879d"
  accent: "#1f4db8"
  accent-hover: "#163a8f"
  button: "#16213a"
  button-hover: "#2a3a60"
  on-button: "#ffffff"
  dark-page: "#121a2b"
  dark-surface: "#1b253a"
  dark-ink: "#eef2f9"
  dark-body: "#c9d1e0"
  dark-muted: "#9ba7bd"
  dark-line: "#2b3750"
  dark-line-strong: "#6f7d97"
  dark-accent: "#9db9ff"
  dark-accent-hover: "#c4d5ff"
  dark-button: "#eef2f9"
  dark-button-hover: "#cfd8e8"
  dark-on-button: "#121a2b"
typography:
  hero:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.5rem + 2.75vw, 3.25rem)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  section-title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  row-title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 650
    lineHeight: 1.35
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  article-body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  detail:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  control:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  caption:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  tool-label:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
  article-heading-1:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 650
  article-heading-3:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 650
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.875rem"
    lineHeight: 1.6
rounded:
  base: "8px"
  focus: "4px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "72px"
  "9": "104px"
components:
  button-primary:
    backgroundColor: "{colors.button}"
    textColor: "{colors.on-button}"
    rounded: "{rounded.base}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.button-hover}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0 20px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
---

## Overview

The site exists to be read. Visitors are mostly engineers who came for an article, so text, dates and titles do the work and nothing competes with them. The palette comes from the portrait: the navy of the shirt for text and buttons, a clear blue for links, white around it.

- Flat pages: no cards, shadows, gradients, textures or background effects.
- Lists are rows separated by one thin line, with dates in a shared left column.
- Light and dark versions follow the visitor's system setting. Both are equal; check every change in both.

Tokens live in `src/index.css` as custom properties with the same names (`--ink`, `--space-5`). Change them there and here together.

## Colors

- **Ink** is for headings, names and the main button. **Body** is running text. **Muted** is for dates, places, tags and captions.
- **Accent** is the only color, and it means "you can follow this": links, the current-page marker, focus outlines, the reading progress line.
- **Surface** is a light tint for code, quotes and the hover state of the secondary button.
- **Line** separates rows. **Line strong** outlines the secondary button, where the outline has to be visible on its own (3:1).
- The `dark-*` values replace their light counterparts under `prefers-color-scheme: dark`.
- Text is at least 4.5:1 on its background in both versions.

Code highlighting has its own six colors (`--code-keyword`, `--code-string`, `--code-number`, `--code-name`, `--code-builtin`, `--code-comment`), each at least 4.5:1 on Surface. They are used nowhere else.

## Typography

One family, [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), a typeface made for reading news on screens. It is self-hosted from `src/assets/fonts/` under the SIL Open Font License. Code uses the system monospace font, and monospace is used for code only.

- Hierarchy comes from size and weight: 650 for headings, 400 for text, 600 for buttons and the current page.
- Headings are written in sentence case with no small label above them and no numbers beside them.
- Text lines stop at 38rem (`--measure`); articles at 680px.

## Layout

- Every page is 960px wide, articles 680px, with 20px side margins. The header and footer always use 960px, so the menu never moves.
- Rows share a 176px date column (`--date-column`) on Home, Experience and Blog, so their text lines up from page to page.
- Sections on Home are 104px apart; rows have 24px (Home), 32px (Blog) or 48px (Projects, Experience) of space above and below.
- Breakpoints: at 860px pictures get narrower; at 640px everything becomes one column, the name leaves the header, and article covers are hidden in lists.

**Home** answers three questions in order: who this is (intro), what they write (three latest articles), and whether to believe them (roles with one result each, then projects). Contact closes the page.

## Elevation & Depth

There is none. The header is an opaque bar with a line below it. The full-screen image viewer covers the page with the page color.

## Shapes

One radius, 8px, for buttons, pictures, code and quotes. Focus outlines on text links use 4px. Nothing is a pill or a circle.

## Components

- **Header:** name on the left, four text links on the right. The current page is ink, semibold and underlined in accent.
- **Main button:** one per page. On Home it is "Read my articles".
- **Secondary button:** outlined, beside the main one.
- **Text link:** underlined accent. Links that open a new tab use `ExternalLink`, which adds an arrow and says so to screen readers.
- **Row** (`ArticleList`, `RoleRow`): the whole row is one link. On hover the title turns accent and is underlined.
- **Tags:** muted text separated by space (`--space-4`), with no dots or other characters between items.
- **Technologies:** "Built with", then monochrome 15px icons with their names.
- **Article page:** back link, title, date with "Copy as Markdown", summary, optional cover, then the text. Quotes sit on Surface. Code has a language label and a copy button. Wide tables, code and formulas scroll inside their own box.
- **Focus:** a 2px accent outline, 3px away, on everything focusable. Never clip it with `overflow: hidden`.
- **Touch:** controls are at least 44px high on touch screens and at least 24px with a mouse.
- **Motion:** see below.

## Motion

Motion lives in `src/styles/motion.css`, on the timing scale of [transitions.dev](https://transitions.dev) and adapted from its "Texts reveal", "Learn more hover" and "Button press and hover" recipes. The page is complete without it, and `prefers-reduced-motion` turns off all movement except the reading progress line, which mirrors scrolling.

- **Opening Home:** the portrait and the lines under the headline rise 12px out of a slight blur, 80ms apart, 500ms each. The headline is there from the first paint.
- **Rows** (articles, roles, projects): those below the fold rise in once, the first time they are scrolled to. `use-scroll-reveal.js` hides a row only while it is off screen, so nothing flashes and nothing stays hidden without JavaScript or in print. A new kind of row has to be added to its selector.
- **Between pages:** the old page fades out and the new one rises 8px in 250ms. Matching pictures carry over and the menu marker slides.
- **Hover:** a linked picture grows 3% inside its `.picture-frame`, arrows nudge 2 to 3px, colors change in 150ms. Buttons dip to 97% while pressed.
- One easing curve, `--ease-smooth-out`. No bounce and no loops.

## Do's and Don'ts

### Do

- Show the result in one line and link to the page with the details.
- Use the existing tokens and rows before adding a new pattern.
- Check light, dark, desktop and phone for every change.

### Don't

- Don't add a second accent color.
- Don't put text in cards, or tags in pills.
- Don't add background effects, cursor effects, looping animations, or movement tied to the scroll position (the reading progress line is the one exception).
- Don't add labels above headings or numbered sections.
- Don't use text characters such as arrows as icons; draw them as SVG.
