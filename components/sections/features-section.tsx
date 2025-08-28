"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const features = [
  {
    id: "foundation",
    title: "Técnicas Fundamentales",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
        />
      </svg>
    ),
    content:
      "Domina los principios fundamentales de la ingeniería de prompts incluyendo estructura, configuración de contexto, definición de roles y formato de salida. Aprende cómo crear prompts que consistentemente entreguen resultados profesionales.",
  },
  {
    id: "advanced",
    title: "Estrategias Avanzadas",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964m-5.272 18.012l.536-1.464m-9.5-16.097l.536-1.464"
        />
      </svg>
    ),
    content:
      "Explora técnicas sofisticadas como prompting de cadena de pensamiento, aprendizaje de pocos ejemplos, encadenamiento de prompts y meta-prompting. Estos métodos desbloquean las capacidades de razonamiento de la IA y permiten completar tareas complejas.",
  },
  {
    id: "enterprise",
    title: "Aplicaciones Empresariales",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 01-1.125-1.125v-3.75zM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-8.25zM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-2.25z"
        />
      </svg>
    ),
    content:
      "Aprende cómo las empresas Fortune 500 implementan ingeniería de prompts a escala. Cubre automatización de flujos de trabajo, aseguramiento de calidad, bibliotecas de prompts e integración con procesos empresariales.",
  },
]

export function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState("foundation")

  return (
    <section
      className=" py-12 md:py-24 space-y-12 md:space-y-24 max-w-7xl mx-auto overflow-hidden border-t border-gray-200 rounded-lg"
      id="features"
    >
      <div className="px-4 md:px-8">
        <h2 className="font-extrabold text-3xl md:text-4xl lg:text-6xl tracking-tight mb-3 text-primary-heading">
          Cada técnica es una puerta de entrada
          <span className="block mt-2 text-primary-heading">al dominio de la IA y resultados profesionales</span>
        </h2>
        <p className="text-primary-text mb-4 text-xl font-medium">Este ebook cubre tres áreas principales:</p>
        <p className="text-primary-heading mb-12 text-lg">
          Desde conceptos fundamentales hasta técnicas avanzadas de nivel empresarial que los profesionales usan
          diariamente.
        </p>
        <div className="flex flex-col gap-8 md:gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch gap-4 md:gap-8">
            <ul className="w-full">
              {features.map((feature) => (
                <li key={feature.id}>
                  <button
                    className="relative flex gap-2 items-center w-full py-5 text-base font-medium text-left md:text-lg transition-colors hover:bg-gray-100 rounded-lg px-2"
                    onClick={() => setActiveFeature(feature.id)}
                    aria-expanded={activeFeature === feature.id}
                  >
                    <span
                      className={cn(
                        "duration-100 transition-colors",
                        activeFeature === feature.id ? "text-primary-heading" : "text-primary-heading",
                      )}
                    >
                      {feature.icon}
                    </span>
                    <span
                      className={cn(
                        "flex-1 transition-colors",
                        activeFeature === feature.id ? "text-primary-heading font-semibold" : "text-primary-text",
                      )}
                    >
                      <h3 className="inline">{feature.title}</h3>
                    </span>
                  </button>
                  <div
                    className={cn(
                      "transition-all duration-300 ease-in-out overflow-hidden text-primary-text px-2",
                      activeFeature === feature.id ? "max-h-96 opacity-100 pb-5" : "max-h-0 opacity-0",
                    )}
                  >
                    <div className="leading-relaxed">{feature.content}</div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="hidden lg:block">
              <div className="bg-gradient-to-br from-button-light-bg to-[#E0D8C7] backdrop-blur-md rounded-lg border border-gray-200 p-8 h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4 text-primary-heading">
                    {features.find((f) => f.id === activeFeature)?.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-primary-heading mb-2">
                    {features.find((f) => f.id === activeFeature)?.title}
                  </h3>
                  <p className="text-primary-text">{features.find((f) => f.id === activeFeature)?.content}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
