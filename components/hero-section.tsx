"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown, Github, GitlabIcon } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"

type TypedTextProps = {
  texts: string[]
  className?: string
}

const bioKindClass: Record<string, string> = {
  role: "text-foreground font-medium",
  teal: "text-teal-500 font-medium",
  cyan: "text-cyan-500 font-medium",
}

export function HeroSection() {
  const { t } = useLanguage()
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    container.addEventListener("mousemove", handleMouseMove)
    return () => container.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const roles = t.hero.roles

  return (
    <section
      id="inicio"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, var(--hero-glow) 0%, transparent 55%),
          var(--hero-gradient)
        `,
      }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-teal-500/5 blur-[80px] dark:bg-teal-500/10 animate-pulse-slow"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-cyan-500/5 blur-[100px] dark:bg-cyan-500/8 animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-emerald-500/3 blur-[60px] animate-pulse-slow"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-center">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="text-sm font-medium text-teal-600 dark:text-teal-400">
            {t.hero.available}
          </span>
        </div>

        {/* Avatar */}
        <div className="mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="relative mx-auto w-32 h-32 rounded-full overflow-hidden border-2 border-teal-500/20 shadow-xl">
            <img
              src="https://avatars.githubusercontent.com/u/111201111?v=4"
              alt="Alejandro Gómez"
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-teal-400 rounded-full flex items-center justify-center border-2 border-background">
              <Github className="w-4 h-4 text-background" />
            </div>
          </div>
        </div>

        {/* Main Title */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="text-foreground">{t.hero.greeting}</span>
          <br />
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-500">
              Alejandro
            </span>
            <span className="text-foreground"> Gómez</span>
          </span>
        </h1>

        {/* Animated role subtitle */}
        <div
          className="mb-8 h-10 animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          <TypedText texts={roles} />
        </div>

        {/* Bio */}
        <p
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          {t.hero.bio.map((segment, index) =>
            segment.br ? (
              <br key={index} className="hidden sm:block" />
            ) : (
              <span key={index} className={segment.kind ? bioKindClass[segment.kind] : undefined}>
                {segment.text}
              </span>
            ),
          )}
        </p>

        {/* Scroll indicator */}
        <div className="mb-8 flex justify-center animate-bounce">
          <Link
            href="#stack"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            <span className="text-xs uppercase tracking-wider">{t.hero.explore}</span>
            <ArrowDown className="h-5 w-5" />
          </Link>
        </div>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none mx-auto animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          <Button
            className="group h-12 px-8 text-base rounded-xl w-full sm:w-auto sm:min-w-[11rem] bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-500/20"
            asChild
          >
            <Link href="https://github.com/Alejandro-27" target="_blank" rel="noopener noreferrer">
              <Github className="h-5 w-5 group-hover:scale-110 transition-transform" />
              GitHub
            </Link>
          </Button>

          <Button
            variant="outline"
            className="group h-12 px-8 text-base rounded-xl w-full sm:w-auto sm:min-w-[11rem] border-teal-500/30 hover:border-teal-500 hover:bg-teal-500/10 text-foreground"
            asChild
          >
            <Link href="https://gitlab.com/Alejandro_g27" target="_blank" rel="noopener noreferrer">
              <GitlabIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
              GitLab
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function TypedText({ texts }: { texts: string[] }) {
  const [current, setCurrent] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const fullText = texts[current]

    if (!isDeleting) {
      if (displayed.length < fullText.length) {
        const timeout = setTimeout(() => {
          setDisplayed(fullText.slice(0, displayed.length + 1))
        }, 100)
        return () => clearTimeout(timeout)
      } else {
        const timeout = setTimeout(() => setIsDeleting(true), 2500)
        return () => clearTimeout(timeout)
      }
    } else {
      if (displayed.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayed(fullText.slice(0, displayed.length - 1))
        }, 50)
        return () => clearTimeout(timeout)
      } else {
        setIsDeleting(false)
        setCurrent((c) => (c + 1) % texts.length)
      }
    }
  }, [displayed, isDeleting, current, texts])

  return (
    <span className="text-2xl sm:text-3xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-400">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  )
}
