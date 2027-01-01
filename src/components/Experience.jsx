import ProjectTechnologies from './ProjectTechnologies'
import experienceEntries from '../content/experience'
import { experienceAnchor } from '../content/home'
import { resumeFilename, resumeHref } from '../content/resume'

function ExperienceEntry({ entry }) {
  const { title, organization, period, duration, employmentType, location, result, description, highlights, technologies } = entry

  return (
    <li className="experience-entry" id={experienceAnchor(entry)}>
      <article aria-label={`${title} at ${organization}`}>
        <h3>{title}</h3>
        <p className="experience-organization">{organization}</p>
        <p className="experience-facts">
          <span>{period}</span> <span>{duration}</span> {employmentType && <><span>{employmentType}</span>{' '}</>}<span>{location}</span>
        </p>
        <p className="experience-summary">{result || description}</p>
        {highlights?.length > 0 && (
          <details className="experience-details">
            <summary>What I did</summary>
            <div>
              {result && <p>{description}</p>}
              <ul>
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              {technologies?.length > 0 && <ProjectTechnologies title={title} items={technologies} />}
            </div>
          </details>
        )}
      </article>
    </li>
  )
}

export default function Experience() {
  return (
    <section className="home-section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title">Experience</h2>
        <p className="page-lead">I started with robots and microcontrollers, and since 2025 it’s mostly LLMs and documents.</p>
        <a className="text-link page-intro-link" href={resumeHref} download={resumeFilename}>Download my résumé (PDF)</a>
        <ol className="experience-list" aria-label="Work history">
          {experienceEntries.map((entry) => <ExperienceEntry key={`${entry.period}-${entry.title}`} entry={entry} />)}
        </ol>
      </div>
    </section>
  )
}
