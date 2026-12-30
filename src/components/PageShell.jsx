import Navbar from './Navbar'
import Footer from './Footer'
import { useScrollReveal } from './use-scroll-reveal'

/**
 * Outer frame of every route: skip link, header, main landmark and footer.
 * Pages share one width; `variant="article"` uses the narrower reading column.
 */
export default function PageShell({ currentPath, variant, className = '', labelledBy, children }) {
  useScrollReveal()

  const pageClassName = ['page-shell', variant === 'article' && 'page-shell--article', className].filter(Boolean).join(' ')

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar currentPath={currentPath} />
      <main id="main-content">
        <article className={pageClassName} aria-labelledby={labelledBy}>
          {children}
        </article>
      </main>
      <Footer />
    </>
  )
}
