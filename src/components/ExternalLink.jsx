/** Link that opens in a new tab and says so, both visually and to screen readers. */
export default function ExternalLink({ children, ...props }) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <svg className="external-icon" viewBox="6 6 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}
