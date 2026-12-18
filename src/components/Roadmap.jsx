import { roadmap } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { CompassRose } from './Icons.jsx'

export default function Roadmap() {
  return (
    <section id="roadmap" className="section roadmap" aria-labelledby="roadmap-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="roadmap-title"
            eyebrow="VI. The Next Horizon"
            title={
              <>
                The next <span className="accent">horizon</span>
              </>
            }
            intro="A direction rather than a promise — the waters I'm working towards, one checkpoint at a time."
          />
        </Reveal>

        <Reveal className="roadmap__chart" delay={100}>
          <CompassRose className="roadmap__rose" />
          <ol className="roadmap__stops">
            {roadmap.map((step, index) => (
              <li className="stop" key={step.title}>
                <span className="stop__dot" aria-hidden="true">
                  <i />
                </span>
                <span className="stop__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.note}</p>
                <span className="stop__tag">{step.tag}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <p className="roadmap__note">
          Long-term ambitions are goals in progress — not claims of work already done.
        </p>
      </div>
    </section>
  )
}
