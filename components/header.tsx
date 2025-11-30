"use client"

import Link from "next/link"
import { Menu, X, Moon, Sun } from "lucide-react"
import { useState } from "react"
import { useTheme } from "@/hooks/use-theme"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, toggleTheme, mounted } = useTheme()

  return (
    <header className="sticky top-0 z-50 glass-effect border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold gradient-text">
              WebDesign Co.
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-foreground/80 hover:text-primary transition-colors">
              Inicio
            </a>
            <a href="#servicios" className="text-foreground/80 hover:text-primary transition-colors">
              Servicios
            </a>
            <a href="#portafolio" className="text-foreground/80 hover:text-primary transition-colors">
              Portafolio
            </a>
            <a href="#contacto" className="text-foreground/80 hover:text-primary transition-colors">
              Contacto
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg glass-effect hover:bg-primary/10 transition-colors"
              aria-label="Cambiar tema"
              title={theme === "light" ? "Modo oscuro" : "Modo claro"}
            >
              {mounted && (
                <>
                  {theme === "light" ? (
                    <Moon className="w-5 h-5 text-foreground" />
                  ) : (
                    <Sun className="w-5 h-5 text-foreground" />
                  )}
                </>
              )}
            </button>

            <a
              href="https://wa.me/54993798818?text=Hola%20quiero%20cotizar%20un%20proyecto%20web"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-2.5 rounded-lg font-medium neon-glow transition-all duration-300 hover:shadow-2xl"
            >
              Cotizar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg glass-effect hover:bg-primary/10 transition-colors"
              aria-label="Cambiar tema"
            >
              {mounted && (
                <>
                  {theme === "light" ? (
                    <Moon className="w-5 h-5 text-foreground" />
                  ) : (
                    <Sun className="w-5 h-5 text-foreground" />
                  )}
                </>
              )}
            </button>

            <button className="text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <a
              href="#inicio"
              className="block text-foreground/80 hover:text-primary transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Inicio
            </a>
            <a
              href="#servicios"
              className="block text-foreground/80 hover:text-primary transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Servicios
            </a>
            <a
              href="#portafolio"
              className="block text-foreground/80 hover:text-primary transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Portafolio
            </a>
            <a
              href="#contacto"
              className="block text-foreground/80 hover:text-primary transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contacto
            </a>
            <a
              href="https://wa.me/54993798818?text=Hola%20quiero%20cotizar%20un%20proyecto%20web"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-2 rounded-lg font-medium text-center"
            >
              Cotizar
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
