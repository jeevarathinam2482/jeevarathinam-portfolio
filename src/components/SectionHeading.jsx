export default function SectionHeading({ id, eyebrow, title, intro, align = 'left', tone = 'ink', className = '' }) {
  return (
    <div className={`section-head section-head--${align} section-head--${tone} ${className}`.trim()}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="section-head__title">
        {title}
      </h2>
      {intro && <p className="section-head__intro">{intro}</p>}
    </div>
  )
}
