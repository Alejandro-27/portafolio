"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"

const navLinks = [
  { href: "#inicio", key: "inicio" },
  { href: "#stack", key: "stack" },
  { href: "#infraestructura", key: "infra" },
  { href: "#proyectos", key: "projects" },
  { href: "#contacto", key: "contact" },
] as const

export function Navbar() {
  const { t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("inicio")
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      const sections = ["inicio", "stack", "infraestructura", "proyectos", "contacto"]
      const scrollPos = window.scrollY + window.innerHeight / 3

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const { offsetTop, offsetHeight } = el
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // El drawer se cierra con Escape y con el botón nativo del navegador;
  // onClose mantiene el estado de React sincronizado en todos los casos.
  const handleClose = () => {
    setIsMenuOpen(false)
    document.body.style.overflow = ""
  }

  const openMenu = () => {
    dialogRef.current?.showModal()
    document.body.style.overflow = "hidden"
    setIsMenuOpen(true)
  }

  const closeMenu = () => dialogRef.current?.close()

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border/50 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          <Link href="#inicio" className="shrink-0 text-xl font-bold text-primary">
            {"<Alejandro />"}
          </Link>

          <nav aria-label={t.a11y.mainNav} className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t.nav[link.key]}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              )
            })}
            <div className="ml-2 pl-2 border-l border-border flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </nav>

          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={openMenu}
              aria-label={t.a11y.openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="min-h-11 min-w-11 flex items-center justify-center rounded-xl text-muted-foreground hover:text-primary hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
            >
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label={t.a11y.menu}
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu()
        }}
        className="mobile-drawer"
      >
        <nav aria-label={t.a11y.mobileNav} className="mobile-drawer-sheet">
          <div className="flex items-center justify-between gap-4 mb-8">
            <span className="text-lg font-bold text-primary">{"<Alejandro />"}</span>
            <button
              type="button"
              autoFocus
              onClick={closeMenu}
              aria-label={t.a11y.closeMenu}
              className="min-h-11 min-w-11 flex items-center justify-center rounded-xl text-muted-foreground hover:text-primary hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-11 items-center px-4 py-3 rounded-xl text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "bg-secondary text-primary"
                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                    }`}
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="mt-6 pt-6 border-t border-border/60 flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-muted-foreground">{t.a11y.language}</span>
            <LanguageToggle />
          </div>
        </nav>
      </dialog>
    </header>
  )
}
