import { useEffect, useRef } from 'react'
import { ArrowUpRight, CloseIcon } from './Icons.jsx'

export default function Lightbox({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    if (project) {
      document.body.classList.add('modal-open')
      if (!dialog.open) dialog.showModal()
    } else {
      document.body.classList.remove('modal-open')
      if (dialog.open) dialog.close()
    }
    return () => document.body.classList.remove('modal-open')
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-labelledby={project ? 'lightbox-title' : undefined}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      {project && (
        <div className="lightbox__inner">
          <button
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Close preview"
          >
            <CloseIcon size={20} />
          </button>

          <div className="lightbox__media">
            <img
              src={project.image.large}
              width={project.image.width}
              height={project.image.height}
              alt={project.image.alt}
            />
          </div>

          <div className="lightbox__bar">
            <div>
              <span className="lightbox__index">Chart No. {project.index}</span>
              <h3 id="lightbox-title">{project.title}</h3>
              <p>{project.subtitle}</p>
            </div>
            <a
              className="btn btn--gold btn--small"
              href={project.image.large}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open full image <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </dialog>
  )
}
