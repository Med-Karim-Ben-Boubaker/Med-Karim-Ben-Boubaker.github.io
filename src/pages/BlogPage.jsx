import ArticleList from '../components/ArticleList'
import PageShell from '../components/PageShell'

export default function BlogPage({ articles, currentPath = '/blog/' }) {
  return (
    <PageShell currentPath={currentPath} className="blog-page" labelledBy="blog-title">
      <div className="wrap">
        <header className="page-intro">
          <h1 id="blog-title">Blog</h1>
          <p className="page-lead">This is where I write down my thoughts, mostly about AI, and sometimes about whatever else comes to my mind.</p>
        </header>
      </div>
      <section className="writing writing--index" aria-label="Articles">
        <div className="wrap">
          {articles.length > 0
            ? <ArticleList articles={articles} summaries />
            : <p>No articles yet. They will appear here once they are published.</p>}
        </div>
      </section>
    </PageShell>
  )
}
