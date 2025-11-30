"use client"

import { ExternalLink } from "lucide-react"
import fashionecommerce from "../public/fashion-ecommerce.webp" 

const portfolioItems = [
  {
    title: "E-commerce Fashion",
    description: "Tienda online con conversión optimizada",
    image: "fashion-ecommerce.webp",
  },
  {
    title: "SaaS Landing",
    description: "Landing page para startup tech",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
  },
  {
    title: "Portafolio Creativo",
    description: "Portafolio interactivo profesional",
    image: "portafolio.png",
  },
  {
    title: "Agencia Digital",
    description: "Sitio web completo y funcional",
    image: "agencia-digital.webp",
  },
  {
    title: "Blog Premium",
    description: "Blog profesional con CMS",
    image: "blog-premiun.jpg",
  },
  {
    title: "App Landing",
    description: "Landing page para aplicación",
    image: "App-landing.png",
  },
]

export default function Portfolio() {
  return (
    <section id="portafolio" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-accent/15 rounded-full mix-blend-screen filter blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-primary/15 rounded-full mix-blend-screen filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">Nuestros Proyectos</h2>
          <p className="text-lg text-foreground/60">Trabajos realizados con excelencia y profesionalismo</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl glass-effect border border-white/10 hover:border-primary/30 transition-all duration-300 hover-lift cursor-pointer"
            >
              <img
                src={item.image || "/placeholder"}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-between p-6">
                <div className="flex justify-end">
                  <ExternalLink className="w-6 h-6 text-primary opacity-0 group-hover:opacity-100 transition transform group-hover:translate-x-1" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-foreground/80">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
