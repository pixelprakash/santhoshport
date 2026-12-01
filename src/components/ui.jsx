import { useEffect, useRef, useState } from 'react'

// Square arrow + text button.
export function ArrowLink({ href, children, solid = false }) {
  const external = href.startsWith('http')
  return (
    <a
      className={`arrow-link${solid ? ' arrow-link--solid' : ''}`}
      href={href}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
    >
      <span className="arrow-link__icon" aria-hidden="true">→</span>
      <span className="arrow-link__text">{children}</span>
    </a>
  )
}

// Fades content in the first time it scrolls into view.
export function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal${shown ? ' is-shown' : ''} ${className}`}>
      {children}
    </div>
  )
}

// Section with a small label in the left column and content on the right.
export function Section({ id, label, tone = '', children }) {
  return (
    <section id={id} className={`section ${tone}`}>
      <div className="wrap section__grid">
        <p className="label">{label}</p>
        <Reveal className="section__body">{children}</Reveal>
      </div>
    </section>
  )
}
