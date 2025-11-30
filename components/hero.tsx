"use client"

import { ArrowRight, Sparkles } from "lucide-react"

export default function Hero() {
  const handlePortfolioClick = () => {
    const element = document.getElementById("portafolio")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="inicio" className="relative min-h-screen py-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-3xl animate-float" />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 right-0 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="inline-block">
              <div className="glass-effect px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 w-fit">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="gradient-text">Soluciones Web Futuristas</span>
              </div>
            </div>

            <div>
              <h1 className="text-6xl md:text-7xl font-bold text-foreground mb-4 leading-tight">
                Diseño Web que
                <br />
                <span className="gradient-text animate-glow-pulse inline-block">Convierte en Ventas</span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-lg text-foreground/70 leading-relaxed">
              Creamos experiencias digitales futuristas que transforman visitantes en clientes. Diseño de vanguardia,
              estratégico y orientado a resultados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/54993798818?text=Hola%20quiero%20cotizar%20un%20proyecto%20web"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-4 rounded-xl font-medium inline-flex items-center justify-center gap-2 hover-lift neon-glow"
              >
                Cotizar Ahora
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={handlePortfolioClick}
                className="glass-effect border-2 border-primary/50 text-primary px-8 py-4 rounded-xl font-medium hover:border-primary hover:bg-primary/10 transition-all duration-300 hover-lift"
              >
                Ver Portafolio
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              {[
                { number: "150+", label: "Proyectos" },
                { number: "98%", label: "Clientes Satisfechos" },
                { number: "5+", label: "Años Experiencia" },
              ].map((stat, i) => (
                <div key={i} className="glass-effect rounded-lg p-4">
                  <div className="text-3xl font-bold gradient-text">{stat.number}</div>
                  <p className="text-sm text-foreground/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="glass-effect rounded-2xl p-2 hover-lift">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=500&fit=crop"
                alt="Equipo profesional diseñando"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
