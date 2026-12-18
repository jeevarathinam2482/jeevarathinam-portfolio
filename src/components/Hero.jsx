import { useEffect, useRef } from 'react'
import { profile } from '../data/content.js'
import {
  ArrowDown,
  ArrowUpRight,
  CompassMark,
  CompassRose,
  GitHubIcon,
} from './Icons.jsx'
import Waves from './Waves.jsx'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0

    const update = () => {
      raf = 0
      const y = window.scrollY
      if (reduced.matches || y > window.innerHeight * 1.25) {
        hero.style.setProperty('--parallax', '0px')
        return
      }
      hero.style.setProperty('--parallax', `${y}px`)
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="top" className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__lines" />
        <CompassRose className="hero__rose" />
        <div className="hero__glow" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span>Software Engineering Student</span>
            <span aria-hidden="true">·</span>
            <span>Aspiring Software Developer</span>
            <span aria-hidden="true">·</span>
            <span>Founder of Ravtrix</span>
          </p>

          <h1 id="hero-title" className="hero__title">
            <span>Curious minds.</span>
            <span>Bold ideas.</span>
            <em>
              Software that solves
              <br />
              real problems.
            </em>
          </h1>

          <p className="hero__lede">
            I&apos;m a software engineering student passionate about building practical digital
            solutions, exploring AI-powered development and turning ideas into working products.
          </p>

          <div className="hero__actions">
            <a className="btn btn--ink" href="#projects">
              Explore my work <ArrowUpRight size={16} />
            </a>
            <a className="btn btn--ghost" href="#about">
              About me
            </a>
            <a className="link-arrow hero__connect" href="#contact">
              Let&apos;s connect <ArrowUpRight size={15} />
            </a>
            <a
              className="icon-btn hero__github"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              title="GitHub"
            >
              <GitHubIcon size={19} />
            </a>
          </div>

          <div className="hero__facts" aria-label="Highlights">
            <div>
              <span>Aspiring developer</span>
              <strong>Practical builder</strong>
            </div>
            <div>
              <span>Founder</span>
              <strong>Ravtrix</strong>
            </div>
            <div>
              <span>Partner Program</span>
              <strong>NANDUI.in</strong>
            </div>
          </div>
        </div>

        <div className="hero__scene" aria-hidden="true">
          <div className="hero__ring" />
          <div className="hero__ship-wrap">
            <img
              className="hero__ship"
              src="/assets/images/pirate-ship-800.webp"
              srcSet="/assets/images/pirate-ship-800.webp 800w, /assets/images/pirate-ship-1400.webp 1400w"
              sizes="(min-width: 1100px) 40vw, (min-width: 700px) 52vw, 78vw"
              width="1400"
              height="1429"
              alt=""
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <div className="hero__seal">
            <CompassRose className="hero__seal-rose" />
            <span>
              Charted by
              <strong>Jeevarathinam</strong>
            </span>
          </div>
          <div className="hero__note">
            <CompassMark className="hero__note-mark" />
            <span>Voyage log · 2026</span>
          </div>
        </div>
      </div>

      <div className="hero__sea" aria-hidden="true">
        <Waves />
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to the About section">
        <span>Set sail</span>
        <ArrowDown size={16} />
      </a>
    </section>
  )
}
