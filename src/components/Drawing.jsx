/**
 * A line drawing that draws itself once, when it is first seen.
 * `lines` are { d, o, stroke, i } (path data, opacity, optional stroke
 * and place in the order of drawing). Drawings
 * at the top of a page pass `opening` and play from the first paint in CSS;
 * the others wait for use-drawings.js. Styles are in src/styles/motion.css.
 */
export default function Drawing({ lines, viewBox, className = '', opening = false, children, ...props }) {
  return (
    <svg
      className={`drawing ${className}`.trim()}
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      {...(opening ? { 'data-draw': 'opening' } : null)}
      {...props}
    >
      {children}
      {lines.map(({ d, o, stroke, i }, index) => (
        <path key={index} pathLength="1" d={d} opacity={o} stroke={stroke} style={{ '--i': i ?? index }} />
      ))}
    </svg>
  )
}
