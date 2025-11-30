"use client"

import { useState } from "react"
import { Mail, MessageSquare, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    proyecto: "",
    mensaje: "",
  })

  const handleChange = (e: any) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ nombre: "", email: "", proyecto: "", mensaje: "" })
  }

  return (
    <section id="contacto" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/15 rounded-full mix-blend-screen filter blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/15 rounded-full mix-blend-screen filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col justify-center space-y-8 animate-slide-up">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Comencemos tu Proyecto</h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Contáctanos hoy mismo para una consulta gratuita. Estamos listos para llevar tu negocio al siguiente
                nivel con soluciones digitales innovadoras.
              </p>
            </div>

            <div className="space-y-4">
              <div className="glass-effect rounded-xl p-4 flex items-center gap-4 hover-lift">
                <Mail className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <p className="text-sm text-foreground/60">Email</p>
                  <p className="text-foreground font-medium">correo@gmail.com</p>
                </div>
              </div>
              <div className="glass-effect rounded-xl p-4 flex items-center gap-4 hover-lift">
                <MessageSquare className="w-6 h-6 text-secondary flex-shrink-0" />
                <div>
                  <p className="text-sm text-foreground/60">WhatsApp</p>
                  <p className="text-foreground font-medium">numero</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/54993798818?text=Hola%20quiero%20cotizar%20un%20proyecto%20web"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-4 rounded-xl font-medium inline-flex items-center justify-center gap-2 hover-lift neon-glow w-fit"
            >
              <MessageSquare className="w-5 h-5" />
              Cotizar por WhatsApp
            </a>
          </div>

          <div className="glass-effect rounded-2xl p-8 border border-white/10 hover-lift">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Tu nombre</label>
                <input
                  type="text"
                  name="nombre"
                  placeholder="Juan Pérez"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg glass-effect border border-white/10 bg-white/5 text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Tu email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg glass-effect border border-white/10 bg-white/5 text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Tipo de proyecto</label>
                <select
                  name="proyecto"
                  value={formData.proyecto}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg glass-effect border border-white/10 bg-white/5 text-foreground focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all duration-300"
                >
                  <option value="" className="bg-gray-900">
                    Selecciona un tipo
                  </option>
                  <option value="landing" className="bg-gray-900">
                    Landing Page
                  </option>
                  <option value="sitio" className="bg-gray-900">
                    Sitio Web Completo
                  </option>
                  <option value="tienda" className="bg-gray-900">
                    Tienda Online
                  </option>
                  <option value="otro" className="bg-gray-900">
                    Otro
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Cuéntanos tu proyecto</label>
                <textarea
                  name="mensaje"
                  placeholder="Describe tu idea, necesidades y objetivos..."
                  rows={5}
                  value={formData.mensaje}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg glass-effect border border-white/10 bg-white/5 text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-4 rounded-lg font-medium inline-flex items-center justify-center gap-2 neon-glow hover:shadow-lg transition-all duration-300"
              >
                <Send className="w-5 h-5" />
                Enviar Consulta
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
