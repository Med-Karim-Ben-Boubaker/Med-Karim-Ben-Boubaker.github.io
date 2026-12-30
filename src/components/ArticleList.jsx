import { formatDate } from '../content/dates'
import { withBasePath } from '../site-url'

/**
 * Date, title and summary rows, used by the blog index and the home page.
 * `renderCover(article, index)` is optional and may return null, so rows with
 * and without a cover keep the same text alignment.
 */
export default function ArticleList({ articles, headingLevel: Heading = 'h2', compact = false, renderCover }) {
  return (
    <ol className={`article-list${compact ? ' article-list--compact' : ''}`}>
      {articles.map((article, index) => {
        const cover = renderCover?.(article, index)

        return (
          <li className="article-list-item" key={article.slug}>
            <a className={`article-list-link${cover ? ' has-cover' : ''}`} href={withBasePath(`/blog/${article.slug}/`)}>
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <div className="article-list-copy">
                <Heading>{article.title}</Heading>
                <p>{article.summary}</p>
              </div>
              {cover}
            </a>
          </li>
        )
      })}
    </ol>
  )
}
