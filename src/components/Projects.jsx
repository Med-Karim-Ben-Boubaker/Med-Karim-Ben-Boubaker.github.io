import { Icon } from '@iconify/react/dist/offline'
import githubIcon from '@iconify-icons/thesvg/github'
import pdfIcon from '@iconify-icons/simple-icons/adobeacrobatreader'
import Drawing from './Drawing'
import ExternalLink from './ExternalLink'
import ProjectTechnologies from './ProjectTechnologies'
import { useImageLightbox } from './use-image-lightbox'
import { projectAnchor } from '../content/home'
import drawings from '../content/project-drawings'
import projects from '../content/projects'

const resourceIcons = {
  github: githubIcon,
  pdf: pdfIcon,
}

const strokeIcons = {
  article: <path d="M5 3.5h10l4 4v13H5zM9 11h6M9 15h6" />,
  image: <path d="M3.5 5h17v14h-17zM4 16.5l5-5 4 4 2.5-2.5 5 5" />,
  url: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3.6 9h16.8M3.6 15h16.8M12 3c2.3 2.4 3.4 5.4 3.4 9s-1.1 6.6-3.4 9c-2.3-2.4-3.4-5.4-3.4-9S9.7 5.4 12 3Z" />,
}

function ResourceIcon({ kind }) {
  const icon = resourceIcons[kind]

  if (icon) return <Icon className="project-link-icon" icon={icon} aria-hidden="true" focusable="false" />

  return (
    <svg className="project-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {strokeIcons[kind]}
    </svg>
  )
}

function ProjectLinks({ title, links = [], picture, onOpenPicture }) {
  if (links.length === 0 && !picture?.label) return null

  return (
    <ul className="project-links" aria-label={`${title} links`}>
      {links.map(({ label, kind, href, internal }) => (
        <li key={href}>
          {internal
            ? <a className="text-link" href={href}><ResourceIcon kind="article" />{label}</a>
            : <ExternalLink className="text-link" href={href}><ResourceIcon kind={kind} />{label}</ExternalLink>}
        </li>
      ))}
      {picture?.label && (
        <li>
          <button
            type="button"
            className="text-link"
            onClick={(event) => onOpenPicture({ src: picture.src, alt: picture.alt, returnFocus: event.currentTarget })}
          >
            <ResourceIcon kind="image" />{picture.label}
          </button>
        </li>
      )}
    </ul>
  )
}

function Project({ project, onOpenPicture }) {
  const { title, period, description, technologies, links, media, drawing } = project

  return (
    <article className="project" id={projectAnchor(title)} aria-label={title}>
      <Drawing
        className="project-drawing"
        viewBox="0 0 600 360"
        lines={drawings[drawing]}
        data-drawing=""
      />
      <div className="project-text">
        <h3>{title}</h3>
        <p className="project-period">{period}</p>
        <p>{description}</p>
        <ProjectTechnologies title={title} items={technologies} />
        <ProjectLinks title={title} links={links} picture={media?.[0]} onOpenPicture={onOpenPicture} />
      </div>
    </article>
  )
}

export default function Projects() {
  const [openImage, lightbox] = useImageLightbox()

  return (
    <section className="home-section" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title">Projects</h2>
        <p className="page-lead">
          A robot, a hackathon, a startup, and a small GPT that I built because I wanted to understand how LLMs work.
        </p>
        <div className="project-list">
          {projects.map((project) => <Project key={project.title} project={project} onOpenPicture={openImage} />)}
        </div>
      </div>
      {lightbox}
    </section>
  )
}
