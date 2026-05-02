export const projects = [
  {
    id: 1,
    title: 'HDC Mobile App',
    description: {
      fr: "Application mobile interne développée pour HDC Habitats de la côte. Permet la gestion et le suivi des interventions terrain en temps réel, avec synchronisation des données via Firebase.",
      en: 'Internal mobile application built for HDC Habitats de la côte. Enables real-time field intervention tracking and management, with live data synchronisation via Firebase.',
      ru: 'Внутреннее мобильное приложение для HDC Habitats de la côte. Управление и отслеживание полевых операций в реальном времени с синхронизацией данных через Firebase.',
    },
    tech: ['Flutter', 'FlutterFlow', 'Firebase', 'Laravel'],
    type: 'mobile',
    github: null,
    demo: null,
  },
  {
    id: 2,
    title: 'Web Portfolio',
    description: {
      fr: "Portfolio personnel conçu et développé from scratch avec React et Vite. Design sombre avec effets glassmorphisme, animations CSS, support multilingue (FR / EN / RU) et chargement optimisé.",
      en: 'Personal portfolio designed and built from scratch with React and Vite. Dark theme with glassmorphism effects, CSS animations, multilingual support (FR / EN / RU), and optimised loading.',
      ru: 'Личное портфолио, разработанное с нуля на React и Vite. Тёмная тема с эффектами стекломорфизма, CSS-анимации, поддержка трёх языков (FR / EN / RU) и оптимизированная загрузка.',
    },
    tech: ['React', 'Vite', 'SCSS', 'i18n'],
    type: 'web',
    github: 'https://github.com/levprost',
    demo: null,
  },
  {
    id: 3,
    title: 'Laravel REST API',
    description: {
      fr: "API REST complète construite avec Laravel, incluant authentification JWT, gestion des rôles, validation des données et documentation Swagger. Base de données MySQL avec migrations et seeders.",
      en: 'Full REST API built with Laravel, featuring JWT authentication, role management, data validation, and Swagger documentation. MySQL database with migrations and seeders.',
      ru: 'Полноценный REST API на Laravel с JWT-аутентификацией, управлением ролями, валидацией данных и документацией Swagger. База данных MySQL с миграциями и сидерами.',
    },
    tech: ['Laravel', 'PHP', 'MySQL', 'JWT', 'Swagger'],
    type: 'fullstack',
    github: 'https://github.com/levprost',
    demo: null,
  },
]
