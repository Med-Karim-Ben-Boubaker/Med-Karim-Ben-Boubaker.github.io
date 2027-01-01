import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import './styles/home.css'
import './styles/pages.css'
import './styles/article-content.css'
import './styles/motion.css'
import App from './App.jsx'
import { loadRouteData } from './route-pages.js'

async function start() {
  const rootElement = document.getElementById('root')
  const { pages, articles } = await loadRouteData(window.location.pathname)
  const app = (
    <StrictMode>
      <App pages={pages} articles={articles} />
    </StrictMode>
  )

  if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, app)
  } else {
    createRoot(rootElement).render(app)
  }
}

// iOS Safari only shows pressed states once a touch listener exists.
document.addEventListener('touchstart', () => {}, { passive: true })

start()

// Jumps within a page scroll smoothly (see motion.css). Only from here on, so that
// arriving at a section from another page doesn't scroll through everything above it.
window.addEventListener('load', () => {
  setTimeout(() => document.documentElement.classList.add('is-loaded'))
})
