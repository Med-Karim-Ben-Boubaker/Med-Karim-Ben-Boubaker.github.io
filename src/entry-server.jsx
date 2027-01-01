import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import ArticlePage from './pages/ArticlePage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import { loadArticles } from './content/articles.js'
import experience from './content/experience.js'
import projects from './content/projects.js'
import { normalizePath } from './site-url.js'

export function getPublicRoutes() {
  const articles = loadArticles({ includeDrafts: false })
  return ['/', '/blog/', ...articles.map((article) => `/blog/${article.slug}/`)]
}

export function getPageMetadata(pathname, articles) {
  const currentPath = normalizePath(pathname)
  const article = articles.find((candidate) => `/blog/${candidate.slug}` === currentPath)

  if (article) {
    return {
      title: `${article.title} · Karim Ben Boubaker`,
      description: article.summary,
      article,
    }
  }

  if (!['/', '/blog'].includes(currentPath)) {
    return {
      title: 'Page not found · Karim Ben Boubaker',
      description: 'The page you requested does not exist.',
      notFound: true,
    }
  }

  const pageMetadata = {
    '/': {
      title: 'Karim Ben Boubaker, AI Engineer',
      description: 'Personal website of Karim Ben Boubaker, an AI engineer who builds the data infrastructure that lets AI agents explore and apply the law. Articles, projects and experience.',
    },
    '/blog': {
      title: 'Blog · Karim Ben Boubaker',
      description: 'Karim Ben Boubaker writes down personal thoughts, mostly about AI.',
    },
  }

  return pageMetadata[currentPath]
}

/** Structured site content for build-time SEO/GEO outputs (sitemap, llms.txt, JSON-LD). */
export function getSiteData() {
  return { articles: loadArticles({ includeDrafts: false }), experience, projects }
}

export function renderPage(pathname, { includeDrafts = false } = {}) {
  const articles = loadArticles({ includeDrafts })
  const html = renderToString(<App pathname={pathname} articles={articles} pages={{ ArticlePage, BlogPage }} />)
  const metadata = getPageMetadata(pathname, articles)

  return { html, metadata }
}
