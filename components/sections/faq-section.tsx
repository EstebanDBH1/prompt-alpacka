"use client"

import type React from "react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface FAQItem {
  question: string
  answer: string | React.ReactNode
}

interface FAQAccordionProps {
  items: FAQItem[]
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <ul className="space-y-0">
      {items.map((item, index) => (
        <li key={index} className="border-t border-gray-200">
          <button
            className="relative flex gap-2 items-center w-full py-5 text-base font-semibold text-left md:text-lg transition-colors text-primary-heading hover:bg-gray-100 rounded-lg px-2"
            onClick={() => toggleItem(index)}
            aria-expanded={openItems.includes(index)}
          >
            <span className="flex-1">{item.question}</span>
            <svg
              className={cn(
                "flex-shrink-0 w-4 h-4 ml-auto transition-transform duration-200 fill-primary-heading",
                openItems.includes(index) ? "rotate-45" : "rotate-0",
              )}
              viewBox="0 0 16 16"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect y="7" width="16" height="2" rx="1"></rect>
              <rect y="7" width="16" height="2" rx="1" className="rotate-90"></rect>
            </svg>
          </button>
          <div
            className={cn(
              "transition-all duration-300 ease-in-out overflow-hidden text-primary-text px-2",
              openItems.includes(index) ? "max-h-96 opacity-100 pb-5" : "max-h-0 opacity-0",
            )}
          >
            <div className="leading-relaxed">
              {typeof item.answer === "string" ? <p>{item.answer}</p> : item.answer}
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

const faqItems = [
  {
    question: "¿Qué es exactamente la ingeniería de prompts?",
    answer: (
      <div className="space-y-2 leading-relaxed">
        <p>
          La ingeniería de prompts es la ciencia y arte de crear entradas que guían a los modelos de IA para producir
          salidas específicas y de alta calidad. Implica entender cómo los modelos de IA procesan información y diseñar
          prompts que aprovechen sus capacidades de manera efectiva.
        </p>
        <p>
          Este ebook te enseña técnicas avanzadas utilizadas por profesionales para lograr resultados consistentes y de
          nivel profesional con sistemas de IA.
        </p>
      </div>
    ),
  },
  {
    question: "¿Necesito conocimientos técnicos para entender esto?",
    answer: (
      <div className="space-y-2 leading-relaxed">
        <p>
          ¡No se requieren conocimientos técnicos! El ebook comienza con fundamentos y progresivamente construye hacia
          conceptos avanzados.
        </p>
        <p>
          Explicamos todo en lenguaje sencillo con ejemplos prácticos. Ya seas un principiante completo o tengas alguna
          experiencia con IA, encontrarás valor en tu nivel.
        </p>
        <p>
          Las técnicas están diseñadas para ser inmediatamente aplicables, independientemente de tu experiencia técnica.
        </p>
      </div>
    ),
  },
  {
    question: "¿Con qué modelos de IA funcionan estas técnicas?",
    answer: (
      <div className="space-y-2 leading-relaxed">
        <p>
          Estas técnicas funcionan con todos los principales modelos de IA incluyendo ChatGPT, Claude, Gemini y otros
          modelos de lenguaje.
        </p>
        <p>
          Los principios son agnósticos al modelo, lo que significa que puedes aplicarlos en diferentes plataformas y
          sistemas de IA.
        </p>
        <p>
          También cubrimos optimizaciones específicas del modelo y cómo adaptar técnicas para diferentes capacidades de
          IA.
        </p>
      </div>
    ),
  },
  {
    question: "¿Qué tan rápido veré resultados?",
    answer: (
      <div className="space-y-2 leading-relaxed">
        <p>
          La mayoría de lectores ven mejoras inmediatas en sus salidas de IA dentro del primer día de aplicar las
          técnicas fundamentales.
        </p>
        <p>Solo los marcos básicos pueden mejorar tus resultados en 200-300% casi instantáneamente.</p>
        <p>
          Las técnicas avanzadas requieren más práctica pero típicamente muestran resultados significativos dentro de
          una semana de aplicación consistente.
        </p>
      </div>
    ),
  },
  {
    question: "¿Es adecuado para uso empresarial?",
    answer: (
      <div className="space-y-2 leading-relaxed">
        <p>El ebook incluye cobertura extensa de aplicaciones de nivel empresarial y estrategias de escalamiento.</p>
        <p>
          Cubrimos automatización de flujos de trabajo, aseguramiento de calidad, bibliotecas de prompts, colaboración
          en equipo e integración con procesos empresariales.
        </p>
        <p>Muchas empresas Fortune 500 usan estas mismas técnicas para implementar soluciones de IA a escala.</p>
      </div>
    ),
  },
  {
    question: "¿Qué incluye cada paquete?",
    answer: (
      <div className="space-y-2 leading-relaxed">
        <p>
          <strong>Guía Fundamental (€29):</strong> 120 páginas cubriendo principios básicos, 50+ plantillas y técnicas
          fundamentales.
        </p>
        <p>
          <strong>Maestría Profesional (€59):</strong> Todo lo de la Guía Fundamental más 200+ páginas de técnicas
          avanzadas, aplicaciones empresariales y soporte prioritario.
        </p>
        <p>
          <strong>Paquete Completo (€99):</strong> Todo lo anterior más masterclasses en video, 500+ plantillas de
          prompts, consulta 1-a-1 y acceso a comunidad privada.
        </p>
      </div>
    ),
  },
  {
    question: "¿Ofrecen reembolsos?",
    answer: (
      <div className="space-y-2 leading-relaxed">
        <p>¡Sí! Ofrecemos una garantía de devolución de dinero de 30 días.</p>
        <p>
          Si no estás completamente satisfecho con las técnicas y no ves mejora en tus resultados de IA, reembolsaremos
          tu compra completamente.
        </p>
        <p>
          Estamos seguros de que estas técnicas transformarán tus capacidades de IA, pero queremos que te sientas seguro
          en tu inversión.
        </p>
      </div>
    ),
  },
]

export function FAQSection() {
  return (
    <section className="bg-gradient-to-br from-[#F9F7F0] to-[#EADFC7] overflow-hidden border-t border-gray-200" id="faq">
      <div className="py-24 px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        <div className="flex flex-col text-left basis-1/3">
          <p className="sm:text-4xl text-3xl font-extrabold text-primary-heading mb-4">Preguntas Frecuentes</p>
          <p className="text-primary-text">
            ¿Tienes preguntas sobre dominar la ingeniería de prompts? Encuentra respuestas a las preguntas más comunes
            aquí.
          </p>
        </div>
        <div className="basis-2/3">
          <FAQAccordion items={faqItems} />
        </div>
      </div>
    </section>
  )
}