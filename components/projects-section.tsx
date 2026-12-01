"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, ExternalLink, Github, Star } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

// shortcut: star counts are a snapshot of the GitHub API on 2026-11-30, refresh manually when needed.
// Only non-fork, non-profile repos are listed; descriptions are GitHub's own text, never invented.
const projects: {
  name: string
  description?: string
  language: string
  stars: number
  repoUrl: string
  demoUrl?: string
}[] = [
  {
    name: "BOOZ",
    language: "JavaScript",
    stars: 0,
    repoUrl: "https://github.com/Alejandro-27/BOOZ",
    demoUrl: "https://booz-shoes.vercel.app",
  },
  {
    name: "Platea",
    language: "JavaScript",
    stars: 0,
    repoUrl: "https://github.com/Alejandro-27/Platea",
  },
  {
    name: "olimphestia",
    language: "TypeScript",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/olimphestia",
    demoUrl: "https://olimphestia.pages.dev",
  },
  {
    name: "OptiTurno",
    language: "TypeScript",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/OptiTurno",
    demoUrl: "https://opti-turno.vercel.app",
  },
  {
    name: "alerta-simica",
    language: "TypeScript",
    stars: 3,
    repoUrl: "https://github.com/Alejandro-27/alerta-simica",
    demoUrl: "https://alerta-simica.vercel.app",
  },
  {
    name: "Notevo",
    language: "TypeScript",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/Notevo",
  },
  {
    name: "Nexura",
    language: "TypeScript",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/Nexura",
  },
  {
    name: "element-commerce",
    description: "Tienda virtual desarrollada con bun.js",
    language: "JavaScript",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/element-commerce",
  },
  {
    name: "factory_code_errors",
    language: "Python",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/factory_code_errors",
  },
  {
    name: "CryptoPulse",
    language: "TypeScript",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/CryptoPulse",
  },
  {
    name: "WhatsApp_Sender",
    language: "Python",
    stars: 3,
    repoUrl: "https://github.com/Alejandro-27/WhatsApp_Sender",
  },
  {
    name: "gestion_gastos",
    description: "Sistema de gestión de gastos",
    language: "HTML",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/gestion_gastos",
  },
  {
    name: "multiple-request",
    language: "JavaScript",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/multiple-request",
  },
  {
    name: "Task-Manager-PHP",
    language: "PHP",
    stars: 2,
    repoUrl: "https://github.com/Alejandro-27/Task-Manager-PHP",
  },
]

export function ProjectsSection() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t.projects.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.projects.subtitle}
          </p>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0">
          {projects.map((project, index) => (
            <li
              key={project.name}
              className={`flex flex-col rounded-2xl border border-border/60 bg-card/60 p-6 min-w-0 ${
                isVisible ? "animate-fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.04}s` }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-lg font-bold text-foreground break-words min-w-0">
                  {project.name}
                </h3>
                <Github className="w-5 h-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              </div>

              {project.description && (
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>
              )}

              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-auto pt-4">
                <span className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  {project.language}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5" aria-hidden="true" />
                  <span aria-label={t.a11y.stars(project.stars)}>{project.stars}</span>
                </span>
                <span className="flex items-center gap-2 ml-auto">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.a11y.viewRepo(project.name)}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.a11y.openDemo(project.name)}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-12">
          <a
            href="https://github.com/Alejandro-27?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-6 text-sm font-medium text-foreground hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            {t.projects.viewAll}
          </a>
        </div>
      </div>
    </section>
  )
}
