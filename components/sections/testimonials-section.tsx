"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

interface Testimonial {
  id: string
  content: string
  author: string
  role: string
  avatar: string
  rating: number
}

interface TestimonialSliderProps {
  testimonials: Testimonial[]
  autoPlay?: boolean
  autoPlayInterval?: number
}

export function TestimonialSlider({ testimonials, autoPlay = true, autoPlayInterval = 5000 }: TestimonialSliderProps) {
  const [currentPage, setCurrentPage] = useState(0)
  const itemsPerPage = 3
  const totalPages = Math.ceil(testimonials.length / itemsPerPage)

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % totalPages)
    }, autoPlayInterval)

    return () => clearInterval(interval)
  }, [autoPlay, autoPlayInterval, totalPages])

  const getCurrentTestimonials = () => {
    const start = currentPage * itemsPerPage
    return testimonials.slice(start, start + itemsPerPage)
  }

  const goToPage = (page: number) => {
    setCurrentPage(page)
  }

  const goToPrevious = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  const goToNext = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={cn("w-5 h-5", i < rating ? "text-primary-heading" : "text-gray-300")}
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
      </svg>
    ))
  }

  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {getCurrentTestimonials().map((testimonial) => (
          <div
            key={testimonial.id}
            className="relative flex flex-col bg-gradient-to-br to-[#EADFC7] backdrop-blur-md rounded-lg border border-gray-200 p-8 shadow-lg"
          >
            <div className="flex mb-4 mt-2">{renderStars(testimonial.rating)}</div>
            <blockquote className="flex-1 mb-6">
              <p className="relative text-base text-primary-heading">"{testimonial.content}"</p>
            </blockquote>
            <div className="flex items-center mt-auto">
              <div className="flex-shrink-0 mr-4">
                <img
                  alt={testimonial.author}
                  width="48"
                  height="48"
                  className="h-12 w-12 rounded-full object-cover"
                  src={testimonial.avatar || "/placeholder.svg"}
                />
              </div>
              <div>
                <div className="text-base font-medium text-primary-heading">{testimonial.author}</div>
                <div className="text-sm text-primary-text">{testimonial.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-center mt-12 gap-4">
        <button
          onClick={goToPrevious}
          className="p-2 rounded-full border bg-button-light-bg border-gray-200 text-primary-text transition-colors hover:bg-gray-200"
          aria-label="Testimonios anteriores"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>

        <div className="flex items-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => goToPage(i)}
              className={cn(
                "w-3 h-3 rounded-full transition-all",
                i === currentPage ? "bg-primary-heading" : "bg-primary-text hover:bg-primary-text",
              )}
              aria-label={`Ir a la página ${i + 1} de testimonios`}
            />
          ))}
        </div>

        <button
          onClick={goToNext}
          className="p-2 rounded-full border bg-button-light-bg border-gray-200 text-primary-text transition-colors hover:bg-gray-200"
          aria-label="Siguientes testimonios"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>

      <div className="text-center mt-4">
        <span className="text-sm text-primary-text">
          Mostrando {currentPage * itemsPerPage + 1}-{Math.min((currentPage + 1) * itemsPerPage, testimonials.length)}{" "}
          de {testimonials.length} testimonios
        </span>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  const testimonials = [
    {
      id: "1",
      content:
        "Este ebook transformó completamente cómo abordo la IA. Las técnicas avanzadas aumentaron la calidad de mis resultados en un 300% y redujeron dramáticamente mi tiempo de iteración. Ahora soy el experto en IA de referencia en mi equipo.",
      author: "Sarah Chen",
      role: "Gerente de Producto IA, Google",
      avatar: "https://i.pravatar.cc/150?u=sarah-chen",
      rating: 5,
    },
    {
      id: "2",
      content:
        "He estado trabajando con IA durante 3 años, pero esta guía me mostró técnicas que nunca supe que existían. Solo el prompting de cadena de pensamiento ha revolucionado cómo construyo flujos de trabajo de IA para nuestros clientes.",
      author: "Marcus Rodriguez",
      role: "Consultor de IA y Fundador",
      avatar: "https://i.pravatar.cc/150?u=marcus-rodriguez",
      rating: 5,
    },
    {
      id: "3",
      content:
        "Como científico de datos, pensé que sabía cómo usar la IA efectivamente. Este ebook me demostró lo contrario. Las técnicas de nivel empresarial me han hecho indispensable para mi organización. El ROI fue inmediato.",
      author: "Dra. Emily Watson",
      role: "Científica de Datos Senior, Microsoft",
      avatar: "https://i.pravatar.cc/150?u=emily-watson",
      rating: 5,
    },
    {
      id: "4",
      content:
        "La diferencia entre antes y después de leer este libro es abismal. Mis prompts ahora generan contenido que parece escrito por un experto de la industria. Mis clientes están impresionados con la calidad.",
      author: "Carlos Mendoza",
      role: "Consultor de Marketing Digital",
      avatar: "https://i.pravatar.cc/150?u=carlos-mendoza",
      rating: 5,
    },
    {
      id: "5",
      content:
        "Implementamos estas técnicas en toda nuestra empresa y los resultados han sido extraordinarios. La productividad de nuestro equipo se ha triplicado y la calidad de nuestros entregables ha mejorado significativamente.",
      author: "Ana Gutierrez",
      role: "Directora de Innovación, Telefónica",
      avatar: "https://i.pravatar.cc/150?u=ana-gutierrez",
      rating: 5,
    },
    {
      id: "6",
      content:
        "Este es el recurso más valioso que he encontrado sobre ingeniería de prompts. Las técnicas de meta-prompting han cambiado completamente mi forma de trabajar con modelos de lenguaje.",
      author: "Diego Silva",
      role: "Ingeniero de ML, Amazon",
      avatar: "https://i.pravatar.cc/150?u=diego-silva",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-primary-bg">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary-heading mb-4">
            Mira lo que dicen los profesionales de IA
          </h2>
          <p className="text-lg text-primary-text max-w-3xl">
            Comentarios reales de profesionales que han transformado sus habilidades de IA con nuestras técnicas
          </p>
        </div>
        <TestimonialSlider testimonials={testimonials} />
      </div>
    </section>
  )
}
