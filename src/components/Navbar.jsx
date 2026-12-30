import { normalizePath, withBasePath } from '../site-url'

const items = [
  { label: 'About', href: '/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Blog', href: '/blog/' },
]

export default function Navbar({ currentPath = typeof window !== 'undefined' ? window.location.pathname : '/' }) {
  const path = normalizePath(currentPath)

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <a className="site-nav-name" href={withBasePath('/')}>Karim Ben Boubaker</a>
        <nav aria-label="Primary navigation">
          <ul className="site-nav-list">
            {items.map(({ label, href }) => {
              const itemPath = normalizePath(href)
              const isCurrent = path === itemPath || (itemPath !== '/' && path.startsWith(`${itemPath}/`))

              return (
                <li key={label}>
                  <a className="site-nav-link" href={withBasePath(href)} aria-current={isCurrent ? 'page' : undefined}>
                    {label}
                    {isCurrent && <span className="site-nav-indicator" aria-hidden="true" />}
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
