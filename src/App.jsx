import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import { normalizePath } from './site-url'

/**
 * `pages` carries the blog page components (`BlogPage`, `ArticlePage`). They
 * are injected rather than imported so the client can code-split them (and
 * react-markdown/KaTeX) behind a dynamic import, while the server entry
 * passes them statically; see src/route-pages.js.
 */
export default function App({ pathname = typeof window !== 'undefined' ? window.location.pathname : '/', articles = [], pages = {} }) {
  const { BlogPage, ArticlePage } = pages
  const currentPath = normalizePath(pathname)

  if (currentPath === '/blog') return BlogPage && <BlogPage articles={articles} currentPath={currentPath} />

  if (currentPath.startsWith('/blog/')) {
    const slug = currentPath.slice('/blog/'.length)
    const index = articles.findIndex((candidate) => candidate.slug === slug)
    if (index === -1 || !ArticlePage) return <NotFoundPage currentPath={currentPath} />

    // The next older article, or the newest one after the oldest.
    const next = articles.length > 1 ? articles[(index + 1) % articles.length] : null
    return <ArticlePage article={articles[index]} next={next} currentPath={currentPath} />
  }

  if (currentPath === '/') return <HomePage currentPath={currentPath} />
  return <NotFoundPage currentPath={currentPath} />
}
