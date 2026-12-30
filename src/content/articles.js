import { compareArticles, fail, parseArticle } from './article-parser'

// Keep the glob eager and raw so the same content module can be bundled for
// both the browser and a Vite SSR/prerender entry.
const articleModules = import.meta.glob('./articles/*.md', {
  eager: true,
  import: 'default',
  query: '?raw',
})

/**
 * Load Markdown articles from the Vite content glob.
 *
 * @param {{includeDrafts?: boolean}} options
 * @returns {Array<{slug: string, title: string, date: string, summary: string, author: string|null, cover: string|null, coverCaption: string|null, draft: boolean, content: string}>}
 */
export function loadArticles({ includeDrafts = false } = {}) {
  const articles = Object.entries(articleModules).map(([filePath, source]) => {
    if (typeof source !== 'string') {
      fail(filePath, 'could not load the Markdown source as text')
    }

    return parseArticle(filePath, source)
  })

  const slugs = new Set()

  for (const article of articles) {
    if (slugs.has(article.slug)) {
      fail(article.slug, `duplicate slug "${article.slug}"`)
    }

    slugs.add(article.slug)
  }

  return articles
    .filter((article) => includeDrafts || !article.draft)
    .sort(compareArticles)
}
