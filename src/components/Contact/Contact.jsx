import { useState } from 'react'
import { useLang }   from '../../scripts/useLang'
import { useInView } from '../../scripts/useInView'
import './Contact.scss'

// ─── SVG icons ────────────────────────────────────────────────────────────────

const IconEmail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M2 7l10 7 10-7" />
  </svg>
)

const IconGitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const IconLocation = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const IconSend = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
)

// ─── Info card ────────────────────────────────────────────────────────────────

function InfoCard({ icon, label, value, href, delay }) {
  const inner = (
    <>
      <span className="info-card__icon">{icon}</span>
      <div className="info-card__text">
        <span className="info-card__label">{label}</span>
        <span className="info-card__value">{value}</span>
      </div>
    </>
  )

  const cls = `info-card${href ? ' info-card--link' : ''}`

  return href ? (
    <a
      href={href}
      className={cls}
      style={{ '--delay': delay }}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel="noopener noreferrer"
    >
      {inner}
    </a>
  ) : (
    <div className={cls} style={{ '--delay': delay }}>
      {inner}
    </div>
  )
}

// ─── Contact ──────────────────────────────────────────────────────────────────

export default function Contact() {
  const { t } = useLang()
  const [sectionRef, inView] = useInView({ threshold: 0.1 })

  const [fields, setFields] = useState({ name: '', email: '', message: '' })

  const set = (key) => (e) => setFields((prev) => ({ ...prev, [key]: e.target.value }))

  function handleSubmit(e) {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio — ${fields.name}`)
    const body    = encodeURIComponent(
      `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`
    )
    window.location.href = `mailto:smolev17@gmail.com?subject=${subject}&body=${body}`
  }

  const infoCards = [
    {
      icon:  <IconEmail />,
      label: t('contact.email_label'),
      value: 'smolev17@gmail.com',
      href:  'mailto:smolev17@gmail.com',
      delay: '0.2s',
    },
    {
      icon:  <IconGitHub />,
      label: t('contact.github_label'),
      value: 'github.com/levprost',
      href:  'https://github.com/levprost',
      delay: '0.35s',
    },
    {
      icon:  <IconLinkedIn />,
      label: t('contact.linkedin_label'),
      value: 'lev-smolev-336998277',
      href:  'https://linkedin.com/in/lev-smolev-336998277',
      delay: '0.5s',
    },
    {
      icon:  <IconLocation />,
      label: t('contact.location_label'),
      value: 'Saint-Nazaire, France',
      href:  null,
      delay: '0.65s',
    },
  ]

  return (
    <section
      id="contact"
      className={`contact${inView ? ' contact--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="container">

        <header className="contact__header">
          <p className="section-tag">{t('nav.contact')}</p>
          <h2 className="section-title">{t('contact.title')}</h2>
          <p className="contact__subtitle">{t('contact.subtitle')}</p>
        </header>

        <div className="contact__grid">

          {/* Left — info cards */}
          <div className="contact__info">
            {infoCards.map((card) => (
              <InfoCard key={card.value} {...card} />
            ))}
          </div>

          {/* Right — form */}
          <form
            className="contact__form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-field">
              <label htmlFor="contact-name">{t('contact.form_name')}</label>
              <input
                id="contact-name"
                type="text"
                placeholder={t('contact.form_name_ph')}
                value={fields.name}
                onChange={set('name')}
                required
                autoComplete="name"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">{t('contact.form_email')}</label>
              <input
                id="contact-email"
                type="email"
                placeholder={t('contact.form_email_ph')}
                value={fields.email}
                onChange={set('email')}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">{t('contact.form_message')}</label>
              <textarea
                id="contact-message"
                placeholder={t('contact.form_msg_ph')}
                value={fields.message}
                onChange={set('message')}
                required
                rows={6}
              />
            </div>

            <div className="contact__form-footer">
              <button type="submit" className="contact__submit">
                <IconSend />
                {t('contact.send_button')}
              </button>
              <p className="contact__mailto-note">{t('contact.mailto_note')}</p>
            </div>
          </form>

        </div>
      </div>
    </section>
  )
}
