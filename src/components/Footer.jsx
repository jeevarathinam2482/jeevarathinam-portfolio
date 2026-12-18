import { navLinks, profile } from '../data/content.js'
import { ArrowUp, CompassMark, GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a className="brand brand--footer" href="#top" aria-label="Jeevarathinam — back to top">
            <span className="brand__mark">
              <CompassMark />
            </span>
            <span className="brand__text">
              <strong>Jeevarathinam</strong>
              <small>Software engineering student</small>
            </span>
          </a>
          <p>
            Curious minds. Bold ideas. Software that solves real problems. Building practical
            projects, learning in public and growing a digital solutions studio for local
            businesses.
          </p>
        </div>

        <div className="footer__cols">
          <div>
            <h3>Chart</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Find me</h3>
            <ul>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon size={14} /> GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon size={14} /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>
                  <MailIcon size={14} /> Email
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Ventures</h3>
            <ul>
              <li>
                <a href="#ventures">Ravtrix</a>
              </li>
              <li>
                <a href={profile.nandui} target="_blank" rel="noopener noreferrer">
                  NANDUI.in
                </a>
              </li>
              <li>
                <a href={profile.tailors} target="_blank" rel="noopener noreferrer">
                  Sri Bharathi Tailors
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Jeevarathinam. Built with React + Vite, charted with care.</p>
        <p className="footer__motto">Voyage log · Vellore, Tamil Nadu</p>
        <a className="footer__top" href="#top">
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  )
}
