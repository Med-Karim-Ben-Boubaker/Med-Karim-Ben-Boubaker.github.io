import capri1600 from '../assets/painting/capri-1600.webp'
import capri2600 from '../assets/painting/capri-2600.webp'
import capri3600 from '../assets/painting/capri-3600.webp'
import { outerContours, outline } from '../content/survey-paths'
import Drawing from './Drawing'

const firstContour = 3 // after the horizon and the outline

const survey = [
  // The horizon, on both sides of the rock.
  { d: 'M556 517H-40', o: 0.32 },
  { d: 'M1134 517H1440', o: 0.32 },
  { d: outline, o: 0.5, stroke: 'var(--pen-on-rock)' },
  ...outerContours.left.map((d, index) => ({ d, i: firstContour + index, stroke: 'url(#contour-left)' })),
  ...outerContours.right.map((d, index) => ({ d, i: firstContour + index, stroke: 'url(#contour-right)' })),
]

/**
 * The opening: the painting across the page, contour lines that draw
 * themselves on it, and `children` (the headline) on the dark rock. Everything
 * is placed in the painting's own coordinates, so it stays together at any size.
 */
export default function PaintedScene({ children }) {
  return (
    <div className="scene">
      <div className="scene-canvas">
        <img
          className="scene-paint"
          src={capri1600}
          srcSet={`${capri1600} 1600w, ${capri2600} 2600w, ${capri3600} 3600w`}
          sizes="max(115.3vw, 1150px)"
          width="1600"
          height="994"
          fetchPriority="high"
          decoding="async"
          alt="Oil painting of a tall, lonely rock rising from a calm sea off Capri at dusk, with a sailing ship on the horizon and a rowing boat to the right."
        />
        {/* The view box matches the picture's crop, in the units of survey-paths.js. */}
        <Drawing viewBox="6.2 6.2 1387.7 862.4" lines={survey} opening>
          <defs>
            {/* The lines fade out under the menu. On the right they end in the water,
                on the left they run on below the painting, into the page. */}
            <linearGradient id="contour-left" gradientUnits="userSpaceOnUse" x1="0" y1="52" x2="0" y2="1110">
              <stop className="pen-stop" offset="0" stopOpacity="0" />
              <stop className="pen-stop" offset=".084" stopOpacity=".34" />
              <stop className="pen-stop" offset=".772" stopOpacity=".34" />
              <stop className="pen-stop" offset="1" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="contour-right" gradientUnits="userSpaceOnUse" x1="0" y1="52" x2="0" y2="686">
              <stop className="pen-stop" offset="0" stopOpacity="0" />
              <stop className="pen-stop" offset=".14" stopOpacity=".34" />
              <stop className="pen-stop" offset=".8" stopOpacity=".34" />
              <stop className="pen-stop" offset="1" stopOpacity="0" />
            </linearGradient>
          </defs>
        </Drawing>
        <div className="scene-shade" />
        <div className="scene-words">{children}</div>
      </div>
    </div>
  )
}
