import { Icon } from '@iconify/react/dist/offline'
import githubIcon from '@iconify-icons/thesvg/github'
import pdfIcon from '@iconify-icons/simple-icons/adobeacrobatreader'
import ExternalLink from './components/ExternalLink'
import PageShell from './components/PageShell'
import ProjectTechnologies from './components/ProjectTechnologies'
import experienceEntries from './content/experience'
import { experienceAnchor, projectAnchor } from './content/home'
import projects from './content/projects'
import { resumeFilename, resumeHref } from './content/resume'
import HomePage from './pages/HomePage'
import { normalizePath, withBasePath } from './site-url'
import './App.css'
import './styles/article-content.css'
import './styles/blog.css'
import './styles/home.css'
import './styles/motion.css'

function ProjectVisual({ media = [], title, visualLabel, visualDetail, priority, transitionName }) {
  if (media.length === 0) {
    return (
      <div className="project-visual project-visual--empty" aria-label={`${title} visual`}>
        <span>{visualLabel || title}</span>
        {visualDetail && <small>{visualDetail}</small>}
      </div>
    )
  }

  return (
    <div className={`project-visual${media.length > 1 ? ' project-visual--multiple' : ''}`}>
      {media.map(({ src, alt, width, height }, index) => (
        <img
          key={src}
          data-vt-name={index === 0 && transitionName ? transitionName.name : undefined}
          data-vt-href={index === 0 && transitionName ? transitionName.href : undefined}
          src={src}
          width={width}
          height={height}
          alt={alt}
          loading={priority ? undefined : 'lazy'}
          decoding="async"
        />
      ))}
    </div>
  )
}

function ProjectMeta({ children }) {
  return <li className="project-meta">{children}</li>
}

const resourceIcons = {
  github: githubIcon,
  pdf: pdfIcon,
}

function ResourceIcon({ kind }) {
  const icon = resourceIcons[kind]

  if (icon) {
    return <Icon className="project-link-icon" icon={icon} aria-hidden="true" focusable="false" />
  }

  return (
    <svg className="project-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.3 2.5 3.5 5.5 3.5 9S14.3 18.5 12 21c-2.3-2.5-3.5-5.5-3.5-9S9.7 5.5 12 3Z" />
    </svg>
  )
}

function ProjectLinks({ title, links }) {
  if (!links?.length) return null

  return (
    <ul className="project-links" aria-label={`${title} resources`}>
      {links.map(({ label, href, kind = 'url', internal = false }) => (
        <li key={href}>
          {internal
            ? <a className="text-link" href={href}><ResourceIcon kind={kind} />{label}</a>
            : <ExternalLink className="text-link" href={href}><ResourceIcon kind={kind} />{label}</ExternalLink>}
        </li>
      ))}
    </ul>
  )
}

function ProjectCard({ title, description, period, meta, technologies, media, visualLabel, visualDetail, links, priority }) {
  return (
    <article className="project-card" id={projectAnchor(title)} aria-label={title}>
      <ProjectVisual media={media} title={title} visualLabel={visualLabel} visualDetail={visualDetail} priority={priority} transitionName={{ name: `project-${projectAnchor(title)}`, href: withBasePath(`/projects/#${projectAnchor(title)}`) }} />
      <div className="project-card-content">
        <h2>{title}</h2>
        <p className="project-card-period">{period}</p>
        <p className="project-card-description">{description}</p>
        <ul className="project-meta-list" aria-label={`${title} details`}>
          {meta.map((item) => <ProjectMeta key={item}>{item}</ProjectMeta>)}
        </ul>
        <ProjectTechnologies title={title} items={technologies} />
        <ProjectLinks title={title} links={links} />
      </div>
    </article>
  )
}

function ProjectsPage({ currentPath }) {
  return (
    <PageShell currentPath={currentPath} className="projects-page" labelledBy="projects-title">
          <header className="page-intro">
            <h1 id="projects-title">Projects</h1>
            <p className="page-lead">
              A startup MVP, research prototypes, hackathon builds and personal tools, from a GPT-2 model trained from scratch to speech recognition on a microcontroller.
            </p>
          </header>

          <section className="project-card-list" aria-label="Project list">
            {projects.map((project, index) => <ProjectCard key={project.title} {...project} priority={index === 0} />)}
          </section>
    </PageShell>
  )
}

function ExperienceEntry({ entry }) {
  return (
    <li className={`experience-entry${entry.current ? ' is-current' : ''}`}>
      <div className="experience-date">
        <span>{entry.period}</span>
        <span className="experience-duration">{entry.duration}</span>
      </div>
      <article className="experience-card" id={experienceAnchor(entry)} aria-label={`${entry.title} at ${entry.organization}`}>
        <div className="experience-card-header">
          <div className="experience-logos" aria-hidden="true">
            {entry.logos.map(({ src, width, height }, index) => (
              <img className="experience-logo" key={`${entry.organization}-${index}`} src={src} width={width} height={height} loading="lazy" decoding="async" alt="" />
            ))}
          </div>
          <div className="experience-card-header-content">
            <h2>{entry.title}</h2>
            <p className="experience-organization">
              <span>{entry.organization}</span>{' '}
              {entry.employmentType && <><span>{entry.employmentType}</span>{' '}</>}
              <span>{entry.location}</span>
            </p>
          </div>
        </div>
        <p className="experience-description">{entry.description}</p>
        {entry.highlights?.length > 0 && (
          <ul className="experience-highlights">
            {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        )}
        <ul className="project-meta-list experience-meta-list" aria-label={`${entry.title} focus areas`}>
          {entry.meta.map((item) => <ProjectMeta key={item}>{item}</ProjectMeta>)}
        </ul>
        {entry.technologies?.length > 0 && <ProjectTechnologies title={entry.title} items={entry.technologies} />}
      </article>
    </li>
  )
}

function ExperiencePage({ currentPath }) {
  return (
    <PageShell currentPath={currentPath} className="experience-page" labelledBy="experience-title">
          <header className="page-intro">
            <h1 id="experience-title">Experience</h1>
            <p className="page-lead">From robotics software and embedded ML to LLM agents, knowledge graphs and clinical AI research.</p>
            <div className="actions">
              <a className="button button--secondary" href={resumeHref} download={resumeFilename}>Download résumé (PDF)</a>
            </div>
          </header>

          <section aria-label="Work history">
            <ol className="experience-list">
              {experienceEntries.map((entry) => <ExperienceEntry key={`${entry.period}-${entry.title}`} entry={entry} />)}
            </ol>
          </section>

    </PageShell>
  )
}

function NotFoundPage({ currentPath }) {
  return (
    <PageShell currentPath={currentPath} className="not-found-page" labelledBy="not-found-title">
          <h1 id="not-found-title">This page does not exist.</h1>
          <p className="page-lead">The address may have changed, or the link may be wrong.</p>
          <div className="actions">
            <a className="button button--primary" href={withBasePath('/blog/')}>Read my articles</a>
            <a className="text-link" href={withBasePath('/')}>Go to the home page</a>
          </div>
    </PageShell>
  )
}

/**
 * `pages` carries the blog page components (`BlogPage`, `ArticlePage`). They
 * are injected rather than imported so the client can code-split them (and
 * react-markdown/KaTeX) behind a dynamic import, while the server entry
 * passes them statically; see src/route-pages.js.
 */
export default function App({ pathname = typeof window !== 'undefined' ? window.location.pathname : '/', articles = [], pages = {} }) {
  const { BlogPage, ArticlePage } = pages
  const currentPath = normalizePath(pathname)

  if (currentPath === '/projects') return <ProjectsPage currentPath={currentPath} />
  if (currentPath === '/experience') return <ExperiencePage currentPath={currentPath} />
  if (currentPath === '/blog') return BlogPage && <BlogPage articles={articles} currentPath={currentPath} />

  if (currentPath.startsWith('/blog/')) {
    const slug = currentPath.slice('/blog/'.length)
    const article = articles.find((candidate) => candidate.slug === slug)
    return article && ArticlePage ? <ArticlePage article={article} currentPath={currentPath} /> : <NotFoundPage currentPath={currentPath} />
  }

  if (currentPath === '/') return <HomePage currentPath={currentPath} />
  return <NotFoundPage currentPath={currentPath} />
}
