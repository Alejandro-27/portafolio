export type Language = "es" | "en"

type BioSegment = { text: string; kind?: "role" | "teal" | "cyan"; br?: boolean }

const es = {
  a11y: {
    mainNav: "Navegación principal",
    mobileNav: "Navegación móvil",
    menu: "Menú de navegación",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
    switchTheme: "Cambiar tema",
    themeToLight: "Cambiar a tema claro",
    themeToDark: "Cambiar a tema oscuro",
    stars: (n: number) => `${n} estrellas`,
    viewRepo: (name: string) => `Ver ${name} en GitHub`,
    openDemo: (name: string) => `Abrir demo de ${name}`,
  },
  nav: {
    inicio: "Inicio",
    stack: "Tecnologías",
    infra: "DevOps & Infraestructura",
    projects: "Proyectos",
    contact: "Contacto",
  },
  hero: {
    available: "Disponible para nuevos proyectos",
    greeting: "Hola, soy",
    roles: [
      "Especialista Backend",
      "Desarrollador Full-Stack",
      "Optimizador de Sistemas",
      "Entusiasta de DevOps",
    ],
    bio: [
      { text: "Soy un " },
      { text: "Desarrollador Full-Stack", kind: "role" },
      { text: " enfocado en construir aplicaciones " },
      { text: "escalables", kind: "teal" },
      { text: ", " },
      { text: "mantenibles", kind: "teal" },
      { text: " y " },
      { text: "eficientes", kind: "teal" },
      { text: ". " },
      { text: "", br: true },
      { text: "Mis principales intereses son " },
      { text: "Desarrollo Backend", kind: "cyan" },
      { text: ", " },
      { text: "APIs", kind: "cyan" },
      { text: ", " },
      { text: "bases de datos", kind: "cyan" },
      { text: ", " },
      { text: "arquitectura de software", kind: "cyan" },
      { text: " y " },
      { text: "DevOps", kind: "cyan" },
      { text: "." },
    ] as BioSegment[],
    explore: "Explorar",
  },
  tech: {
    badge: "Tecnologías",
    title: "Stack Tecnológico",
    subtitle:
      "Tecnologías y herramientas que utilizo para construir soluciones robustas y escalables",
    categories: {
      languages: { title: "Lenguajes", description: "Lenguajes de programación que uso a diario" },
      backend: { title: "Backend", description: "Frameworks y runtimes del lado del servidor" },
      frontend: { title: "Frontend", description: "Tecnologías y frameworks del lado del cliente" },
      databases: { title: "Bases de Datos", description: "Bases de datos con las que trabajo" },
      devops: { title: "DevOps e Infraestructura", description: "Herramientas para despliegue y operación" },
      tools: { title: "Herramientas de Desarrollo", description: "Herramientas que impulsan mi productividad" },
    },
  },
  infra: {
    badge: "DevOps & Infraestructura",
    title: "Habilidades de Infraestructura",
    subtitle:
      "Experiencia en gestión de servidores, optimización de sistemas, contenedores y despliegue de aplicaciones",
    checklistTitle: "Backend y DevOps — Experiencia y conocimientos en:",
    checklist: [
      "Desarrollo de APIs RESTful",
      "Autenticación y autorización con JWT",
      "Arquitectura backend",
      "Diseño y gestión de bases de datos",
      "Docker y Docker Compose",
      "Entornos de desarrollo containerizados",
      "Flujos de trabajo con Git y GitHub",
      "Entornos de servidor Linux",
      "Integración de APIs",
      "Despliegue de aplicaciones",
      "Configuración de entornos",
    ],
    skills: {
      linuxAdmin: {
        title: "Administración Linux",
        description:
          "Gestión avanzada de servidores Debian/Ubuntu con configuración de servicios, seguridad y monitoreo.",
      },
      kernelTuning: {
        title: "Optimización de Kernel",
        description:
          "Ajuste de parámetros del kernel para máximo rendimiento en cargas de trabajo específicas.",
      },
      vercelDeploy: {
        title: "Despliegue en Vercel",
        description:
          "CI/CD automatizado, preview deployments y optimización de Edge Functions para aplicaciones globales.",
      },
      containers: {
        title: "Gestión de Contenedores",
        description:
          "Orquestación y administración de aplicaciones containerizadas con Docker y Docker Compose para entornos de desarrollo y producción.",
      },
      gitWorkflows: {
        title: "Git & GitHub Workflows",
        description:
          "Trabajo con ramas, pull requests y pipelines de CI/CD para mantener flujos de trabajo colaborativos y automatizados.",
      },
      databaseDesign: {
        title: "Diseño de Bases de Datos",
        description:
          "Diseño e implementación de esquemas de bases de datos relacionales y no relacionales, optimización de consultas.",
      },
      auth: {
        title: "Autenticación y Autorización",
        description:
          "Implementación de sistemas seguros de autenticación JWT y control de acceso basado en roles.",
      },
      linuxEnvs: {
        title: "Ambientes Linux",
        description:
          "Administración de entornos de servidor Linux, configuración de servicios, monitoreo y gestión de usuarios.",
      },
    },
    stats: {
      since: "En GitHub desde",
      repos: "Repositorios públicos",
      stars: "Estrellas acumuladas",
    },
  },
  projects: {
    title: "Proyectos Destacados",
    subtitle: "Repositorios públicos recientes, tomados directamente de mi perfil de GitHub",
    viewAll: "Ver todos los repositorios",
  },
  cta: {
    badge: "Conectemos",
    titleLine1: "¿Listo para llevar tu proyecto",
    titleLine2: "al siguiente nivel?",
    subtitle:
      "Estoy disponible para colaborar en proyectos desafiantes que requieran soluciones backend robustas, APIs escalables, arquitecturas de microservicios y despliegue eficiente en la nube.",
    social: {
      github: "Código abierto y proyectos personales",
      gitlab: "Proyectos y pipelines CI/CD",
    },
    contact: "Contáctame",
    footer: "Construido con Next.js, TypeScript y Tailwind CSS.",
    deployed: "Desplegado en Vercel",
  },
}

// Ensancha los literales de `es` para que `en` pueda declarar otros textos.
type Widen<T> = T extends (...args: infer A) => infer R
  ? (...args: A) => R
  : T extends string
    ? string
    : T extends readonly (infer U)[]
      ? Widen<U>[]
      : T extends object
        ? { [K in keyof T]: Widen<T[K]> }
        : T

export type Dictionary = Widen<typeof es>

const en: Dictionary = {
  a11y: {
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    menu: "Navigation menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    switchTheme: "Toggle theme",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    stars: (n: number) => `${n} stars`,
    viewRepo: (name: string) => `View ${name} on GitHub`,
    openDemo: (name: string) => `Open ${name} demo`,
  },
  nav: {
    inicio: "Home",
    stack: "Technologies",
    infra: "DevOps & Infrastructure",
    projects: "Projects",
    contact: "Contact",
  },
  hero: {
    available: "Available for new projects",
    greeting: "Hi, I'm",
    roles: ["Backend Specialist", "Full-Stack Developer", "Systems Optimizer", "DevOps Enthusiast"],
    bio: [
      { text: "I'm a " },
      { text: "Full-Stack Developer", kind: "role" },
      { text: " focused on building " },
      { text: "scalable", kind: "teal" },
      { text: ", " },
      { text: "maintainable", kind: "teal" },
      { text: " and " },
      { text: "efficient applications", kind: "teal" },
      { text: ". " },
      { text: "", br: true },
      { text: "My main interests are " },
      { text: "Backend Development", kind: "cyan" },
      { text: ", " },
      { text: "APIs", kind: "cyan" },
      { text: ", " },
      { text: "databases", kind: "cyan" },
      { text: ", " },
      { text: "software architecture", kind: "cyan" },
      { text: " and " },
      { text: "DevOps", kind: "cyan" },
      { text: "." },
    ],
    explore: "Explore",
  },
  tech: {
    badge: "Technologies",
    title: "Tech Stack",
    subtitle: "Technologies and tools I use to build robust, scalable solutions",
    categories: {
      languages: { title: "Languages", description: "Programming languages I use daily" },
      backend: { title: "Backend", description: "Server-side frameworks and runtimes" },
      frontend: { title: "Frontend", description: "Client-side technologies and frameworks" },
      databases: { title: "Databases", description: "Database technologies I work with" },
      devops: { title: "DevOps & Infrastructure", description: "Tools for deployment and operations" },
      tools: { title: "Development Tools", description: "Tools that boost my productivity" },
    },
  },
  infra: {
    badge: "DevOps & Infrastructure",
    title: "Infrastructure Skills",
    subtitle:
      "Experience managing servers, tuning systems, running containers and deploying applications",
    checklistTitle: "Backend and DevOps — Experience and knowledge in:",
    checklist: [
      "RESTful API development",
      "JWT authentication and authorization",
      "Backend architecture",
      "Database design and management",
      "Docker and Docker Compose",
      "Containerized development environments",
      "Git and GitHub workflows",
      "Linux server environments",
      "API integration",
      "Application deployment",
      "Environment configuration",
    ],
    skills: {
      linuxAdmin: {
        title: "Linux Administration",
        description:
          "Advanced management of Debian/Ubuntu servers, including service configuration, security and monitoring.",
      },
      kernelTuning: {
        title: "Kernel Optimization",
        description: "Kernel parameter tuning for maximum performance on specific workloads.",
      },
      vercelDeploy: {
        title: "Vercel Deployment",
        description:
          "Automated CI/CD, preview deployments and Edge Functions optimization for global applications.",
      },
      containers: {
        title: "Container Management",
        description:
          "Orchestration and management of containerized applications with Docker and Docker Compose for development and production environments.",
      },
      gitWorkflows: {
        title: "Git & GitHub Workflows",
        description:
          "Working with branches, pull requests and CI/CD pipelines to keep collaborative, automated workflows.",
      },
      databaseDesign: {
        title: "Database Design",
        description:
          "Design and implementation of relational and non-relational database schemas, plus query optimization.",
      },
      auth: {
        title: "Authentication & Authorization",
        description: "Implementation of secure JWT authentication and role-based access control.",
      },
      linuxEnvs: {
        title: "Linux Environments",
        description:
          "Managing Linux server environments, service configuration, monitoring and user management.",
      },
    },
    stats: {
      since: "On GitHub since",
      repos: "Public repositories",
      stars: "Stars earned",
    },
  },
  projects: {
    title: "Featured Projects",
    subtitle: "Recent public repositories, pulled straight from my GitHub profile",
    viewAll: "View all repositories",
  },
  cta: {
    badge: "Let's connect",
    titleLine1: "Ready to take your project",
    titleLine2: "to the next level?",
    subtitle:
      "I'm available to collaborate on challenging projects that need robust backend solutions, scalable APIs, microservice architectures and efficient cloud deployment.",
    social: {
      github: "Open source and personal projects",
      gitlab: "Projects and CI/CD pipelines",
    },
    contact: "Contact me",
    footer: "Built with Next.js, TypeScript and Tailwind CSS.",
    deployed: "Deployed on Vercel",
  },
}

export const dictionaries: Record<Language, Dictionary> = { es, en }
