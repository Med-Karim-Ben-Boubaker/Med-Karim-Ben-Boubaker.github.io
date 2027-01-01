import PageShell from '../components/PageShell'
import { withBasePath } from '../site-url'

export default function NotFoundPage({ currentPath }) {
  return (
    <PageShell currentPath={currentPath} className="not-found-page" labelledBy="not-found-title">
      <div className="wrap">
        <header className="page-intro">
          <h1 id="not-found-title">I can’t find this page.</h1>
          <p className="page-lead">Maybe the address has changed, or there is a typo in the link.</p>
          <div className="actions">
            <a className="button" href={withBasePath('/blog/')}>Read my articles</a>
            <a className="text-link" href={withBasePath('/')}>Go to the home page</a>
          </div>
        </header>
      </div>
    </PageShell>
  )
}
