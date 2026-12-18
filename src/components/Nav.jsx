import { useEffect, useRef, useState } from 'react'
import { navLinks, profile } from '../data/content.js'
import {
  CloseIcon,
  CompassMark,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
} from './Icons.jsx'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('top')
  const [progress, setProgress] = useState(0)
  const menuRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        raf = 0
        const y = window.scrollY
        setScrolled(y > 28)
        const doc = document.documentElement
        const max = doc.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const ids = ['top', ...navLinks.map((link) => link.id)]
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!('IntersectionObserver' in window) || sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    document.body.classList.add('modal-open')
    const menu = menuRef.current
    const getFocusable = () =>
      menu ? Array.from(menu.querySelectorAll('a[href], button:not([disabled])')) : []
    const first = getFocusable()[0]
    if (first) first.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const items = getFocusable()
      if (items.length === 0) return
      const firstItem = items[0]
      const lastItem = items[items.length - 1]
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault()
        lastItem.focus()
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault()
        firstItem.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('modal-open')
      if (previous && typeof previous.focus === 'function') previous.focus()
    }
  }, [open])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 981px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`.trim()}>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="container nav__inner">
        <a className="brand" href="#top" aria-label="Jeevarathinam — back to top" onClick={closeMenu}>
          <span className="brand__mark">
            <CompassMark />
          </span>
          <span className="brand__text">
            <strong>Jeevarathinam</strong>
            <small>Software engineering student</small>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? 'is-active' : ''}
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a
            className="icon-btn nav__github"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            title="GitHub"
          >
            <GitHubIcon size={18} />
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu ${open ? 'is-open' : ''}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
      >
        <div className="mobile-menu__inner">
          <p className="eyebrow">Chart your course</p>
          <nav className="mobile-menu__links" aria-label="Mobile primary">
            {navLinks.map((link, index) => (
              <a key={link.id} href={`#${link.id}`} onClick={closeMenu}>
                <span aria-hidden="true">0{index + 1}</span>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu__foot">
            <a className="mobile-menu__mail" href={`mailto:${profile.email}`}>
              <MailIcon size={16} />
              {profile.email}
            </a>
            <div className="mobile-menu__socials">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon size={16} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon size={16} /> LinkedIn
              </a>
              <a href={profile.nandui} target="_blank" rel="noopener noreferrer">
                NANDUI.in
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
