import Navbar from './Navbar'
import Footer from './Footer'
import { useDrawings } from './use-drawings'

/**
 * Outer frame of every route: skip link, header, main landmark and footer.
 * `headerOnPainting` lays the header over the painting that opens the page.
 */
export default function PageShell({ currentPath, className = '', labelledBy, headerOnPainting = false, children }) {
  useDrawings()

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar currentPath={currentPath} onPainting={headerOnPainting} />
      {headerOnPainting && <div className="header-blur" aria-hidden="true"><i /><i /><i /></div>}
      <main id="main-content">
        <article className={className} aria-labelledby={labelledBy}>
          {children}
        </article>
      </main>
      <Footer />
    </>
  )
}
