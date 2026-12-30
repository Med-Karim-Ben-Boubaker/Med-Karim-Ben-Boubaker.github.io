import latestArticles from 'virtual:latest-articles'
import portrait from '../assets/karim-portrait.webp'
import ArticleList from '../components/ArticleList'
import ExternalLink from '../components/ExternalLink'
import PageShell from '../components/PageShell'
import { email, gitHubHref, linkedInHref } from '../content/contact'
import { currentRole, experienceAnchor, featuredProjects, projectAnchor, recentRoles } from '../content/home'
import { resumeFilename, resumeHref } from '../content/resume'
import { withBasePath } from '../site-url'

function SectionHeading({ id, title, href, linkLabel }) {
  return (
    <div className="section-heading">
      <h2 id={id}>{title}</h2>
      {href && (
        <a className="text-link" href={withBasePath(href)}>
          {linkLabel}
          <svg className="section-link-chevron" viewBox="4 2 8 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="M6 4 10 8" />
            <path d="M10 8 6 12" />
          </svg>
        </a>
      )}
    </div>
  )
}

function RoleRow({ role }) {
  return (
    <li>
      <a className="role-row" href={withBasePath(`/experience/#${experienceAnchor(role)}`)}>
        <span className="role-row-period">{role.period}</span>
        <div>
          <h3>{role.title}, {role.organization}</h3>
          <p>{role.result}</p>
        </div>
      </a>
    </li>
  )
}

function FeaturedProject({ project }) {
  const anchor = projectAnchor(project.title)
  const href = withBasePath(`/projects/#${anchor}`)
  const [image] = project.media

  return (
    <li>
      <a className="featured-project" href={href}>
        <span className="picture-frame featured-project-picture">
          <img src={image.src} width={image.width} height={image.height} alt="" loading="lazy" decoding="async" data-vt-name={`project-${anchor}`} data-vt-href={href} />
        </span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </a>
    </li>
  )
}

// scripts/geo.mjs reads the about-role, about-intro and home-career-intro
// elements from the rendered page to build llms.txt; keep those class names.
export default function HomePage({ currentPath }) {
  return (
    <PageShell currentPath={currentPath} className="home-page" labelledBy="about-title">
      <section className="home-intro">
        <div>
          <h1 id="about-title">I build AI agents people can trust with their knowledge.</h1>
          <p className="home-lead">
            I’m Karim Ben Boubaker, <span className="about-role">{currentRole?.title || 'AI Engineer'}</span>{currentRole && ` at ${currentRole.organization}`}.
          </p>
          <p className="about-intro">
            I work in fields where a wrong answer matters: law, energy regulation and medicine. I combine language models with search and knowledge graphs, so people can check where an answer comes from.
          </p>
          <div className="actions">
            <a className="button button--primary" href={withBasePath('/blog/')}>Read my articles</a>
            <a className="button button--secondary" href={withBasePath('/projects/')}>See projects</a>
            <a className="text-link" href={resumeHref} download={resumeFilename}>Résumé (PDF)</a>
          </div>
        </div>
        <img className="home-portrait" src={portrait} width="560" height="560" fetchPriority="high" decoding="async" alt="Portrait of Mohamed Karim Ben Boubaker" />
      </section>

      {latestArticles.length > 0 && (
        <section className="home-section" aria-labelledby="home-writing-title">
          <SectionHeading id="home-writing-title" title="Writing" href="/blog/" linkLabel="All articles" />
          <ArticleList articles={latestArticles} headingLevel="h3" compact />
        </section>
      )}

      <section className="home-section" aria-labelledby="home-experience-title">
        <SectionHeading id="home-experience-title" title="Experience" href="/experience/" linkLabel="Full experience" />
        <p className="home-career-intro">I started in robotics and embedded systems, then moved to legal technology, regulatory compliance and healthcare.</p>
        <ol className="role-list">
          {recentRoles.map((role) => <RoleRow key={role.organization} role={role} />)}
        </ol>
      </section>

      <section className="home-section" aria-labelledby="home-projects-title">
        <SectionHeading id="home-projects-title" title="Projects" href="/projects/" linkLabel="All projects" />
        <ul className="featured-projects">
          {featuredProjects.map((project) => <FeaturedProject key={project.title} project={project} />)}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="home-contact-title">
        <SectionHeading id="home-contact-title" title="Contact" />
        <p className="home-contact">
          I’m happy to talk about agents, knowledge graphs and evidence-grounded systems. Write to me at <a href={`mailto:${email}`}>{email}</a>, or find me on <ExternalLink href={linkedInHref}>LinkedIn</ExternalLink> and <ExternalLink href={gitHubHref}>GitHub</ExternalLink>.
        </p>
      </section>
    </PageShell>
  )
}
