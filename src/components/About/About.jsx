import { useState, useEffect } from 'react'
import { useLang } from '../../scripts/useLang'
import { useInView } from '../../scripts/useInView'
import './About.scss'

// ─── Animated counter ────────────────────────────────────────────────────────��

function useCounter(target, duration = 1400, active = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active || target == null) return
    let raf
    const start = performance.now()

    function step(now) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // cubic ease-out
      setCount(Math.floor(eased * target))
      if (progress < 1) raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])

  return count
}

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({ target, suffix = '', display, label, active, delay }) {
  const count = useCounter(target, 1400, active)
  const value = target != null ? `${count}${suffix}` : display

  return (
    <div className="stat-card" style={{ '--delay': delay }}>
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────

export default function About() {
  const { t } = useLang()
  const [sectionRef, inView] = useInView({ threshold: 0.15 })

  const stats = [
    { target: 15, suffix: '+', label: t('about.stat_tech'),      delay: '0.55s' },
    { target: 10, suffix: '+', label: t('about.stat_projects'),   delay: '0.7s'  },
    { target: null, display: '🟢', label: t('about.stat_formation'), delay: '0.85s' },
  ]

  return (
    <section
      id="about"
      className={`about${inView ? ' about--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="container">

        {/* Heading */}
        <header className="about__header">
          <p className="section-tag">{t('nav.about')}</p>
          <h2 className="section-title">{t('about.title')}</h2>
        </header>

        {/* Two-column grid */}
        <div className="about__grid">

          {/* Avatar */}
          <div className="about__avatar-col">
            <div className="about__avatar" aria-label="SL initials">
              <span>SL</span>
            </div>
          </div>

          {/* Text + stats */}
          <div className="about__text-col">
            <div className="about__bio">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>

            <div className="about__stats">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} active={inView} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
