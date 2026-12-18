import { useEffect, useMemo, useRef, useState } from 'react'
import { profile } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import {
  ArrowUpRight,
  BottleIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  Lighthouse,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
} from './Icons.jsx'

const EMPTY = { name: '', email: '', message: '' }

function validate(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length < 2) errors.name = 'Please use at least 2 characters.'
  else if (name.length > 80) errors.name = 'Please keep your name under 80 characters.'

  if (!email) errors.email = 'Please enter your email address.'
  else if (email.length > 120) errors.email = 'Please keep your email under 120 characters.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = 'That email address doesn’t look right. Please check it.'

  if (!message) errors.message = 'Please write a short message.'
  else if (message.length < 10) errors.message = 'Please add a little more detail (at least 10 characters).'
  else if (message.length > 2000) errors.message = 'Please keep your message under 2,000 characters.'

  return errors
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [draft, setDraft] = useState(null)
  const [copyState, setCopyState] = useState('idle')
  const copyTimer = useRef(0)
  const draftRef = useRef(null)

  const errors = useMemo(() => validate(values), [values])
  const showError = (field) => Boolean(touched[field] && errors[field])

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  useEffect(() => {
    const node = draftRef.current
    if (!draft || !node) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rect = node.getBoundingClientRect()
    if (rect.bottom > window.innerHeight - 8) {
      node.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' })
    }
  }, [draft])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    if (draft) setDraft(null)
    if (copyState !== 'idle') setCopyState('idle')
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((previous) => ({ ...previous, [name]: true }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setTouched({ name: true, email: true, message: true })

    const firstInvalid = ['name', 'email', 'message'].find((key) => nextErrors[key])
    if (firstInvalid) {
      setDraft(null)
      const field = document.getElementById(`contact-${firstInvalid}`)
      if (field) field.focus()
      return
    }

    const name = values.name.trim()
    const email = values.email.trim()
    const message = values.message.trim()
    const subject = `Portfolio message from ${name}`
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setDraft({
      mailto,
      text: `To: ${profile.email}\nSubject: ${subject}\n\n${body}`,
      firstName: name.split(/\s+/)[0],
    })
    setCopyState('idle')
  }

  const copyDraft = async () => {
    if (!draft) return
    let ok = false
    try {
      await navigator.clipboard.writeText(draft.text)
      ok = true
    } catch {
      const area = document.createElement('textarea')
      area.value = draft.text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      document.body.removeChild(area)
    }
    setCopyState(ok ? 'copied' : 'failed')
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyState('idle'), 3000)
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact__dots" aria-hidden="true" />
      <div className="container contact__grid">
        <Reveal className="contact__intro">
          <SectionHeading
            id="contact-title"
            tone="dark"
            eyebrow="VII. Send a Message"
            title={
              <>
                Send a message <span className="accent accent--gold">in a bottle</span>
              </>
            }
            intro="Have a project idea, an internship conversation or a question? Write a note — I’d be glad to hear from you."
          />

          <ul className="contact__links">
            <li>
              <a href={`mailto:${profile.email}`}>
                <span className="contact__icon">
                  <MailIcon size={19} />
                </span>
                <span>
                  <small>Email</small>
                  <strong>{profile.email}</strong>
                </span>
                <ArrowUpRight size={16} />
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <span className="contact__icon">
                  <GitHubIcon size={19} />
                </span>
                <span>
                  <small>GitHub</small>
                  <strong>github.com/jeevarathinam2482</strong>
                </span>
                <ArrowUpRight size={16} />
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="contact__icon">
                  <LinkedInIcon size={19} />
                </span>
                <span>
                  <small>LinkedIn</small>
                  <strong>Jeevarathinam M</strong>
                </span>
                <ArrowUpRight size={16} />
              </a>
            </li>
          </ul>

          <div className="contact__lighthouse">
            <Lighthouse className="lighthouse" />
            <div className="contact__place">
              <BottleIcon className="contact__bottle" />
              <p className="contact__place-title">
                <MapPinIcon size={14} /> Vellore, Tamil Nadu, India
              </p>
              <p>
                Open to internship conversations, project collaborations and local business website
                enquiries.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="contact__panel" delay={120}>
          <div className="contact__paper">
            <img
              className="contact__clip"
              src="/assets/images/treasure-clipart.webp"
              width="600"
              height="612"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <div className="contact__paper-head">
              <BottleIcon className="contact__paper-bottle" />
              <div>
                <h3>Write a note</h3>
                <p>Fields marked * are required.</p>
              </div>
            </div>

            <form className="contact-form" noValidate onSubmit={handleSubmit}>
              <div className={`field ${showError('name') ? 'has-error' : ''}`.trim()}>
                <label htmlFor="contact-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Ananya"
                  maxLength={80}
                  required
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={showError('name') || undefined}
                  aria-describedby={showError('name') ? 'contact-name-error' : undefined}
                />
                {showError('name') && (
                  <p className="field__error" id="contact-name-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={`field ${showError('email') ? 'has-error' : ''}`.trim()}>
                <label htmlFor="contact-email">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@example.com"
                  maxLength={120}
                  required
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={showError('email') || undefined}
                  aria-describedby={showError('email') ? 'contact-email-error' : undefined}
                />
                {showError('email') && (
                  <p className="field__error" id="contact-email-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={`field ${showError('message') ? 'has-error' : ''}`.trim()}>
                <div className="field__label-row">
                  <label htmlFor="contact-message">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <span className="field__count">{values.message.length}/2000</span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me a little about the idea, role or project…"
                  maxLength={2000}
                  required
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={showError('message') || undefined}
                  aria-describedby={showError('message') ? 'contact-message-error' : undefined}
                />
                {showError('message') && (
                  <p className="field__error" id="contact-message-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="contact-form__submit">
                <button type="submit" className="btn btn--ink contact-form__btn">
                  Send message <SendIcon size={16} />
                </button>
                <p className="contact-form__hint">
                  This form validates your note and prepares an email draft. It doesn’t send anything
                  by itself yet — you’ll see the draft options after submitting.
                </p>
              </div>
            </form>

            {draft && (
              <div className="form-draft" role="status" aria-live="polite" ref={draftRef}>
                <p>
                  <strong>Your note is ready{draft.firstName ? `, ${draft.firstName}` : ''}.</strong>{' '}
                  Nothing was sent automatically — this site has no form backend connected yet. Open
                  the email draft in your mail app, or copy the message and send it from any inbox.
                </p>
                <div className="form-draft__actions">
                  <a className="btn btn--ink btn--small" href={draft.mailto}>
                    Open email draft <ArrowUpRight size={15} />
                  </a>
                  <button type="button" className="btn btn--ghost btn--small" onClick={copyDraft}>
                    {copyState === 'copied' ? (
                      <>
                        <CheckIcon size={15} /> Copied
                      </>
                    ) : copyState === 'failed' ? (
                      'Copy failed — select the text'
                    ) : (
                      <>
                        <CopyIcon size={15} /> Copy message
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
