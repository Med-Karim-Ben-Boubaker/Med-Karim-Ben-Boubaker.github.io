// The current role, and the anchors other pages link to.
import experienceEntries from './experience'

function toAnchor(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export const projectAnchor = toAnchor

export function experienceAnchor({ organization }) {
  return toAnchor(organization)
}

export const currentRole = experienceEntries.find((entry) => entry.current) || null
