import { useEffect, useRef, useState } from 'react'
import { gallery, nav, profile } from '../content.js'

const links = nav.filter((item) => item.href !== '#gallery' || gallery.length > 0)
const sectionIds = [...links.map((item) => item.href), '#contact']
// Keep in step with the menu breakpoint in styles.css.
const DESKTOP = '(min-width: 901px)'

// The section currently under the header, for the "you are here" marker.
function useCurrentSection() {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = sectionIds.filter((id) => document.querySelector(id)?.getBoundingClientRect().top <= line)
      setCurrent(atEnd ? '#contact' : (passed.at(-1) ?? ''))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return current
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const navRef = useRef(null)
  const current = useCurrentSection()
  const close = () => setOpen(false)

  // While the menu is open: lock the page, move focus in, and allow Escape.
  useEffect(() => {
    if (!open) return
    const background = document.querySelectorAll('main, footer')
    background.forEach((element) => (element.inert = true))
    document.body.style.overflow = 'hidden'
    navRef.current.querySelector('a').focus()

    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current.focus()
    }
    const desktop = window.matchMedia(DESKTOP)
    const onResize = (event) => event.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)

    return () => {
      background.forEach((element) => (element.inert = false))
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  const linkProps = (href) => ({
    href,
    onClick: close,
    'aria-current': current === href ? 'location' : undefined,
  })

  return (
    <header className="header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="header__bar">
        <a className="brand" href="#top" onClick={close}>
          <span className="brand__mark" aria-hidden="true" />
          {profile.name}
        </a>

        <nav ref={navRef} id="site-nav" className={`nav${open ? ' nav--open' : ''}`} aria-label="Main">
          {links.map((item) => (
            <a key={item.href} {...linkProps(item.href)}>
              {item.label}
            </a>
          ))}
          <a className="nav__contact" {...linkProps('#contact')}>
            Contact
          </a>
        </nav>

        <div className="header__actions">
          <a className="header__cta" {...linkProps('#contact')}>
            Collaborate
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>
      {open && <div className="scrim" onClick={close} aria-hidden="true" />}
    </header>
  )
}
