"use client"

import { useState } from "react"

const promptText = `Eres un consultor estratégico experto con más de 20 años de experiencia en optimización empresarial.

CONTEXTO: Estoy analizando una estrategia de lanzamiento de producto SaaS para una herramienta de productividad B2B.

TAREA: Proporciona un análisis integral de go-to-market usando el siguiente marco:
1. Posicionamiento de mercado contra 3 competidores clave
2. Estrategia de precios con anclaje psicológico
3. Optimización del embudo de adquisición de clientes
4. Mitigación de riesgos para los primeros 90 días

FORMATO DE SALIDA:
- Resumen ejecutivo (2-3 oraciones)
- Análisis detallado para cada punto del marco
- Próximos pasos accionables con cronogramas
- Métricas de éxito y KPIs

RESTRICCIONES:
- Presupuesto: $50k para el primer trimestre
- Equipo: 3 personas (1 marketing, 1 ventas, 1 producto)
- Cronograma: Lanzamiento en 8 semanas

Por favor, haz preguntas aclaratorias si necesitas información más específica sobre el producto o mercado objetivo.`

export function HeroSection() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Error al copiar:", err)
      // Fallback para navegadores que no soportan clipboard API
      const textArea = document.createElement("textarea")
      textArea.value = promptText
      document.body.appendChild(textArea)
      textArea.select()
      try {
        document.execCommand("copy")
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (fallbackErr) {
        console.error("Error en fallback de copia:", fallbackErr)
      }
      document.body.removeChild(textArea)
    }
  }
  
  //bg-gradient-to-br from-[#EADFC7] to-[#F9F7F0]

  return (
    <section className="bg-primary-bg overflow-hidden border-t border-gray-200">
      <div className="max-w-7xl mx-auto  flex flex-col  items-center justify-center gap-16 lg:gap-20 px-8 py-16 lg:py-28">
        <div className="flex flex-col gap-10 lg:gap-14 items-center justify-center text-center  z-10">
          <h1  id="text-hero" className="font-extrabold text-3xl lg:text-6xl tracking-tight md:-mb-4 text-primary-heading leading-[1.1]">
            Convierte la IA en <br />
            <span className="bg-button-light-bg text-primary-heading px-4 py-1 rounded-md inline-block mt-4">
               tu ventaja
            </span>
             competitiva
          </h1>
          <p className=" max-w-[600px] text-lg text-primary-text leading-relaxed">
            Técnicas Avanzadas de Ingeniería de Prompts para Multiplicar por 10 tus Resultados de IA y Desbloquear
            Rendimiento de Nivel Profesional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="#pricing"
              className="btn bg-button-light-bg text-primary-heading border-none flex gap-2 rounded-md text-base font-semibold px-6 py-3 hover:bg-button-light-bg hover:brightness-90 transition-all"
            >
              <svg
                className="w-5 h-5 text-primary-heading"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 375 374.999991"
                fill="currentColor"
              >
                <path d="M154.684 129.625C182.188 187.934 226.734 292.145 191.883 315.297C157.027 338.445 68.312 266.188 34.297 214.98C0.285 163.773 0.965 103.492 35.82 80.344C70.672 57.191 129.945 77.188 154.684 129.625Z"></path>
                <path d="M254.617 150.008C253.086 218.559 219.125 319.477 177.289 320.281C135.457 321.09 99.438 212.484 98.254 151.023C97.066 89.559 130.02 39.082 171.855 38.273C213.688 37.469 256.094 83.875 254.617 150.008Z"></path>
                <path d="M323.918 219.562C281.574 264.129 198.254 340.039 163.969 316.059C129.68 292.074 164.523 183.09 199.758 132.715C234.992 82.34 291.352 60.945 325.637 84.93C359.926 108.91 372.855 168.059 323.918 219.562Z"></path>
              </svg>
              Obtener Técnicas Avanzadas
            </a>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-sm text-primary-text">De Principiante a Experto en IA.</p>
            <div className="flex justify-center gap-1 mt-2 overflow-hidden">
              {["alex", "sarah", "mike", "emma", "david", "lisa", "john", "anna"].map((name) => (
                <div key={name} className="avatar">
                  <div className="w-7 rounded-full">
                    <img src={`https://i.pravatar.cc/150?u=${name}`} alt="Avatar" className="rounded-full" />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex  items-center mt-3">
              <div className="flex text-primary-heading">
                {Array.from({ length: 5 }, (_, i) => (
                  <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                ))}
              </div>
              <span className="ml-2 text-sm text-primary-text">50k+ profesionales de IA entrenados</span>
            </div>
          </div>
        </div>

        <div className="lg:w-[550px] relative z-10">
          <div className="terminal-container bg-gradient-to-br from-[#EADFC7] to-[#F9F7F0] backdrop-blur-md rounded-lg border border-gray-200 p-4 relative shadow-xl">
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 flex items-center">
              <div className="bg-button-light-bg text-primary-heading px-3 py-1 rounded-md font-medium">
                Ejemplo de Prompt Avanzado:
              </div>
              <div className="w-0 h-0 border-l-8 border-l-transparent border-t-8 border-t-button-light-bg border-r-8 border-r-transparent absolute -bottom-2 left-1/2 transform -translate-x-1/2"></div>
            </div>
            <div className="terminal-header flex justify-between items-center mb-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
              </div>
              <button
                onClick={handleCopy}
                className="copy-button text-xs py-1 px-3 rounded transition-all duration-300 min-w-[70px] bg-button-light-bg text-primary-heading hover:bg-gray-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="inline-block mr-1"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                {copied ? "¡Copiado!" : "Copiar"}
              </button>
            </div>
            <div className="terminal-content max-h-[350px] overflow-y-auto text-sm text-primary-heading font-mono leading-relaxed">
                <pre className="whitespace-pre-wrap">{promptText}</pre>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-8 pb-12">
        <div className="flex flex-col items-center justify-center">
          <p className="text-primary-text text-sm uppercase tracking-wide mb-4">Confiado por profesionales en:</p>
          <div className="flex items-center gap-8 opacity-60">
            <div className="text-primary-heading font-semibold">Google</div>
            <div className="text-primary-heading font-semibold">Microsoft</div>
            <div className="text-primary-heading font-semibold">OpenAI</div>
            <div className="text-primary-heading font-semibold">Meta</div>
            <div className="text-primary-heading font-semibold">Amazon</div>
          </div>
        </div>
      </div>
    </section>
  )
}