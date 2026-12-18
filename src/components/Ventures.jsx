import { profile, services } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import {
  ArrowUpRight,
  ExternalIcon,
  InfoIcon,
  LinkedInIcon,
} from './Icons.jsx'

const CLIENTS = ['Salons', 'Clinics', 'Tailoring businesses', 'Local service providers', 'Small businesses']

export default function Ventures() {
  return (
    <section id="ventures" className="section ventures" aria-labelledby="ventures-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="ventures-title"
            eyebrow="III. The Venture"
            title={
              <>
                Building <span className="accent">Ravtrix</span>
              </>
            }
            intro="An early-stage digital solutions agency with a straightforward goal: help local businesses establish and improve their presence online."
          />
        </Reveal>

        <Reveal className="ravtrix-panel">
          <div className="ravtrix-panel__copy">
            <div className="ravtrix-logo">
              <span className="ravtrix-logo__mark" aria-hidden="true">
                R
              </span>
              <span className="ravtrix-logo__text">
                <strong>RAVTRIX</strong>
                <small>Digital solutions studio</small>
              </span>
            </div>

            <h3 className="ravtrix-panel__claim">
              Websites and digital solutions that help local businesses <em>grow</em>.
            </h3>
            <p className="ravtrix-panel__desc">
              Ravtrix focuses on helping local businesses establish and improve their digital
              presence — from a first website and a bookable appointment flow to the everyday
              details that make a business easy to find and easy to trust.
            </p>

            <ul className="client-tags" aria-label="Who Ravtrix is built for">
              {CLIENTS.map((client) => (
                <li key={client}>{client}</li>
              ))}
            </ul>

            <div className="ravtrix-panel__meta">
              <span className="badge badge--gold">Early-stage studio</span>
              <span className="ravtrix-panel__founder">Founded by Jeevarathinam</span>
            </div>
          </div>

          <div className="ravtrix-panel__mock">
            <div
              className="mock"
              role="img"
              aria-label="Illustrative website mockup for a neighbourhood salon concept, showing a browser window with a navy hero panel, a booking button and service categories. This is a design concept, not a client project."
            >
              <div className="mock__bar">
                <i />
                <i />
                <i />
                <span>ravtrix · studio concept</span>
              </div>
              <div className="mock__site">
                <div className="mock__nav">
                  <strong>Serene Studio</strong>
                  <span>Services&nbsp;&nbsp;About&nbsp;&nbsp;Visit</span>
                </div>
                <div className="mock__hero">
                  <div>
                    <p>Neighbourhood salon · concept</p>
                    <h4>
                      Care that feels
                      <br />
                      <em>close to home.</em>
                    </h4>
                    <span className="mock__btn">Book a visit</span>
                  </div>
                  <div className="mock__art">
                    <span className="mock__art-sun" />
                    <span className="mock__art-arch" />
                    <span className="mock__art-leaf mock__art-leaf--a" />
                    <span className="mock__art-leaf mock__art-leaf--b" />
                  </div>
                </div>
                <div className="mock__strip">
                  <span>Hair</span>
                  <span>Skin</span>
                  <span>Bridal</span>
                  <span>Consultation</span>
                </div>
              </div>
            </div>
            <p className="mock__caption">Illustrative studio concept — not a client project.</p>
          </div>
        </Reveal>

        <Reveal className="nandui-card" delay={80}>
          <div className="nandui-card__text">
            <span className="badge badge--navy">Partner Program association</span>
            <h3>
              NANDUI<span>.in</span>
            </h3>
            <p>
              Associated with NANDUI.in through its Partner Program, gaining exposure to website
              development, digital services and professional collaboration.
            </p>
            <p className="nandui-card__small">
              A partnership/program association — not a full-time employment role.
            </p>
            <div className="nandui-card__actions">
              <a
                className="btn btn--ink btn--small"
                href={profile.nandui}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit nandui.in <ArrowUpRight size={15} />
              </a>
              <a
                className="link-arrow nandui-card__linkedin"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon size={15} /> Connect on LinkedIn
              </a>
            </div>
          </div>

          <a
            className="nandui-card__shot"
            href={profile.nandui}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open nandui.in in a new tab"
          >
            <img
              src="/assets/images/nandui-showcase-900.webp"
              srcSet="/assets/images/nandui-showcase-900.webp 900w, /assets/images/nandui-showcase-1800.webp 1800w"
              sizes="(min-width: 980px) 50vw, 100vw"
              width="1800"
              height="889"
              alt="Screenshot of the NANDUI.in homepage with a red, black and cream design, a racing car illustration and the headline “More than websites. We build what's next.”"
              loading="lazy"
              decoding="async"
            />
            <span className="nandui-card__caption">
              <ExternalIcon size={13} /> Screenshot of nandui.in
            </span>
          </a>
        </Reveal>

        <div className="services">
          <Reveal className="services__head">
            <p className="eyebrow">Services on the chart</p>
            <h3>Ten practical ways Ravtrix can help a local business show up online.</h3>
          </Reveal>

          <ol className="services__grid">
            {services.map((service, index) => (
              <Reveal
                as="li"
                key={service.title}
                className="service"
                delay={(index % 2) * 60}
              >
                <span className="service__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4>
                    {service.title}
                    {service.tag && <span className="badge badge--outline">{service.tag}</span>}
                  </h4>
                  <p>{service.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <p className="venture-note">
          <InfoIcon size={16} />
          <span>
            Ravtrix is at an early stage. These are service offerings and business initiatives, not
            claims of past client results. AI receptionists and workflow automation are planned
            capabilities, not deployed client work.
          </span>
        </p>
      </div>
    </section>
  )
}
