import { formatDate } from '../content/dates'
import { withBasePath } from '../site-url'

/** Titles set loosely down the page, used by Home and the blog index. */
export default function ArticleList({ articles, headingLevel: Heading = 'h2', summaries = false }) {
  return (
    <ol className="article-list">
      {articles.map((article) => {
        const href = withBasePath(`/blog/${article.slug}/`)

        return (
          <li key={article.slug}>
            <a className="article-link" href={href}>
              <Heading data-article-title={href}><span className="drawn-underline">{article.title}</span></Heading>
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              {summaries && <p>{article.summary}</p>}
            </a>
          </li>
        )
      })}
    </ol>
  )
}
