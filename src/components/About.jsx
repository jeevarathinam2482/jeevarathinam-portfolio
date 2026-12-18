import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { CompassRose } from './Icons.jsx'

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="about__visual">
          <div className="portrait">
            <div className="portrait__inner">
              <img
                src="/assets/images/pirate-captain-640.webp"
                srcSet="/assets/images/pirate-captain-640.webp 640w, /assets/images/pirate-captain-1024.webp 1024w"
                sizes="(min-width: 980px) 420px, (min-width: 640px) 380px, 82vw"
                width="1024"
                height="1024"
                alt="Hand-drawn storybook illustration of a pirate captain in a tricorn hat, eye patch and long coat, standing against an aged parchment background. Used as Jeevarathinam's illustrated avatar."
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="portrait__tag">The captain · illustrated avatar</span>
          </div>
          <div className="about__seal" aria-hidden="true">
            <CompassRose className="about__seal-rose" />
            <span>
              VIT
              <br />
              Vellore
            </span>
          </div>
        </Reveal>

        <Reveal className="about__content" delay={110}>
          <SectionHeading
            id="about-title"
            eyebrow="I. The Captain"
            title={
              <>
                Meet the <span className="accent">captain</span>
              </>
            }
          />
          <div className="about__bio">
            <p className="about__lead">
              I&apos;m Jeevarathinam, a second-year Integrated M.Tech Software Engineering student
              at VIT Vellore.
            </p>
            <p>
              I&apos;m interested in software development, AI-assisted building, digital products
              and entrepreneurship.
            </p>
            <p>
              I enjoy turning ideas into practical solutions, experimenting with modern development
              tools and building websites and applications that solve real-world problems.
            </p>
            <p>
              Beyond academics, I&apos;m working towards building my own digital solutions business
              and becoming an independent technology entrepreneur.
            </p>
          </div>

          <dl className="about__facts">
            <div>
              <dt>Based at</dt>
              <dd>VIT Vellore, Tamil Nadu</dd>
            </div>
            <div>
              <dt>Currently</dt>
              <dd>Second year · Integrated M.Tech</dd>
            </div>
            <div>
              <dt>Building</dt>
              <dd>Ravtrix &amp; ResolveX</dd>
            </div>
            <div>
              <dt>Exploring</dt>
              <dd>AI-assisted development</dd>
            </div>
          </dl>

          <p className="about__sign">— Jeevarathinam</p>
        </Reveal>
      </div>
    </section>
  )
}
