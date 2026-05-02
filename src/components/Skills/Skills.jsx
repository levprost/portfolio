import { useLang } from '../../scripts/useLang'
import { useInView } from '../../scripts/useInView'
import { skills } from '../../data/skills'
import './Skills.scss'

function SkillCard({ organization, type, icon, skills: badges, typeLabel, delay }) {
  return (
    <article
      className="skill-card"
      style={{ '--delay': delay }}
      data-type={type}
    >
      <header className="skill-card__header">
        <span className="skill-card__icon" aria-hidden="true">{icon}</span>
        <div>
          <p className="skill-card__type-label">{typeLabel}</p>
          <h3 className="skill-card__org">{organization}</h3>
        </div>
      </header>

      <ul className="skill-card__badges">
        {badges.map((skill) => (
          <li key={skill} className="skill-badge">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Skills() {
  const { t } = useLang()
  const [sectionRef, inView] = useInView({ threshold: 0.1 })

  return (
    <section
      id="skills"
      className={`skills${inView ? ' skills--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="container">
        <header className="skills__header">
          <p className="section-tag">{t('nav.skills')}</p>
          <h2 className="section-title">{t('skills.title')}</h2>
        </header>

        <div className="skills__grid">
          {skills.map((entry, i) => (
            <SkillCard
              key={entry.organization}
              {...entry}
              typeLabel={t(`skills.type_${entry.type}`)}
              delay={`${0.15 + i * 0.2}s`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
