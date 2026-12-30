import ArticleList from '../components/ArticleList'
import PageShell from '../components/PageShell'
import { getArticleImageSize } from '../content/article-images'
import { withArticleAssetPath, withBasePath } from '../site-url'

function renderCover(article, index) {
  if (!article.cover) return null

  return (
    <span className="picture-frame article-list-cover">
      <img
        src={withArticleAssetPath(article.slug, article.cover)}
        {...getArticleImageSize(article.slug, article.cover)}
        alt=""
        loading={index === 0 ? undefined : 'lazy'}
        decoding="async"
        data-vt-name={`cover-${article.slug}`}
        data-vt-href={withBasePath(`/blog/${article.slug}/`)}
      />
    </span>
  )
}

export default function BlogPage({ articles, currentPath = '/blog/' }) {
  return (
    <PageShell currentPath={currentPath} className="blog-page" labelledBy="blog-title">
          <header className="page-intro">
            <h1 id="blog-title">Blog</h1>
            <p className="page-lead">
              Build logs, paper reviews and essays on LLMs, AI agents and AI infrastructure.
            </p>
          </header>

          <section aria-label="Articles">
            {articles.length > 0
              ? <ArticleList articles={articles} renderCover={renderCover} />
              : <p>No articles yet. They will appear here once they are published.</p>}
          </section>
    </PageShell>
  )
}
