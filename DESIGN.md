---
name: Karim Ben Boubaker, personal website
description: One oil painting and blue survey lines. Navy ink on white, one blue, no boxes.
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
  pen: "#1f4db8"
  button: "#16213a"
  button-hover: "#2a3a60"
  on-button: "#ffffff"
  on-painting: "#ffffff"
  pen-on-rock: "#9db9ff"
typography:
  hero:
    fontFamily: "Cardo, Georgia, serif"
    fontSize: "min(3.9cqw, 11.5vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.018em"
  page-title:
    fontFamily: "Cardo, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.9vw, 3.375rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.016em"
  section-title:
    fontFamily: "Cardo, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.35rem + 1.8vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.012em"
  item-title:
    fontFamily: "Cardo, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.1rem + 1.25vw, 1.8125rem)"
    fontWeight: 400
    lineHeight: 1.24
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
    fontFamily: "Cardo, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.25
  article-heading-2:
    fontFamily: "Cardo, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.25
  article-heading-3:
    fontFamily: "Cardo, Georgia, serif"
    fontSize: "1.4375rem"
    fontWeight: 400
    lineHeight: 1.3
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
  section: "clamp(96px, 16vw, 170px)"
components:
  button-primary:
    backgroundColor: "{colors.button}"
    textColor: "{colors.on-button}"
    rounded: "{rounded.base}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.button-hover}"
---

## Overview

One picture carries the site: *Capri* (William Stanley Haseltine, 1869), across the full page width, with the headline on the rock and the survey lines drawn over it. The painting is what the world looks like; the blue lines are how a machine measures it. Everything below it is type on an empty page.

- No cards, boxes, borders, dividers or shadows. Space and alignment group things.
- One painting for the whole site: whole at the top of Home, then twice as a close-up of its brushwork. Every other picture is a blue line drawing.
- Karim's face is not shown anywhere, including the link preview image.
- Light only. There is no dark version, whatever the visitor's system setting.

Tokens live in `src/index.css` as custom properties with the same names (`--ink`, `--space-5`). Change them there and here together.

## Colors

- **Ink** is for headings, names and the main button. **Body** is running text. **Muted** is for dates, places and captions.
- **Accent** means "you can follow this": links, the current-page marker, focus outlines, the reading progress line.
- **Pen** is the blue of every drawing. It equals the accent.
- **Surface** is a light tint for code and quotes in articles. **Line** and **Line strong** are used only inside articles and on tool buttons.
- **On the painting:** white text and a white button on the dark rock, and a white header on a soft navy shade that follows it (`.scene-shade`). Nothing else tints the painting. Lines are pen blue on the sky and `pen-on-rock` on the rock, and faint: about a third of full strength, half for the rock's outline. You should notice the painting first. The upright lines on the left leave the painting at its lower edge and fade out in the white space beside *Things I've written*; they must end before any text they would cross. The two close-ups have lines too, just as faint: edges of rock and water, and contours over open water and sky. Nothing is drawn inside a rock.
- Text is at least 4.5:1 on its background.

Code highlighting has its own six colors (`--code-keyword`, `--code-string`, `--code-number`, `--code-name`, `--code-builtin`, `--code-comment`), each at least 4.5:1 on Surface. They are used nowhere else.

## Typography

Two families, both self-hosted from `src/assets/fonts/` under the SIL Open Font License:

- [Cardo](https://fonts.google.com/specimen/Cardo), a book face cut for scholars, for headings and the email address. Regular weight only; never bold.
- [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), made for reading news on screens, for everything else.

Code uses the system monospace font, and monospace is used for code only.

- Hierarchy comes from size and typeface, not weight.
- Headings are written in sentence case with no small label above them and no numbers beside them.
- Text lines stop at 36rem (`--measure`); articles at 680px.

## Layout

- Text sits in a 960px column (`.wrap`), articles in 680px (`.wrap--article`), with 24px side margins (20px on phones). The header and footer always use 960px, so the menu never moves.
- Drawings may leave the column and run off the page. `#root` clips them, so they never cause sideways scrolling.
- Titles in a list do not line up on one edge: they drift through four indents that repeat (`.article-list` in `home.css`), so a list can grow without a layout change.
- Sections are 96 to 170px apart.
- Breakpoints: 760px (projects and roles use one column), 640px (the name leaves the header).

**The opening** (`PaintedScene.jsx`, `.scene` in `home.css`) starts at the very top of the page, under the header. Lines and headline are placed in the painting's own coordinates, so they keep their place on the rock at any size. The rock stands right of the painting's middle, so the painting is 15% wider than the page and shifted left; that puts the rock and the headline exactly in the middle and cuts off its left edge. When it would get narrower than 1150px it stops shrinking and more of its sides is cut off. Keep the headline to three or four short lines so it stays inside the rock.

**Home** is one page: the opening, *Things I've written* (three latest articles), a close-up of the surf, *Projects*, a close-up of the ship, *Experience*, contact. The menu links jump to these sections. **Blog** is separate, with its own list and article pages.

**Close-ups** (`PaintingDetail.jsx`) run across the full page, 260 to 640px high, with no caption or frame. Use them only between two sections, never next to text, and never more than two.

## Drawings

All drawings are SVG paths in `src/content/survey-paths.js` and `src/content/project-drawings.js`, drawn by `Drawing.jsx`.

- One pen: about 1.25px on screen at every size. Set `--stroke` in drawing units per breakpoint. Do not use `vector-effect` on lines that draw themselves; it breaks the dash animation.
- Weight comes from opacity: main lines at 1, supporting lines between .35 and .7. The lines on the painting and the water lines are fainter.
- **Project drawings** say what the project does: attention arcs, a trace to an incident, answers joined from sources, nearest neighbours, rails, a speech signal, a planned route. A new project needs its own, 600 by 360, open towards the left.
- **Water lines** end every page behind the contact address, barely visible (.28 at most).

## Shapes

One radius, 8px, for buttons, article pictures, code and quotes. Focus outlines on text links use 4px.

## Components

- **Header:** name on the left, four text links on the right, always in view (64px high). On the page it is navy on white and the current page has an accent underline. Over the painting and the close-ups it is white on a navy shade; the change takes 350ms. On Home nothing ends at a line under it: the picture, the page text and the headline fade over about 70 to 130px while `.header-blur` (three stacked blurs in `App.css`) makes them softer towards the top. On Blog, text fades out under its lower edge.
- **Main button:** at most one per page. Home has none, because the menu and *Things I've written* lead to the articles. The 404 page has one.
- **Text link:** underlined accent. Links that open a new tab use `ExternalLink`, which adds an arrow and says so to screen readers.
- **Article link** (`ArticleList`): title, date and, on Blog, the summary are one link. On hover an accent underline draws itself through the title.
- **Project:** drawing on one side, text on the other, alternating. Pictures open full screen from a link ("See the training curve").
- **Role:** dates and place on the left, title, organization and result on the right, the rest behind "What I did".
- **Technologies:** "Built with", then monochrome 15px icons with their names.
- **Lists of facts:** separated by space, with no dots or other characters between items.
- **Article page:** back link, title, date with "Copy as Markdown", summary, optional cover, the text, then the next article. Quotes sit on Surface. Code has a language label and a copy button. Wide tables, code and formulas scroll inside their own box.
- **Footer:** one row of small links (email, profiles, résumé). No page links, since the header is always in view, and the address is not spelled out. The painting is CC0, so it needs no credit on the page; `README.md` names the source.
- **Focus:** a 2px accent outline, 4px away, on everything focusable. Never clip it with `overflow: hidden`.
- **Touch:** controls are at least 44px high on touch screens and at least 24px with a mouse.

## Motion

Motion lives in `src/styles/motion.css`. The idea: **a drawing draws itself once, when it is first seen**, and nothing else moves on its own. On Home, text also comes into focus as it is scrolled to. The page is complete without motion, and `prefers-reduced-motion` turns all of it off except the reading progress line, which mirrors scrolling. The "Texts reveal" and "Button press and hover" recipes and the timing scale come from [transitions.dev](https://transitions.dev).

- **Opening Home:** the headline is there from the first paint, the lines under it settle in 500ms, and contour lines spread slowly from the rock over the painting (2.8s per line, 140ms apart, about 4s in all) and stay. It plays once per visit and again on reload.
- **Close-ups:** each opens from a hairline to its full height while it is scrolled into view, and the picture drifts 8% behind its frame. This follows the scroll position, so it also closes again. Browsers without scroll timelines show it open.
- **Coming into focus:** on Home, every heading, text and link below the opening starts invisible and blurred (14px) at the bottom edge of the window and is sharp 140px higher (15% of the height on small screens); the footer is sharp when the page ends. It follows the scroll position. Anything focused with the keyboard is sharp at once. Without scroll timelines, without motion and in print the text is simply there. Blog and articles have none of this.
- **Lines over the close-ups:** 2.4s per line, 160ms apart, once, starting when the close-up reaches the middle of the window (`data-drawing="late"`).
- **Jumps between sections of Home** scroll smoothly. Arriving from another page goes straight to the section.
- **Drawings:** 1s per line, 45ms apart, `--ease-pen`. Drawings at the top of a page start at once (`data-draw="opening"`). Those further down wait until they are scrolled to; `use-drawings.js` hides them only while they are off screen, so nothing flashes and nothing stays hidden without JavaScript or in print.
- **Between pages:** the old page is gone in 120ms and the new one shows in 260ms, so their texts never overlap. The header stays, its marker slides, and an article's title travels from the list to its page.
- **"What I did":** opens to its real height in 350ms.
- **Hover:** underlines draw themselves, arrows nudge 2px, colors change in 150ms. The thing under the pointer never moves. Buttons dip to 97% while pressed.
- Animate only transform, opacity, clip-path and dash offset, so it stays at 60 frames per second. The blur of text coming into focus is the one exception; keep it on small pieces of text, never on a whole section.

## Do's and Don'ts

### Do

- Show the result in one line and keep the detail one step away.
- Use the existing drawings and tokens before adding a new pattern.
- Check desktop and phone for every change, and watch the motion on a slowed-down CPU.

### Don't

- Don't add wavy backgrounds, small figures, dots along lines or other playful effects; keep it minimal.
- Don't add a second painting, a second accent color or a photo of Karim.
- Don't frame things: no cards, borders, dividers or pills.
- Don't loop animations, and don't add scroll effects beyond the ones under Motion. Blog and articles stay still.
- Don't add labels above headings or numbered sections.
- Don't use text characters such as arrows as icons; draw them as SVG.
