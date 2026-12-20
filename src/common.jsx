export function Kicker({ children }) {
  return <div className="kicker mono"><span className="slashes" aria-hidden="true"><i /><i /><i /></span>{children}</div>
}

export function GitHubIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 .3C5.4.3 0 5.7 0 12.3c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.4c-3.3.7-4-1.4-4-1.4-.6-1.3-1.4-1.7-1.4-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.3-3.2-.1-.3-.6-1.6.1-3.2 0 0 1-.4 3.3 1.2a11.8 11.8 0 0 1 6.1 0c2.3-1.6 3.3-1.2 3.3-1.2.7 1.6.2 2.9.1 3.2.9.8 1.3 1.9 1.3 3.2 0 4.7-2.8 5.7-5.5 6 .5.4.8 1.1.8 2.2V23c0 .3.2.7.8.6a12 12 0 0 0 8.2-11.4C24 5.7 18.6.3 12 .3Z" />
    </svg>
  )
}

export function Heading({ label, children, actions }) {
  return (
    <div className="section-heading">
      <div>
        <Kicker>{label}</Kicker>
        <h2>{children}<span className="period">.</span></h2>
      </div>
      {actions}
    </div>
  )
}
