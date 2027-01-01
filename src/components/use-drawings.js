import { useEffect } from 'react'

/**
 * Plays every `data-drawing` element once, the first time it is scrolled to, or
 * with `data-drawing="late"` when it reaches the middle of the window.
 * Drawings are hidden here rather than in CSS, and only while they are still
 * off screen, so nothing flashes on load and everything is visible without
 * JavaScript, in print, or when the visitor asks for less motion.
 */
export function useDrawings() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const observers = ['-18%', '-50%'].map((bottom) => new IntersectionObserver((entries, observer) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        target.setAttribute('data-draw', 'in')
      }
      // The top margin counts drawings that were jumped over as seen.
    }, { rootMargin: `1000000px 0px ${bottom} 0px` }))

    const waiting = [...document.querySelectorAll('[data-drawing]')]
      .filter((drawing) => drawing.getBoundingClientRect().top >= window.innerHeight)

    for (const drawing of waiting) {
      drawing.setAttribute('data-draw', 'waiting')
      observers[drawing.dataset.drawing === 'late' ? 1 : 0].observe(drawing)
    }

    return () => {
      for (const observer of observers) observer.disconnect()
      for (const drawing of waiting) drawing.removeAttribute('data-draw')
    }
  }, [])
}
