import { useLang }   from '../../scripts/useLang'
import { useInView } from '../../scripts/useInView'
import { formation } from '../../data/formation'
import './Formation.scss'

function FormationCard({ school, degree, period, status, icon, statusLabel, delay }) {
  return (
    <div className="timeline__item" style={{ '--delay': delay }}>

      {/* Dot on the line */}
      <div className="timeline__dot" aria-hidden="true" />

      {/* Card */}
      <article className="formation-card">
        <div className="formation-card__icon" aria-hidden="true">{icon}</div>

        <div className="formation-card__body">
          <div className="formation-card__top">
            <p className="formation-card__school">{school}</p>
            <span
              className="formation-card__badge"
              data-status={status}
            >
              {statusLabel}
            </span>
          </div>

          <h3 className="formation-card__degree">{degree}</h3>
          <p className="formation-card__period">{period}</p>
        </div>
      </article>
    </div>
  )
}

export default function Formation() {
  const { t } = useLang()
  const [sectionRef, inView] = useInView({ threshold: 0.15 })

  return (
    <section
      id="formation"
      className={`formation${inView ? ' formation--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="container">

        <header className="formation__header">
          <p className="section-tag">{t('nav.experience')}</p>
          <h2 className="section-title">{t('formation.title')}</h2>
        </header>

        <div className="timeline">
          {/* Animated fill on top of the track */}
          <div className="timeline__fill" aria-hidden="true" />

          <div className="timeline__items">
            {formation.map((entry, i) => (
              <FormationCard
                key={entry.degree}
                {...entry}
                statusLabel={t(`formation.status_${entry.status}`)}
                delay={`${0.2 + i * 0.45}s`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
