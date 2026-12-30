import { readFile, readdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { compareArticles, parseArticle } from '../src/content/article-parser.js'

const MODULE_ID = 'virtual:latest-articles'
const RESOLVED_ID = `\0${MODULE_ID}`
const articlesDirectory = resolve(import.meta.dirname, '../src/content/articles')

/**
 * Exposes the newest articles as `virtual:latest-articles`, without their text.
 * The home page needs only titles, dates and summaries; importing
 * src/content/articles.js there would ship every full article to its visitors.
 * Drafts appear in `npm run dev` only, the same rule as the blog pages.
 */
export default function latestArticles({ count = 3 } = {}) {
  let includeDrafts = false

  return {
    name: 'latest-articles',
    configResolved(config) {
      includeDrafts = config.command === 'serve'
    },
    resolveId(id) {
      return id === MODULE_ID ? RESOLVED_ID : undefined
    },
    async load(id) {
      if (id !== RESOLVED_ID) return undefined

      const files = (await readdir(articlesDirectory)).filter((file) => file.endsWith('.md'))
      const articles = await Promise.all(files.map(async (file) => {
        const filePath = join(articlesDirectory, file)
        this.addWatchFile(filePath)
        return parseArticle(filePath, await readFile(filePath, 'utf8'))
      }))

      const latest = articles
        .filter((article) => includeDrafts || !article.draft)
        .sort(compareArticles)
        .slice(0, count)
        .map(({ slug, title, date, summary }) => ({ slug, title, date, summary }))

      return `export default ${JSON.stringify(latest)}`
    },
  }
}
