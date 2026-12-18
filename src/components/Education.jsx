import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { GraduationCapIcon, MapPinIcon } from './Icons.jsx'

export default function Education() {
  return (
    <section id="education" className="section education" aria-labelledby="education-title">
      <div className="container education__grid">
        <Reveal className="education__map">
          <div className="map-frame">
            <img
              src="/assets/images/treasure-map-520.webp"
              srcSet="/assets/images/treasure-map-520.webp 520w, /assets/images/treasure-map-768.webp 768w"
              sizes="(min-width: 980px) 400px, 84vw"
              width="768"
              height="1024"
              alt="Illustrated treasure map with a compass rose, islands, palm trees, a lighthouse and dotted sailing routes on aged parchment."
              loading="lazy"
              decoding="async"
            />
            <div className="map-pin">
              <span className="map-pin__dot" aria-hidden="true" />
              <span className="map-pin__label">
                <strong>VIT Vellore</strong>
                <small>Academic destination</small>
              </span>
            </div>
            <span className="map-frame__note">Illustrated chart · not a campus map</span>
          </div>
        </Reveal>

        <Reveal className="education__content" delay={110}>
          <SectionHeading
            id="education-title"
            eyebrow="V. Academic Journey"
            title={
              <>
                The academic <span className="accent">voyage</span>
              </>
            }
            intro="A clear destination, with plenty of ocean still to cross."
          />

          <div className="edu-card">
            <div className="edu-card__top">
              <span className="edu-card__icon" aria-hidden="true">
                <GraduationCapIcon size={24} />
              </span>
              <span className="badge badge--gold">Second year</span>
            </div>
            <h3>Vellore Institute of Technology</h3>
            <p className="edu-card__degree">Integrated M.Tech · Software Engineering</p>
            <p className="edu-card__loc">
              <MapPinIcon size={15} /> Vellore, Tamil Nadu, India
            </p>

            <dl className="edu-card__grid">
              <div>
                <dt>Programme</dt>
                <dd>Integrated M.Tech</dd>
              </div>
              <div>
                <dt>Discipline</dt>
                <dd>Software Engineering</dd>
              </div>
              <div>
                <dt>Current year</dt>
                <dd>Second year</dd>
              </div>
              <div>
                <dt>Institution</dt>
                <dd>VIT, Vellore</dd>
              </div>
            </dl>
          </div>

          <p className="education__note">
            Alongside coursework, I&apos;m building practical projects, running Ravtrix as an
            early-stage studio and learning through the NANDUI.in Partner Program.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
