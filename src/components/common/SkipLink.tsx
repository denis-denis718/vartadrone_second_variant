/**
 * Skip link component for accessibility
 * Allows keyboard users to skip navigation and go directly to main content
 */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="skip-link"
    >
      Skip to main content
    </a>
  )
}
