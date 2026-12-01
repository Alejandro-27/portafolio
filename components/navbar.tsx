"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#stack", label: "Tecnologías" },
  { href: "#infraestructura", label: "DevOps & Infraestructura" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
]

export function Navbar() {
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

          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-2">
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
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              )
            })}
            <div className="ml-2 pl-2 border-l border-border">
              <ThemeToggle />
            </div>
          </nav>

          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={openMenu}
              aria-label="Abrir menú"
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
        aria-label="Menú de navegación"
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu()
        }}
        className="mobile-drawer"
      >
        <nav aria-label="Navegación móvil" className="mobile-drawer-sheet">
          <div className="flex items-center justify-between gap-4 mb-8">
            <span className="text-lg font-bold text-primary">{"<Alejandro />"}</span>
            <button
              type="button"
              autoFocus
              onClick={closeMenu}
              aria-label="Cerrar menú"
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
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </dialog>
    </header>
  )
}
