import { useEffect, useState } from 'react'
import { normalizePath, withBasePath } from '../site-url'

const items = [
  { label: 'About', href: '/' },
  { label: 'Projects', href: '/#projects', section: 'projects' },
  { label: 'Experience', href: '/#experience', section: 'experience' },
  { label: 'Blog', href: '/blog/' },
]

/**
 * Whether the header is over the painting or a close-up of it: white there, navy
 * on the page. A close-up under the header is marked, which shows its shade.
 * The headline is cut off below the header where the browser can do that (see
 * home.css). Elsewhere the header changes as soon as the headline reaches it.
 */
function useOverPainting(onPainting) {
  const [overOpening, setOverOpening] = useState(onPainting)
  const [overDetail, setOverDetail] = useState(false)

  useEffect(() => {
    if (!onPainting) return undefined

    const header = document.querySelector('.site-nav').offsetHeight
    const headlineIsCut = CSS.supports('animation-timeline: view()')
    const observer = new IntersectionObserver(
      ([entry]) => setOverOpening(headlineIsCut ? entry.isIntersecting : entry.intersectionRatio === 1),
      { rootMargin: `-${header}px 0px 1000000px 0px`, threshold: [0, 1] },
    )
    observer.observe(document.querySelector(headlineIsCut ? '.scene' : '.scene-words'))

    // A line at the header's lower edge, placed again when the window changes.
    let details
    function watchDetails() {
      details?.disconnect()
      details = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          target.parentElement.toggleAttribute('data-under-header', isIntersecting)
        }
        setOverDetail(Boolean(document.querySelector('[data-under-header]')))
      }, { rootMargin: `-${header}px 0px -${window.innerHeight - header - 1}px 0px` })
      for (const edge of document.querySelectorAll('.detail-under-header')) details.observe(edge)
    }
    watchDetails()
    window.addEventListener('resize', watchDetails)

    return () => {
      observer.disconnect()
      details.disconnect()
      window.removeEventListener('resize', watchDetails)
    }
  }, [onPainting])

  return overOpening || overDetail
}

/** The id of the home page section being read, or null above the first one. */
function useCurrentSection(isHome) {
  const [section, setSection] = useState()

  useEffect(() => {
    if (!isHome) return undefined

    const sections = items.flatMap((item) => (item.section ? [document.getElementById(item.section)] : []))
    const started = new Set()
    // The area reaches from 40% down the window to far above it, so a section stays
    // "started" once passed, and a jump over several sections is still noticed.
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) started.add(target)
        else started.delete(target)
      }
      setSection(sections.findLast((element) => started.has(element))?.id ?? null)
    }, { rootMargin: '1000000px 0px -60% 0px' })
    for (const element of sections) observer.observe(element)
    return () => observer.disconnect()
  }, [isHome])

  return section
}

/** On Home, links to the top scroll there instead of loading the page again. */
function scrollToTop(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  window.scrollTo({ top: 0 })
  window.history.replaceState(window.history.state, '', window.location.pathname)
}

export default function Navbar({ currentPath = typeof window !== 'undefined' ? window.location.pathname : '/', onPainting = false }) {
  const path = normalizePath(currentPath)
  const isHome = path === '/'
  const overPainting = useOverPainting(onPainting)
  const currentSection = useCurrentSection(isHome)

  function isCurrent({ href, section }) {
    if (section) return isHome && currentSection === section
    if (href === '/') return isHome && !currentSection
    const itemPath = normalizePath(href)
    return path === itemPath || path.startsWith(`${itemPath}/`)
  }

  return (
    <header
      className={[
        'site-nav',
        onPainting && 'site-nav--overlay',
        overPainting && 'is-over-painting',
        currentSection !== undefined && 'is-following',
      ].filter(Boolean).join(' ')}
    >
      <div className="site-nav-inner wrap">
        <a className="site-nav-name" href={withBasePath('/')} onClick={isHome ? scrollToTop : undefined}>Karim Ben Boubaker</a>
        <nav aria-label="Primary navigation">
          <ul className="site-nav-list">
            {items.map((item) => {
              const current = isCurrent(item)

              return (
                <li key={item.label}>
                  <a
                    className="site-nav-link"
                    href={withBasePath(item.href)}
                    aria-current={current ? (isHome ? 'location' : 'page') : undefined}
                    onClick={isHome && item.href === '/' ? scrollToTop : undefined}
                  >
                    {item.label}
                    {current && <span className="site-nav-indicator" aria-hidden="true" />}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
