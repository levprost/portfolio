import { useState, useEffect } from 'react'
import { useLang } from '../../scripts/useLang'
import './Hero.scss'

function useTypewriter(text, speed = 55) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex(0)
    if (!text) return
    const timer = setInterval(() => {
      setIndex(prev => {
        if (prev >= text.length) { clearInterval(timer); return prev }
        return prev + 1
      })
    }, speed)
    return () => clearInterval(timer)
  }, [text, speed])

  return { display: text.slice(0, index), done: index >= text.length }
}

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

function Hero() {
  const { t } = useLang()
  const { display, done } = useTypewriter(t('hero.greeting'))

  return (
    <section className="hero" id="home">

      {/* Ambient background blobs */}
      <div className="hero__bg" aria-hidden="true" />

      <div className="hero__content container">

        {/* Greeting — typewriter */}
        <p className="hero__greeting">
          {display}
          <span className={`hero__cursor${done ? ' hero__cursor--done' : ''}`} />
        </p>

        {/* Name */}
        <h1 className="hero__name">{t('hero.name')}</h1>

        {/* Position */}
        <p className="hero__position">{t('hero.position')}</p>

        {/* Location badge */}
        <div className="hero__location">
          <span aria-hidden="true">📍</span>
          <span>Saint-Nazaire</span>
        </div>

        {/* CTA buttons */}
        <div className="hero__cta">
          <a href="#projects" className="btn btn--primary">
            {t('hero.cta_projects')}
          </a>
          <a href="#contact" className="btn btn--secondary">
            {t('hero.cta_contact')}
          </a>
        </div>

        {/* Social links */}
        <div className="hero__socials">
          <a
            href="https://github.com/levprost"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <IconGitHub />
          </a>
          <a
            href="https://linkedin.com/in/lev-smolev-336998277"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <IconLinkedIn />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
