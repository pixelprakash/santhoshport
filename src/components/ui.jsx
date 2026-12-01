// Announces links that open a new tab to screen reader users.
export function NewTabHint() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

export const externalProps = { target: '_blank', rel: 'noreferrer' }

// Square arrow + text button.
export function ArrowLink({ href, children, solid = false }) {
  const external = href.startsWith('http')
  return (
    <a className={`arrow-link${solid ? ' arrow-link--solid' : ''}`} href={href} {...(external && externalProps)}>
      <span className="arrow-link__icon" aria-hidden="true">{external ? '↗' : '→'}</span>
      <span className="arrow-link__text">
        {children}
        {external && <NewTabHint />}
      </span>
    </a>
  )
}

// Section with a small label in the left column and content on the right.
export function Section({ id, label, tone = '', children }) {
  return (
    <section id={id} className={`section ${tone}`}>
      <div className="wrap section__grid">
        <p className="label">{label}</p>
        <div className="section__body">{children}</div>
      </div>
    </section>
  )
}
