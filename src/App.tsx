type Experience = {
  title: string
  company: string
  duration: string
  location: string
  highlights: string[]
}

type Education = {
  period: string
  program: string
  institution: string
  note: string
}

type SkillGroup = {
  title: string
  items: string[]
}

type Language = 'es' | 'en'
type Theme = 'dark' | 'light'

import React from 'react'

const content = {
  es: {
    // Hero Section
    heroEyebrow: 'Perfil profesional',
    heroTitle: 'Desarrollador de Software',
    heroSummary: 'Más de 3 años en administración de sistemas empresariales y desarrollo web, con enfoque actual en backend (PHP/Laravel) y frontend (Vue.js). Añado experiencia en infraestructura IT, bases de datos y automatización para entregar soluciones resilientes y maduras.',
    heroSpecialtiesLabel: 'Especialidades',
    heroSpecialtiesDetail: 'Backend PHP/Laravel · Frontend Vue.js / React · Infraestructura IT · Automatización',
    heroAttitudeLabel: 'Actitud',
    heroAttitudeDetail: 'Proactivo, autodidacta y orientado a resolver problemas de negocio complejos.',
    photoCaption: 'Proactivo, orientado a resultados y siempre atento al detalle técnico.',
    focusStatements: [
      'Integración backend y frontend dentro de ciclos ágiles.',
      'Automatización de incidencias con scripts y flujos low-code.',
      'Monitoreo preventivo de infraestructura 24/7.'
    ],
    
    // Experience Section
    experienceEyebrow: 'Experiencia laboral',
    experienceTitle: 'Trayectoria orientada a resultados y estabilidad',
    experienceDescription: 'Entrego soporte operativo, arquitecturas modernas y colaboración con usuarios y equipos técnicos para mantener sistemas de misión crítica.',
    
    // Education Section
    educationEyebrow: 'Educación',
    educationTitle: 'Aprendizaje continuo',
    educationDescription: 'Formación técnica que respalda la ejecución de proyectos de software e infraestructura.',
    
    // Skills Section
    skillsEyebrow: 'Habilidades técnicas',
    skillsTitle: 'Stack versátil + infraestructura confiable',
    
    // Theme Toggle
    themeAriaLabel: (theme: Theme) => `Cambiar a modo ${theme === 'dark' ? 'claro' : 'oscuro'}`,
    languageAriaLabel: 'Cambiar idioma',
    
    experiences: [
      {
        title: 'Desarrollador de Software',
        company: 'Kimerasoft',
        duration: 'Julio 2025 – Presente',
        location: 'Guayaquil, Ecuador',
        highlights: [
          'Construcción de nuevos proyectos y módulos con PHP 8 y Vue.js 3, aplicando buenas prácticas y arquitecturas modernas.',
          'Soporte y mantenimiento de sistemas legacy desarrollados en PHP 6 y Vue.js 2 con cobertura de QA automatizada.',
          'Traducción de requerimientos de usuarios finales en especificaciones técnicas claras y priorización según impacto de negocio.',
          'Administración de actividades y seguimiento de proyectos con Jira, manteniendo los tiempos de entrega alineados con stakeholders.'
        ]
      },
      {
        title: 'Analista de Software',
        company: 'Centro Acero',
        duration: 'Octubre 2022 – Presente',
        location: 'Ecuador',
        highlights: [
          'Soporte técnico helpdesk, resolución de incidentes de conectividad, ERP y hardware mediante Zoho Desk y comunicación directa con usuarios.',
          'Monitorización proactiva de servidores, redes y servicios críticos para anticipar y resolver incidencias antes de afectar operaciones.',
          'Administración de infraestructura: máquinas virtuales VMware, firewalls Sophos/Fortinet y bases de datos SQL Server con mantenimiento continuo.',
          'Desarrollo y mantenimiento ERP con Next.js, NestJS y VB/.NET, añadiendo reportes y automatizaciones con PowerShell y Power Automate.'
        ]
      },
      {
        title: 'Operador NOC',
        company: 'PANATEL',
        duration: 'Junio 2022 – Septiembre 2022',
        location: 'Ecuador',
        highlights: [
          'Monitorización continua de sistemas, redes y servicios de telecomunicaciones con respuesta inmediata a alarmas.',
          'Gestión de tickets y soporte técnico de primer y segundo nivel con colaboración estrecha con equipos de infraestructura.',
          'Participación en tareas de despliegue y mantenimiento de servidores y redes para mantener la disponibilidad del servicio.'
        ]
      }
    ],
    
    education: [
      {
        period: 'Agosto 2023 – Presente',
        program: 'Ingeniería en Tecnologías de la Información',
        institution: 'Universidad Estatal de Milagro (UNEMI)',
        note: 'Profundización en desarrollo de software, administración de sistemas empresariales y prácticas de ciberseguridad.'
      },
      {
        period: '2018 – 2021',
        program: 'Tecnólogo Superior en Electrónica',
        institution: 'Instituto Superior Tecnológico Simón Bolívar',
        note: 'Fundamentos sólidos en electrónica, redes y automatización que fortalecen la visión integral de infraestructura.'
      }
    ],
    
    skillGroups: [
      {
        title: 'Backend',
        items: ['NestJS', 'Node.js', 'VB', '.NET Framework', 'PHP 8']
      },
      {
        title: 'Frontend',
        items: ['Next.js', 'JavaScript', 'Tailwind CSS', 'Vue.js', 'React']
      },
      {
        title: 'Bases de datos',
        items: ['SQL Server', 'MySQL', 'Diseño y optimización de consultas']
      },
      {
        title: 'Infraestructura IT',
        items: ['VMware', 'Firewalls Sophos/Fortinet', 'Hikvision', 'Zkteco']
      },
      {
        title: 'Herramientas',
        items: ['Jira', 'Git', 'Power Automate', 'PowerShell', 'VS Code']
      }
    ]
  },
  
  en: {
    // Hero Section
    heroEyebrow: 'Professional Profile',
    heroTitle: 'Software Developer',
    heroSummary: 'Over 3 years in enterprise systems administration and web development, currently focused on backend (PHP/Laravel) and frontend (Vue.js). I bring IT infrastructure, database, and automation experience to deliver resilient and mature solutions.',
    heroSpecialtiesLabel: 'Specialties',
    heroSpecialtiesDetail: 'Backend PHP/Laravel · Frontend Vue.js / React · IT Infrastructure · Automation',
    heroAttitudeLabel: 'Attitude',
    heroAttitudeDetail: 'Proactive, self-taught, and focused on solving complex business problems.',
    photoCaption: 'Proactive, results-oriented, and always attentive to technical details.',
    focusStatements: [
      'Backend and frontend integration within agile cycles.',
      'Incident automation with scripts and low-code flows.',
      'Preventive infrastructure monitoring 24/7.'
    ],
    
    // Experience Section
    experienceEyebrow: 'Work Experience',
    experienceTitle: 'Results-oriented and stability-focused trajectory',
    experienceDescription: 'I deliver operational support, modern architectures, and collaboration with users and technical teams to maintain mission-critical systems.',
    
    // Education Section
    educationEyebrow: 'Education',
    educationTitle: 'Continuous Learning',
    educationDescription: 'Technical training that supports the execution of software and infrastructure projects.',
    
    // Skills Section
    skillsEyebrow: 'Technical Skills',
    skillsTitle: 'Versatile stack + reliable infrastructure',
    
    // Theme Toggle
    themeAriaLabel: (theme: Theme) => `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
    languageAriaLabel: 'Change language',
    
    experiences: [
      {
        title: 'Software Developer',
        company: 'Kimerasoft',
        duration: 'July 2025 – Present',
        location: 'Guayaquil, Ecuador',
        highlights: [
          'Building new projects and modules with PHP 8 and Vue.js 3, applying best practices and modern architectures.',
          'Support and maintenance of legacy systems developed in PHP 6 and Vue.js 2 with automated QA coverage.',
          'Translation of end-user requirements into clear technical specifications and prioritization based on business impact.',
          'Project activity management and tracking with Jira, keeping delivery timelines aligned with stakeholders.'
        ]
      },
      {
        title: 'Software Analyst',
        company: 'Centro Acero',
        duration: 'October 2022 – Present',
        location: 'Ecuador',
        highlights: [
          'Technical helpdesk support, resolution of connectivity, ERP, and hardware incidents through Zoho Desk and direct user communication.',
          'Proactive monitoring of servers, networks, and critical services to anticipate and resolve incidents before affecting operations.',
          'Infrastructure administration: VMware virtual machines, Sophos/Fortinet firewalls, and SQL Server databases with continuous maintenance.',
          'ERP development and maintenance with Next.js, NestJS, and VB/.NET, adding reports and automations with PowerShell and Power Automate.'
        ]
      },
      {
        title: 'NOC Operator',
        company: 'PANATEL',
        duration: 'June 2022 – September 2022',
        location: 'Ecuador',
        highlights: [
          'Continuous monitoring of telecommunications systems, networks, and services with immediate response to alarms.',
          'Ticket management and first and second level technical support with close collaboration with infrastructure teams.',
          'Participation in server and network deployment and maintenance tasks to maintain service availability.'
        ]
      }
    ],
    
    education: [
      {
        period: 'August 2023 – Present',
        program: 'Information Technology Engineering',
        institution: 'State University of Milagro (UNEMI)',
        note: 'Deepening in software development, enterprise systems administration, and cybersecurity practices.'
      },
      {
        period: '2018 – 2021',
        program: 'Superior Technologist in Electronics',
        institution: 'Simón Bolívar Higher Technological Institute',
        note: 'Solid foundations in electronics, networks, and automation that strengthen comprehensive infrastructure vision.'
      }
    ],
    
    skillGroups: [
      {
        title: 'Backend',
        items: ['NestJS', 'Node.js', 'VB', '.NET Framework', 'PHP 8']
      },
      {
        title: 'Frontend',
        items: ['Next.js', 'JavaScript', 'Tailwind CSS', 'Vue.js', 'React']
      },
      {
        title: 'Databases',
        items: ['SQL Server', 'MySQL', 'Query design and optimization']
      },
      {
        title: 'IT Infrastructure',
        items: ['VMware', 'Sophos/Fortinet Firewalls', 'Hikvision', 'Zkteco']
      },
      {
        title: 'Tools',
        items: ['Jira', 'Git', 'Power Automate', 'PowerShell', 'VS Code']
      }
    ]
  }
}

const getPreferredTheme = () => {
  if (typeof window === 'undefined') {
    return 'dark' as Theme
  }

  const stored = localStorage.getItem('theme')
  if (stored === 'dark' || stored === 'light') {
    return stored
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

const getPreferredLanguage = (): Language => {
  if (typeof window === 'undefined') {
    return 'es'
  }

  const stored = localStorage.getItem('language')
  if (stored === 'es' || stored === 'en') {
    return stored
  }

  const browserLang = navigator.language.toLowerCase()
  return browserLang.startsWith('es') ? 'es' : 'en'
}

const App = () => {
  const [theme, setTheme] = React.useState<Theme>(getPreferredTheme)
  const [language, setLanguage] = React.useState<Language>(getPreferredLanguage)
  const [displayedTitle, setDisplayedTitle] = React.useState('')
  const [isTypingComplete, setIsTypingComplete] = React.useState(false)

  // Get current content based on language
  const currentContent = content[language]

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  React.useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  // Typewriter effect for title
  React.useEffect(() => {
    const title = currentContent.heroTitle
    setDisplayedTitle('')
    setIsTypingComplete(false)
    
    let index = 0
    const timer = setInterval(() => {
      if (index < title.length) {
        setDisplayedTitle(title.slice(0, index + 1))
        index++
      } else {
        setIsTypingComplete(true)
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [currentContent.heroTitle])

  React.useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (event: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) {
        setTheme(event.matches ? 'dark' : 'light')
      }
    }
    mediaQuery.addEventListener('change', handler)

    return () => {
      mediaQuery.removeEventListener('change', handler)
    }
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  const toggleLanguage = () => setLanguage((prev) => (prev === 'es' ? 'en' : 'es'))

  return (
    <div className="app-shell">
      <div className="theme-fab">
        <button
          type="button"
          className="btn theme-toggle-fab"
          onClick={toggleTheme}
          aria-label={currentContent.themeAriaLabel(theme)}
          style={{ marginBottom: '0.5rem' }}
        >
          <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>
        <button
          type="button"
          className="btn theme-toggle-fab"
          onClick={toggleLanguage}
          aria-label={currentContent.languageAriaLabel}
        >
          <span style={{ fontSize: '0.875rem', fontWeight: '600', letterSpacing: '0.05em' }}>
            {language === 'es' ? 'EN' : 'ES'}
          </span>
        </button>
      </div>
      <main className="content">
        <header className="hero-card">
          <div className="hero-grid">
            <div className="hero-content">
              <p className="eyebrow">{currentContent.heroEyebrow}</p>
              <h1 className="typewriter-title">
                {displayedTitle}
                {!isTypingComplete && <span className="cursor">|</span>}
              </h1>
              <p className="hero-summary">
                {currentContent.heroSummary}
              </p>
              <div className="hero-meta">
                <div>
                  <p className="hero-label">{currentContent.heroSpecialtiesLabel}</p>
                  <p className="hero-detail">{currentContent.heroSpecialtiesDetail}</p>
                </div>
                <div>
                  <p className="hero-label">{currentContent.heroAttitudeLabel}</p>
                  <p className="hero-detail">{currentContent.heroAttitudeDetail}</p>
                </div>
              </div>
              <div className="hero-actions">
                <div className="contact-links">
                  <a href="mailto:riofriomateo97@gmail.com" className="contact-link">
                    <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                    riofriomateo97@gmail.com
                  </a>
                  <a href="tel:+593999979426" className="contact-link">
                    <i className="fa-solid fa-phone" aria-hidden="true"></i>
                    (+593) 99 997 9426
                  </a>
                  <span className="contact-link">
                    <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                    Guayaquil, Ecuador
                  </span>
                  <a href="https://www.linkedin.com/in/jose-mateo-riofrio" target="_blank" rel="noopener noreferrer" className="contact-link">
                    <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
                    LinkedIn
                  </a>
                </div>
              </div>
              <div className="hero-focus">
                {currentContent.focusStatements.map((statement) => (
                  <span key={statement} className="focus-tag">{statement}</span>
                ))}
              </div>
            </div>
            <div className="hero-photo">
              <div className="photo-ring">
                <img src="src\assets\foto_perfil.png" alt="Foto de perfil" />
              </div>
              <p className="photo-caption">{currentContent.photoCaption}</p>
            </div>
          </div>
        </header>

        <section className="section-card">
          <div className="section-heading">
            <p className="eyebrow">{currentContent.experienceEyebrow}</p>
            <h2>{currentContent.experienceTitle}</h2>
            <p>
              {currentContent.experienceDescription}
            </p>
          </div>
          <div className="experience-grid">
            {currentContent.experiences.map((experience) => (
              <article className="experience-card" key={experience.title + experience.company}>
                <header>
                  <div>
                    <p className="eyebrow">{experience.duration}</p>
                    <h3>{experience.title}</h3>
                  </div>
                  <p className="experience-location">
                    {experience.company} · {experience.location}
                  </p>
                </header>
                <ul>
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-card">
          <div className="section-heading">
            <p className="eyebrow">{currentContent.educationEyebrow}</p>
            <h2>{currentContent.educationTitle}</h2>
            <p>{currentContent.educationDescription}</p>
          </div>
          <div className="education-grid">
            {currentContent.education.map((entry) => (
              <article className="education-card" key={entry.program}>
                <p className="eyebrow">{entry.period}</p>
                <h3>{entry.program}</h3>
                <p className="education-institution">{entry.institution}</p>
                <p>{entry.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-card">
          <div className="section-heading">
            <p className="eyebrow">{currentContent.skillsEyebrow}</p>
            <h2>{currentContent.skillsTitle}</h2>
          </div>
          <div className="skills-grid">
            {currentContent.skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
