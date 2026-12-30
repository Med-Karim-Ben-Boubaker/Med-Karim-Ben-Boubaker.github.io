import { useEffect } from 'react'

const REVEAL_SELECTOR = '.article-list-item, .role-list > li, .featured-projects > li, .project-card, .experience-entry'
const MAX_STAGGER_STEPS = 3

/**
 * Rows below the fold rise in once, the first time they are scrolled to. The
 * look is in src/styles/motion.css; this only sets `data-reveal`.
 *
 * Rows are hidden here rather than in CSS, and only while they are still off
 * screen, so nothing flashes on load and everything is visible without
 * JavaScript or when the visitor asks for less motion.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const waiting = [...document.querySelectorAll(REVEAL_SELECTOR)]
      .filter((row) => row.getBoundingClientRect().top >= window.innerHeight)

    const finish = (row) => {
      row.removeAttribute('data-reveal')
      row.style.removeProperty('--reveal-step')
    }

    // The top margin counts rows that were jumped over (End key, #links) as
    // seen, so scrolling back up never meets an empty gap.
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }, index) => {
        observer.unobserve(target)
        target.style.setProperty('--reveal-step', Math.min(index, MAX_STAGGER_STEPS))
        target.setAttribute('data-reveal', 'in')
        target.addEventListener('animationend', (event) => {
          if (event.target === target) finish(target)
        })
      })
    }, { rootMargin: '1000000px 0px -40px 0px' })

    waiting.forEach((row) => {
      row.setAttribute('data-reveal', 'waiting')
      observer.observe(row)
    })

    return () => {
      observer.disconnect()
      waiting.forEach(finish)
    }
  }, [])
}
