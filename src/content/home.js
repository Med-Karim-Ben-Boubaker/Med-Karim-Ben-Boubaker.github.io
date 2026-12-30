// Home page content: featured projects, recent roles and the current role.
import experienceEntries from './experience'
import projects from './projects'

function toAnchor(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export const projectAnchor = toAnchor

export function experienceAnchor({ organization }) {
  return toAnchor(organization)
}

// Shown under "Projects", in this order. Each needs a `summary` in projects.js.
const featuredTitles = ['Personalized oncology education Q&A system', 'GPT-2 from Scratch', 'Ckeeper: Agentic DevOps Platform']

export const featuredProjects = featuredTitles
  .map((title) => projects.find((project) => project.title === title))
  .filter(Boolean)

// Roles with a one-line `result`, newest first.
export const recentRoles = experienceEntries.filter((entry) => entry.result)

export const currentRole = experienceEntries.find((entry) => entry.current) || null
