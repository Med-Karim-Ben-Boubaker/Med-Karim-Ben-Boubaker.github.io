import { email, gitHubHref, linkedInHref } from '../content/contact'
import { buildYear } from '../content/dates'
import { resumeFilename, resumeHref } from '../content/resume'
import { withBasePath } from '../site-url'
import ExternalLink from './ExternalLink'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-credit">© {buildYear} Mohamed Karim Ben Boubaker</p>
        <nav aria-label="Footer">
          <ul className="site-footer-links">
            <li><a href={withBasePath('/blog/')}>Blog</a></li>
            <li><a href={withBasePath('/projects/')}>Projects</a></li>
            <li><a href={withBasePath('/experience/')}>Experience</a></li>
            <li><a href={withBasePath('/')}>About</a></li>
          </ul>
        </nav>
        <ul className="site-footer-links" aria-label="Contact and profiles">
          <li><a href={`mailto:${email}`}>Email</a></li>
          <li><ExternalLink href={linkedInHref}>LinkedIn</ExternalLink></li>
          <li><ExternalLink href={gitHubHref}>GitHub</ExternalLink></li>
          <li><a href={resumeHref} download={resumeFilename}>Résumé (PDF)</a></li>
        </ul>
      </div>
    </footer>
  )
}
