import { useState } from 'react'
import { projects } from '../data/content.js'
import Lightbox from './Lightbox.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import {
  ArrowUpRight,
  CameraIcon,
  ExpandIcon,
  GitHubIcon,
} from './Icons.jsx'

function ProjectCard({ project, index, onPreview }) {
  return (
    <article
      className={`project ${index % 2 === 1 ? 'project--reverse' : ''}`.trim()}
      aria-labelledby={`project-${project.id}-title`}
    >
      <Reveal className="project__visual">
        <div className="project__frame">
          <span className="project__plaque">Chart No. {project.index}</span>
          <button
            type="button"
            className="project__shot"
            onClick={onPreview}
            aria-label={`Open a larger preview of the ${project.title} screenshot`}
          >
            <img
              src={project.image.small}
              srcSet={`${project.image.small} 900w, ${project.image.large} 1800w`}
              sizes="(min-width: 1024px) 56vw, 100vw"
              width={project.image.width}
              height={project.image.height}
              alt={project.image.alt}
              loading="lazy"
              decoding="async"
            />
            <span className="project__hint" aria-hidden="true">
              <ExpandIcon size={15} /> Preview screenshot
            </span>
          </button>
        </div>
        <p className="project__source">
          <CameraIcon size={14} /> Actual project screenshot · {project.image.note}
        </p>
      </Reveal>

      <Reveal className="project__body" delay={110}>
        <div className="project__meta">
          <span className={`status status--${project.statusTone}`}>
            <i aria-hidden="true" />
            {project.status}
          </span>
          <span className="project__kicker">{project.kicker}</span>
        </div>

        <h3 className="project__title" id={`project-${project.id}-title`}>
          {project.title}
        </h3>
        <p className="project__sub">{project.subtitle}</p>
        <p className="project__desc">{project.description}</p>

        <ul className="project__features" aria-label={`${project.title} features`}>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        {project.tech.length > 0 ? (
          <div className="project__tech" aria-label="Technologies used">
            {project.tech.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        ) : (
          <p className="project__technote">{project.techNote}</p>
        )}

        <div className="project__links">
          {project.links.live && (
            <a
              className="btn btn--ink btn--small"
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit live site <ArrowUpRight size={15} />
            </a>
          )}
          {project.links.repo && (
            <a
              className="btn btn--ghost btn--small"
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon size={15} /> Repository
            </a>
          )}
          {project.links.profile && (
            <a
              className="btn btn--ghost btn--small"
              href={project.links.profile}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon size={15} /> GitHub profile
            </a>
          )}
          {project.repoNote && <span className="project__norepo">{project.repoNote}</span>}
        </div>
      </Reveal>
    </article>
  )
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="projects__map" aria-hidden="true">
        <img
          src="/assets/images/treasure-map-520.webp"
          width="520"
          height="693"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="container">
        <div className="projects__head">
          <Reveal>
            <SectionHeading
              id="projects-title"
              eyebrow="IV. The Treasure Collection"
              title={
                <>
                  Projects worth <span className="accent">charting</span>
                </>
              }
              intro="Real work, shown with real screenshots. Every card below uses the actual project interface — tap any screenshot to open a larger preview."
            />
          </Reveal>
          <img
            className="projects__chest"
            src="/assets/images/treasure-chest.webp"
            width="400"
            height="352"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="projects__list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onPreview={() => setActiveProject(project)}
            />
          ))}
        </div>

        <p className="projects__note">
          A note on links: repository links point only to verified public repositories on GitHub.
          ResolveX is still in development and its repository is not publicly listed yet, so its
          card links to the GitHub profile instead. NANDUI.in is an external platform, included for
          the Partner Program association — no code repository is claimed or linked for it.
        </p>
      </div>

      <Lightbox project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
