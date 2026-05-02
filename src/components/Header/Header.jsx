import { useState, useEffect } from 'react'
import { useLang } from '../../scripts/useLang'
import './Header.scss'

const NAV_KEYS = ['about', 'skills', 'experience', 'projects', 'contact']
const LANGS    = ['fr', 'en', 'ru']

function Header() {
  const { lang, setLang, t } = useLang()
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // ESC closes the menu
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const langSwitcher = (
    <div className="lang-switcher" role="group" aria-label="Language">
      {LANGS.map((l, i) => (
        <span key={l} className="lang-switcher__item">
          {i > 0 && <span className="lang-switcher__sep" aria-hidden="true">|</span>}
          <button
            className={`lang-switcher__btn${lang === l ? ' lang-switcher__btn--active' : ''}`}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  )

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="header__inner container">

        {/* Logo */}
        <a href="#" className="header__logo" onClick={closeMenu} aria-label="Home">
          SL
        </a>

        {/* Desktop nav */}
        <nav className="header__nav" aria-label="Main navigation">
          {NAV_KEYS.map((key) => (
            <a key={key} href={`#${key}`} className="header__nav-link">
              {t(`nav.${key}`)}
            </a>
          ))}
        </nav>

        {/* Right: lang switcher + hamburger */}
        <div className="header__right">
          {langSwitcher}

          <button
            className={`hamburger${menuOpen ? ' hamburger--open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <nav
        id="mobile-nav"
        className={`mobile-nav${menuOpen ? ' mobile-nav--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <button
          className="mobile-nav__close"
          onClick={closeMenu}
          aria-label="Close menu"
          tabIndex={menuOpen ? 0 : -1}
        >
          <span />
          <span />
        </button>

        <ul className="mobile-nav__list">
          {NAV_KEYS.map((key) => (
            <li key={key}>
              <a
                href={`#${key}`}
                className="mobile-nav__link"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                {t(`nav.${key}`)}
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-nav__lang">
          {langSwitcher}
        </div>
      </nav>
    </header>
  )
}

export default Header
