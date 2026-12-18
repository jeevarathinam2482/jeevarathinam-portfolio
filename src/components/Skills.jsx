import { skillGroups } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import {
  CodeIcon,
  CompassIcon,
  LayoutIcon,
  SparklesIcon,
  WrenchIcon,
} from './Icons.jsx'

const ICONS = {
  code: CodeIcon,
  layout: LayoutIcon,
  tool: WrenchIcon,
  spark: SparklesIcon,
  compass: CompassIcon,
}

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="skills-title"
            eyebrow="II. The Explorer's Toolkit"
            title={
              <>
                Instruments of the <span className="accent">trade</span>
              </>
            }
            intro="The languages, tools and ways of thinking I'm using to learn and build. An honest snapshot — strengths and beginner stages included."
          />
        </Reveal>

        <div className="skills__grid">
          {skillGroups.map((group, index) => {
            const Icon = ICONS[group.icon] || CompassIcon
            return (
              <Reveal
                as="article"
                key={group.title}
                className={`skill-card ${index === 2 ? 'skill-card--tablet-wide' : ''} ${index >= 3 ? 'skill-card--wide' : ''}`.trim()}
                delay={(index % 3) * 80}
              >
                <div className="skill-card__head">
                  <span className="skill-card__icon">
                    <Icon size={22} />
                  </span>
                  <span className="skill-card__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="skill-card__title">{group.title}</h3>
                <ul className="skill-card__list">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <span className="skill-card__name">{item.name}</span>
                      {item.level && <span className="skill-card__level">{item.level}</span>}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>

        <p className="skills__note">
          Levels are a self-assessment of where I am right now — no percentages, no inflated claims.
        </p>
      </div>
    </section>
  )
}
