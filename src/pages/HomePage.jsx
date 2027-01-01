import latestArticles from 'virtual:latest-articles'
import ArticleList from '../components/ArticleList'
import Experience from '../components/Experience'
import PageShell from '../components/PageShell'
import PaintedScene from '../components/PaintedScene'
import PaintingDetail from '../components/PaintingDetail'
import Projects from '../components/Projects'
import { currentRole } from '../content/home'
import { withBasePath } from '../site-url'

// scripts/geo.mjs reads the about-role and about-intro elements from the
// rendered page to build llms.txt; keep those class names.
export default function HomePage({ currentPath }) {
  return (
    <PageShell
      currentPath={currentPath}
      className="home-page"
      headerOnPainting
      labelledBy="about-title"
    >
      <section className="home-opening">
        <PaintedScene>
          <h1 id="about-title">I build knowledge systems, so that machines can make reliable decisions.</h1>
          <p className="home-lead">
            I’m Karim, an <span className="about-role">AI engineer</span>{currentRole && ` at ${currentRole.organization}`}.{' '}
            <span className="about-intro">Right now I’m building the data infrastructure that lets AI agents explore the law, navigate it and apply it, specifically German building law.</span>
          </p>
        </PaintedScene>
      </section>

      {latestArticles.length > 0 && (
        <section className="writing" aria-labelledby="home-writing-title">
          <div className="wrap">
            <h2 id="home-writing-title">Things I’ve written</h2>
            <ArticleList articles={latestArticles} headingLevel="h3" />
            <a className="text-link writing-more" href={withBasePath('/blog/')}>All articles</a>
          </div>
        </section>
      )}

      <PaintingDetail name="surf" />
      <Projects />
      <PaintingDetail name="ship" />
      <Experience />
    </PageShell>
  )
}
