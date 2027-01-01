import ship1200 from '../assets/painting/ship-1200.webp'
import ship1590 from '../assets/painting/ship-1590.webp'
import surf1200 from '../assets/painting/surf-1200.webp'
import surf2300 from '../assets/painting/surf-2300.webp'
import { shipLines, surfLines } from '../content/survey-paths'
import Drawing from './Drawing'

const onRock = 'var(--pen-on-rock)'

const details = {
  surf: {
    src: surf1200,
    srcSet: `${surf1200} 1200w, ${surf2300} 2300w`,
    alt: 'Detail of the painting: green surf breaking between dark rocks.',
    crop: 'xMidYMid slice',
    lines: [
      ...surfLines.edges.map((d) => ({ d, o: 0.5, stroke: onRock })),
      ...surfLines.contours.map((d) => ({ d, o: 0.34, stroke: onRock })),
    ],
  },
  ship: {
    src: ship1200,
    srcSet: `${ship1200} 1200w, ${ship1590} 1590w`,
    alt: 'Detail of the painting: a sailing ship on the hazy horizon.',
    crop: 'xMaxYMid slice',
    lines: [
      ...shipLines.horizon.map((d) => ({ d, o: 0.32 })),
      ...shipLines.contours.map((d, index) => ({ d, i: 1 + (index >> 1), stroke: 'url(#contour-ship)' })),
    ],
  },
}

/**
 * A close-up of the painting's brushwork between two sections. It opens from a
 * hairline to the full band while it is scrolled into view, and lines draw
 * themselves over it once it is partly open (see home.css and motion.css).
 * `crop` places the lines like `object-fit` and `object-position` place the picture.
 */
export default function PaintingDetail({ name }) {
  const { src, srcSet, alt, crop, lines } = details[name]

  return (
    <div className={`detail detail--${name}`}>
      <div className="detail-frame">
        <div className="detail-picture">
          <img src={src} srcSet={srcSet} sizes="max(100vw, 750px)" width="1200" height="480" loading="lazy" decoding="async" alt={alt} />
          <Drawing viewBox="0 0 1200 480" preserveAspectRatio={crop} lines={lines} data-drawing="late">
            {name === 'ship' && (
              <defs>
                {/* The contours fade out in the water. */}
                <linearGradient id="contour-ship" gradientUnits="userSpaceOnUse" x1="0" y1="330" x2="0" y2="450">
                  <stop className="pen-stop" offset="0" stopOpacity=".32" />
                  <stop className="pen-stop" offset="1" stopOpacity="0" />
                </linearGradient>
              </defs>
            )}
          </Drawing>
        </div>
      </div>
      <div className="scene-shade" />
      <span className="detail-under-header" />
    </div>
  )
}
