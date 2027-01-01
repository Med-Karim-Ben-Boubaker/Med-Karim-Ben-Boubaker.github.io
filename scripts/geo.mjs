// Build-time GEO outputs: llms.txt, llms-full.txt and per-article markdown copies.
// `articleMarkdown` is also used by the article page's "Copy as Markdown" button,
// so the copied text matches /blog/<slug>/index.md.
// Articles, projects and roles come from the content modules; the About text is
// written in the home page component, so it is read from the prerendered HTML.

import { PERSON_NAME, PERSON_ALTERNATE_NAME, JOB_TITLE, PROFILES, RESUME_PATH, absoluteUrl, articleAssetUrl } from './seo.mjs'

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

export function htmlToText(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (match, hex, dec, name) => {
      if (hex) return String.fromCodePoint(parseInt(hex, 16))
      if (dec) return String.fromCodePoint(Number(dec))
      return ENTITIES[name.toLowerCase()] ?? match
    })
    .replace(/\s+/g, ' ')
    .trim()
}

function firstText(html, pattern) {
  const match = html.match(pattern)
  return match ? htmlToText(match[1]) : ''
}

export function parseAbout(html) {
  return {
    role: firstText(html, /<(?:p|span) class="about-role">([\s\S]*?)<\/(?:p|span)>/) || JOB_TITLE,
    intro: firstText(html, /<span class="about-intro">([\s\S]*?)<\/span>/),
  }
}

/** Rewrite relative Markdown image/link targets to absolute URLs. */
export function absolutizeMarkdown(markdown, slug) {
  return markdown.replace(/(!?)\[([^\]]*)\]\(\s*(<[^>]*>|[^)\s]+)((?:\s+"[^"]*")?)\s*\)/g, (match, bang, text, target, title) => {
    const raw = target.replace(/^<|>$/g, '')
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(raw)) return match
    if (raw.startsWith('/')) return `${bang}[${text}](${absoluteUrl(raw)}${title})`
    if (!bang) return match
    let decoded = raw
    try { decoded = decodeURIComponent(raw) } catch { /* keep raw */ }
    return `${bang}[${text}](${articleAssetUrl(slug, decoded)}${title})`
  })
}

export function articleMarkdown(article) {
  const url = absoluteUrl(`/blog/${article.slug}/`)
  const header = [
    `# ${article.title}`,
    '',
    `- Author: ${article.author || PERSON_ALTERNATE_NAME}`,
    `- Published: ${article.date}`,
    `- Canonical URL: ${url}`,
    `- Summary: ${article.summary}`,
  ]
  if (article.cover) header.push(`- Cover image: ${articleAssetUrl(article.slug, article.cover)}`)
  return `${header.join('\n')}\n\n---\n\n${absolutizeMarkdown(article.content, article.slug)}\n`
}

function currentRoleSentence(experience) {
  const current = experience.find((entry) => entry.current)
  return current ? `Currently working as ${current.title} at ${current.organization}.` : ''
}

export function buildLlmsTxt({ articles, about, experience, description }) {
  const lines = [
    `# ${PERSON_ALTERNATE_NAME}`,
    '',
    `> ${description}`,
    '',
    [`${PERSON_NAME} is an ${about.role}.`, about.intro, currentRoleSentence(experience)].filter(Boolean).join(' '),
    '',
    '## Pages',
    '',
    `- [About](${absoluteUrl('/')}): Background, focus areas and profile links`,
    `- [Projects](${absoluteUrl('/#projects')}): Selected projects on agents, RAG, embedded ML and robotics`,
    `- [Experience](${absoluteUrl('/#experience')}): Roles from robotics software and embedded ML to LLM agents, knowledge graphs and clinical AI research`,
    `- [Blog](${absoluteUrl('/blog/')}): Articles on AI agents and knowledge systems`,
    `- [Résumé](${absoluteUrl(RESUME_PATH)}): One-page PDF résumé`,
    '',
    '## Articles',
    '',
    ...articles.map((article) => `- [${article.title}](${absoluteUrl(`/blog/${article.slug}/index.md`)}): ${article.summary}`),
    '',
    '## Profiles',
    '',
    ...PROFILES.map((profile) => `- [${profile.label}](${profile.href})`),
    '',
    '## Optional',
    '',
    `- [Full site content](${absoluteUrl('/llms-full.txt')}): About, experience, projects and all articles in one file`,
    '',
  ]
  return lines.join('\n')
}

export function buildLlmsFullTxt({ articles, projects, about, experience, description }) {
  const out = [
    `# ${PERSON_NAME}`,
    '',
    `> ${description}`,
    '',
    `Website: ${absoluteUrl('/')}`,
    ...PROFILES.map((profile) => `${profile.label}: ${profile.href}`),
    `Résumé (PDF): ${absoluteUrl(RESUME_PATH)}`,
    '',
    '## About',
    '',
    `${about.role}`,
    '',
    about.intro,
    '',
    `## Experience (${absoluteUrl('/#experience')})`,
    '',
  ]

  for (const entry of experience) {
    out.push(`### ${entry.title}, ${entry.organization}`, '')
    out.push(`- Period: ${entry.period}${entry.duration ? ` (${entry.duration})` : ''}`)
    for (const detail of [entry.employmentType, entry.location].filter(Boolean)) out.push(`- ${detail}`)
    out.push('', entry.description, '')
    for (const highlight of entry.highlights ?? []) out.push(`- ${highlight}`)
    if (entry.meta?.length) out.push('', `Focus areas: ${entry.meta.join(', ')}`)
    out.push('')
  }

  out.push(`## Projects (${absoluteUrl('/#projects')})`, '')
  for (const project of projects) {
    out.push(`### ${project.title}`, '', `- Period: ${project.period}`)
    if (project.meta?.length) out.push(`- Topics: ${project.meta.join(', ')}`)
    if (project.technologies?.length) out.push(`- Technologies: ${project.technologies.map((tech) => tech.name).join(', ')}`)
    out.push('', project.description, '')
    for (const link of project.links ?? []) out.push(`- [${link.label}](${link.href})`)
    if (project.links?.length) out.push('')
  }

  out.push(`## Articles (${absoluteUrl('/blog/')})`, '')
  for (const article of articles) {
    out.push('---', '', articleMarkdown(article).replace(/^# /, '### '), '')
  }

  return `${out.join('\n').replace(/\n{3,}/g, '\n\n')}\n`
}
