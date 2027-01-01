# Project Guidance and Design Decisions

## Scope

- Maintain the personal site with React and Vite as one home page (opening, writing, projects, experience) and a separate blog (index and articles).
- Preserve the main content and important assets when changing the presentation.
- Keep the page personal, direct, and authentic rather than making it look like a generic portfolio template.

## Architecture

- This is a frontend-only React/Vite site. There is no runtime backend, database, CMS, or article API.
- `src/components/PageShell.jsx` is the shared outer frame for every route. Keep the skip link, navbar, main landmark, page centering, and page-level spacing there.
- Text sits in `.wrap` (960px); articles add `.wrap--article` (680px). The header and footer always keep the 960px width. Drawings may run past the column; `#root` clips them.
- Shared layout behavior belongs in `src/index.css` and its custom properties (colors, type sizes, `--space-*`, `--page-width`, `--measure`, and the gutters). Page-specific styles should describe content structure, not recreate the outer shell.
- Markdown files in `src/content/articles/` are the source of truth for article metadata and body content.
- The home page gets its latest articles from `virtual:latest-articles` (`scripts/latest-articles-plugin.mjs`), which carries titles, dates and summaries only. Do not import `src/content/articles.js` there; it would ship every article's text to home page visitors.
- `scripts/geo.mjs` reads the About text from the rendered HTML by class name. Keep `about-role` and `about-intro`, or update the parser with them. Everything else in `llms.txt` comes from the content files.
- Vite's eager raw content glob loads the same Markdown module in the browser and in the SSR/prerender entry. Keep the loader browser-safe; do not add Node-only parsing dependencies to it.
- `npm run dev` serves pages that are already rendered, like production (`scripts/dev-prerender-plugin.mjs`), so page transitions can be judged locally. It includes drafts so an article can be previewed at `/blog/<slug>/` before publication.
- `npm run build` creates the client bundle, creates a temporary SSR bundle in `.prerender/`, and prerenders the public blog index and every published article into `dist/` as nested `index.html` files.
- The generated HTML is the production deliverable. GitHub Pages or another static host should serve `dist/`; deployment automation is intentionally deferred.
- Public routes are derived from published article files. A draft must never be included in the production route list, article list, or prerendered HTML.
- The client and prerender entry must use the same published-article filter so hydration does not produce different markup between the server HTML and the browser.
- The current blog scope is deliberately small: one latest-first article list and one page per article. Do not introduce tags, search, pagination, comments, authentication, or an editor without a new design decision.

## Repository workflows

### Add or update an article

1. Create or edit `src/content/articles/<lowercase-kebab-case-slug>.md`.
2. Add any local images under `public/articles/<same-slug>/`.
3. Use the relative image convention described below.
4. Keep `draft: true` while writing or reviewing; remove it or set it to `false` when publishing.
5. Run the validation workflow before considering the article ready.

The filename is a public URL contract. Renaming a published file changes its URL, so preserve the slug unless a redirect/alias decision has been made explicitly.

### Development and preview

- Use `npm run dev` for fast authoring and to inspect drafts. Open `/blog/` for the list or `/blog/<slug>/` for an article.
- Use `npm run build` whenever checking production behavior. It is the only workflow that verifies the SSR/prerender output and draft exclusion.
- Use `npm run preview` after a successful build to inspect the generated static site locally. Test the nested paths, not only `/`.
- Do not edit files in `dist/` or `.prerender/`; both are generated artifacts and are ignored by Git.

### Required checks

For article, renderer, routing, or design-system changes, run:

```bash
npm run lint
npm run build
git diff --check
npm run preview
```

During browser verification, check at least the blog index and one article at desktop and narrow mobile widths. Confirm the article title, date, summary, navigation state, Markdown features, image loading, keyboard focus, and absence of page-level horizontal overflow. When a draft fixture is available, confirm it appears in development and is absent from the production build.

For layout changes, compare Home, Blog and article pages at the same viewport sizes. Confirm that the header does not move between pages and that only articles are narrower.

If the change affects the renderer or prerender script, inspect both the rendered browser DOM and the raw generated `dist/blog/**/index.html`; a successful JavaScript render alone is not proof that static hosting will work.

## Articles

- Author articles as `src/content/articles/<slug>.md`; the filename determines the stable `/blog/<slug>/` URL.
- Require front matter with `title`, `date` in `YYYY-MM-DD` format, and `summary`. `draft` is optional and defaults to published.
- Front matter uses the project's intentionally small parser: use one scalar value per line, with simple quoted strings, booleans, or `null`. Do not rely on nested YAML, arrays, multiline values, or arbitrary YAML features.
- Use a real calendar date. Article ordering is newest date first; articles with the same date use their slug as a deterministic tie-breaker.
- Draft articles are visible with `npm run dev` and excluded from the output of `npm run build`.
- Supported content is CommonMark plus GFM tables, task lists, footnotes, and strikethrough; fenced code blocks; images; links; and inline or display LaTeX rendered with KaTeX.
- Raw HTML is intentionally disabled. Use Markdown syntax and the supported renderer features rather than embedding custom HTML in an article.
- Store local article images in `public/articles/<slug>/` and reference them from the article, for example `![System diagram](./diagram.png)`.
- Relative image paths resolve to `/articles/<slug>/...` at render time. Keep image paths within the article's own public asset directory; use absolute URLs only for deliberate external assets.
- Keep article Markdown presentation-neutral. The article renderer owns semantic markup and styling through the design-system tokens.
- Example:

  ````md
  ---
  title: Reliable knowledge systems
  date: 2026-09-01
  summary: Notes on building transparent AI systems.
  draft: true
  ---

  Inline math: `$E = mc^2$`

  $$
  P(A \mid B) = \frac{P(B \mid A)P(A)}{P(B)}
  $$

  | Method | Result |
  | --- | ---: |
  | Retrieval | 0.82 |

  ```js
  const answer = "grounded";
  ```

  ![System diagram](./diagram.png)
  ````

- Do not import React components, CSS classes, or site-layout markup into Markdown. Reusable presentation belongs in `src/components/ArticleContent.jsx` and `src/styles/article-content.css`.
- Validate article changes with the repository workflow above: development preview, lint, production build, raw static output, and production preview.
- Deployment automation for the generated static output is a future issue, not part of the article implementation.

## Article rendering and URL rules

- `src/content/article-parser.js` owns front-matter validation and sorting; `src/content/articles.js` owns discovery and draft filtering for the blog pages.
- `src/components/ArticleContent.jsx` owns Markdown-to-semantic-HTML rendering, KaTeX integration, safe URL handling, responsive tables, code blocks, and article image figures.
- `src/components/ArticleTools.jsx` owns the reading tools: code blocks with a language label and copy button, full-screen image buttons, and the copy buttons. `src/components/use-image-lightbox.jsx` is the shared full-screen image viewer. Syntax highlighting languages are registered in `src/content/code-languages.js`.
- `src/entry-server.jsx` owns the published route list and server-side HTML rendering used by the build.
- `scripts/prerender.mjs` owns insertion of rendered markup and page metadata into the Vite HTML template. Keep replacement logic safe for article text containing `$` characters.
- Use trailing-slash URLs for the blog index and articles: `/blog/` and `/blog/<slug>/`. Keep route normalization centralized in `src/site-url.js`.
- Article metadata must remain plain text and escaped when inserted into HTML. Never interpolate untrusted Markdown or front matter into raw HTML templates.

## Design-system workflow

- `DESIGN.md` is the visual source of truth. Read it before changing article, navigation, or page layout styles.
- Reuse the existing CSS custom properties from `src/index.css` (`--page`, `--surface`, `--ink`, `--body`, `--muted`, `--line`, `--accent`, and related tokens). Add a token to `DESIGN.md` and `src/index.css` together if a genuinely new semantic value is necessary.
- Treat the layout tokens documented in `DESIGN.md` as the shared configuration across pages. Update the shared primitive or token when a cross-page inconsistency is found; add a page-specific rule only when the content genuinely needs different behavior.
- Preserve the direction in `DESIGN.md`: navy ink on white, one painting, blue line drawings that draw themselves once, Cardo for headings and Schibsted Grotesk for text, no boxes or dividers, and light only.
- Article styles must remain independent of individual Markdown files. Add semantic renderer classes and shared CSS rules instead of one-off content-specific selectors.
- Tables and long code/math expressions must be horizontally contained within the article surface. They must not create page-level horizontal overflow on mobile.
- Keep links visibly distinguishable, headings hierarchical, images supplied with meaningful alt text, and interactive controls keyboard-accessible. Preserve the skip link and visible `:focus-visible` treatment.
- Avoid cards, gradients, shadows, background effects, motion beyond the "Motion" section of `DESIGN.md`, brand-color icon collections, and new page chrome unless `DESIGN.md` is updated first.
- Verify visual changes in a real browser at representative desktop and mobile widths. A build passing is not sufficient for layout or accessibility changes.

## Navbar

- About, Projects and Experience jump to parts of the home page; Blog is its own page. The current part is marked while scrolling. `/projects/` and `/experience/` forward to their sections (`MOVED_PAGES` in `scripts/seo.mjs`); keep them, they were public.
- Links are always visible as text: About, Projects, Experience, Blog. Do not replace them with icons or a menu button.
- The name on the left links home and is hidden on phones, where the four links use the full width.
- The header stays in view while scrolling, white over the painting on Home and navy on white everywhere else.
- Links are at least 44px high. Prevent horizontal overflow down to 320px.

## Layout and visual direction

- Use the shared PageShell for the space between the header and page content, and fix alignment through shared styles rather than per-page offsets.
- Do not show Karim's face anywhere on the site, including the link preview image. The painting is the only picture; see `DESIGN.md`.
- Keep the interface quiet, with clear typography hierarchy and no unnecessary page chrome.

## UX and accessibility standards

- Use WCAG 2.2 target-size guidance as a baseline: 24x24px minimum and 44x44px for enhanced touch targets.
- Follow Apple Human Interface Guidelines’ 44x44pt recommendation for touch controls where practical.
- Verify desktop and mobile layouts with rendered browser screenshots.
- Check comfortable margins, control spacing, keyboard/focus usability, and horizontal overflow at representative viewport sizes.

## Projects and Technologies

- Present concrete technologies and tools used in projects rather than abstract skills.
- Do not use concepts such as retrieval, provenance, evaluation, or transparency as technology badges.
- Keep project context in descriptions or plain text where necessary.
- Each project may show a compact `Built with` row with small icons and visible names.
- Icons must support the label and must never be the only way to identify a technology.
- Use theSVG as the primary source for technology and framework marks. Read `docs/research/technology-logo-provider-research.md` when adding or changing a provider, slug, variant, or licensing decision.
- Deliver technology marks locally through Iconify's offline React path with individual `@iconify-icons/thesvg/<slug>` imports. Keep the provider registry explicit and reviewed; do not derive provider slugs from display names at render time.
- Use the provider's `mono` variant so the inline SVG inherits `currentColor`. Check variant availability per slug and use an approved fallback or text-only label when a monochrome variant is unavailable.
- Keep a small provenance record for each non-obvious mark: provider, slug, variant, source URL, and reported license. Treat library licenses and trademark permissions as separate concerns and follow the brand's usage guidance.
- Name employers in plain text. The experience entries show no company logos.
- Keep Simple Icons as the reviewed fallback for recognizable brands that the primary catalog does not cover.
- Use Lucide only for generic interface or system icons, not as improvised technology logos.
- Use monochrome icons with `currentColor`, approximately 14–16px in size.
- Avoid brand-color logo collections, gradients, shadows, and decorative icon overload.
- Show no more than three or four technologies per project by default. When the content owner supplies a longer verified role-specific inventory, include the full inventory and let the row wrap cleanly.
- Only display technologies that have actually been used or verified. Unknown technologies should remain text-only.
- Placeholder projects may use “Technologies to be documented” instead of inventing a stack.
- Technology rows must wrap cleanly on mobile and must not create horizontal overflow.
- Decorative icons should use `aria-hidden="true"` when the adjacent text provides the accessible name.
