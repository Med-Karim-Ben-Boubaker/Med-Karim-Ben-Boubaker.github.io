import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { MOVED_PAGES, buildMovedPage } from './seo.mjs'

/**
 * Serves finished HTML from `npm run dev`, like the production build does.
 * Without it every page starts as an empty document, so page transitions
 * would flash white and could not be judged locally.
 */
export default function devPrerender() {
  return {
    name: 'dev-prerender',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const section = MOVED_PAGES[`${request.url.split('?')[0].replace(/\/+$/, '')}/`]
        if (!section) return next()
        response.setHeader('Content-Type', 'text/html')
        response.end(buildMovedPage(section))
      })
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html, { server, originalUrl }) {
        if (!server) return html

        const { pathname } = new URL(originalUrl ?? '/', 'http://localhost')
        const { renderPage } = await server.ssrLoadModule('/src/entry-server.jsx')
        const page = renderPage(decodeURIComponent(pathname), { includeDrafts: true })

        // Vite adds styles from JavaScript in dev; link them so the first paint has them.
        const main = await readFile(join(server.config.root, 'src/main.jsx'), 'utf8')
        const styles = [...main.matchAll(/^import '\.(\/.+\.css)'$/gm)]
          .map(([, file]) => `<link rel="stylesheet" href="/src${file}" />`)

        return html
          .replace('<div id="root"></div>', () => `<div id="root">${page.html}</div>`)
          .replace(/<title>.*?<\/title>/, () => `<title>${page.metadata.title}</title>`)
          .replace('</head>', () => `${styles.join('\n')}\n</head>`)
      },
    },
  }
}
