import { useLang }   from '../../scripts/useLang'
import { useInView } from '../../scripts/useInView'
import { projects }  from '../../data/projects'
import './Projects.scss'

const IconGitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const IconExternal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

const IconLock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0110 0v4" />
  </svg>
)

function ProjectCard({ project, lang, t, delay }) {
  const desc = project.description[lang] ?? project.description.en

  return (
    <article className="project-card" style={{ '--delay': delay }}>

      {/* Top row: type badge + links */}
      <div className="project-card__top">
        <span className="project-card__type" data-type={project.type}>
          {t(`projects.type_${project.type}`)}
        </span>

        <div className="project-card__links">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
              aria-label={t('projects.view_code')}
              title={t('projects.view_code')}
            >
              <IconGitHub />
            </a>
          ) : (
            <span
              className="project-card__link project-card__link--disabled"
              title={t('projects.private')}
            >
              <IconLock />
            </span>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
              aria-label={t('projects.view_demo')}
              title={t('projects.view_demo')}
            >
              <IconExternal />
            </a>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className="project-card__title">{project.title}</h3>

      {/* Description */}
      <p className="project-card__desc">{desc}</p>

      {/* Tech stack */}
      <ul className="project-card__tech">
        {project.tech.map((tag) => (
          <li key={tag} className="tech-tag">{tag}</li>
        ))}
      </ul>
    </article>
  )
}

export default function Projects() {
  const { t, lang } = useLang()
  const [sectionRef, inView] = useInView({ threshold: 0.1 })

  return (
    <section
      id="projects"
      className={`projects${inView ? ' projects--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="container">

        <header className="projects__header">
          <p className="section-tag">{t('nav.projects')}</p>
          <h2 className="section-title">{t('projects.title')}</h2>
        </header>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              t={t}
              delay={`${0.1 + i * 0.15}s`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
