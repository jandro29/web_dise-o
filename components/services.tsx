"use client"

const services = [
  {
    number: "01",
    icon: "🚀",
    title: "Landing Pages",
    description: "Páginas de conversión de alto impacto diseñadas para captar leads y maximizar ventas.",
    features: ["Responsive", "SEO Optimizado", "Rápido"],
  },
  {
    number: "02",
    icon: "🌐",
    title: "Sitios Web",
    description: "Sitios web profesionales y escalables construidos con las últimas tecnologías.",
    features: ["Completo", "Mantenible", "Seguro"],
  },
  {
    number: "03",
    icon: "✨",
    title: "Diseño UI/UX",
    description: "Interfaces hermosas y funcionales que crean experiencias de usuario excepcionales.",
    features: ["Moderno", "Intuitivo", "Accesible"],
  },
  {
    number: "04",
    icon: "📱",
    title: "Mobile First",
    description: "Diseños que se adaptan perfectamente a cualquier dispositivo y tamaño de pantalla.",
    features: ["Responsive", "Flexible", "Optimizado"],
  },
  {
    number: "05",
    icon: "⚡",
    title: "Optimización Web",
    description: "Sitios rápidos, seguros y totalmente optimizados para motores de búsqueda.",
    features: ["Performance", "SEO", "Seguridad"],
  },
  {
    number: "06",
    icon: "🔧",
    title: "Mantenimiento",
    description: "Soporte continuo, actualizaciones regulares y monitoreo para tu tranquilidad.",
    features: ["24/7", "Actualizado", "Confiable"],
  },
]

export default function Services() {
  return (
    <section id="servicios" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-secondary/15 rounded-full mix-blend-screen filter blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-primary/15 rounded-full mix-blend-screen filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">Servicios</h2>
          <p className="text-lg text-foreground/60">Soluciones completas para tu presencia digital</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-8 hover-lift group border border-white/10 hover:border-primary/30 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <span className="text-sm font-bold text-primary/70">{service.number}</span>
              </div>

              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>

              <p className="text-foreground/60 mb-6 leading-relaxed">{service.description}</p>

              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="text-sm px-3 py-1 glass-effect rounded-full text-primary/80 border border-primary/20"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
