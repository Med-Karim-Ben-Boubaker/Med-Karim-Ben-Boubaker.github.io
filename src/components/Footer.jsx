import { email, gitHubHref, linkedInHref } from '../content/contact'
import { buildYear } from '../content/dates'
import { resumeFilename, resumeHref } from '../content/resume'
import { waterLines } from '../content/survey-paths'
import Drawing from './Drawing'
import ExternalLink from './ExternalLink'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Drawing
        className="water"
        viewBox="0 0 1400 400"
        preserveAspectRatio="none"
        lines={waterLines.map((d) => ({ d, stroke: 'url(#water-fade)' }))}
        data-drawing=""
      >
        <defs>
          <linearGradient id="water-fade" gradientUnits="userSpaceOnUse" x1="-300" y1="0" x2="1700" y2="0">
            <stop className="pen-stop" offset="0" stopOpacity=".28" />
            <stop className="pen-stop" offset=".36" stopOpacity="0" />
            <stop className="pen-stop" offset=".64" stopOpacity="0" />
            <stop className="pen-stop" offset="1" stopOpacity=".28" />
          </linearGradient>
        </defs>
      </Drawing>
      <div className="wrap">
        <h2>Let’s connect.</h2>
        <ul className="site-footer-links" aria-label="Contact and profiles">
          <li><a href={`mailto:${email}`}>Email</a></li>
          <li><ExternalLink href={linkedInHref}>LinkedIn</ExternalLink></li>
          <li><ExternalLink href={gitHubHref}>GitHub</ExternalLink></li>
          <li><a href={resumeHref} download={resumeFilename}>Résumé (PDF)</a></li>
        </ul>
        <p className="site-footer-credit">© {buildYear} Mohamed Karim Ben Boubaker</p>
      </div>
    </footer>
  )
}
