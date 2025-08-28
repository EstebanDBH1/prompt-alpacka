export function PricingSection() {
  const pricingPlans = [
    {
      id: "foundation",
      name: "Guía Fundamental",
      price: "29",
      currency: "€",
      period: "pago único",
      description:
        "Perfecta para principiantes e intermedios que buscan dominar los fundamentos de la ingeniería de prompts.",
      image: "/placeholder.svg?height=250&width=400&text=Guía+Fundamental",
      features: [
        "Guía completa de 120 páginas",
        "50+ plantillas de prompts probadas",
        "Principios y marcos fundamentales",
        "Ejemplos del mundo real y casos de estudio",
        "Soporte por email",
        "Actualizaciones de por vida",
      ],
      cta: "Obtener Guía Fundamental",
      highlight: false,
    },
    {
      id: "professional",
      name: "Maestría Profesional",
      price: "59",
      currency: "€",
      period: "pago único",
      description:
        "Para profesionales y equipos que quieren dominar técnicas avanzadas y aplicaciones de nivel empresarial.",
      image: "/placeholder.svg?height=250&width=400&text=Maestría+Profesional",
      features: [
        "Todo lo de la Guía Fundamental",
        "200+ páginas de técnicas avanzadas",
        "Cadena de pensamiento y meta-prompting",
        "Plantillas de flujos de trabajo empresariales",
        "Soporte prioritario + acceso a comunidad",
      ],
      cta: "Obtener Maestría Profesional",
      highlight: false,
    },
    {
      id: "complete",
      name: "Paquete Completo de Ingeniero IA",
      price: "99",
      currency: "€",
      period: "pago único",
      description:
        "El paquete definitivo para ingenieros de IA, consultores y equipos que construyen soluciones de IA a escala.",
      image: "/placeholder.svg?height=250&width=400&text=Paquete+Completo",
      features: [
        "Todo lo de Maestría Profesional",
        "350+ páginas en todos los niveles de habilidad",
        "Masterclasses en video (4+ horas)",
        "Biblioteca de prompts con 500+ plantillas",
        "Llamada de consulta 1-a-1 (60 min)",
        "Acceso a comunidad privada",
      ],
      cta: "Obtener Paquete Completo",
      highlight: true,
    },
  ]

  return (
    <section className="bg-gradient-to-br from-[#F9F7F0] to-[#EADFC7] overflow-hidden border-t border-gray-200" id="pricing">
      <div className="py-24 px-8 max-w-6xl mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <h2 className="font-bold text-3xl lg:text-5xl tracking-tight text-primary-heading">
            Domina la Ingeniería de Prompts Avanzada
          </h2>
          <p className="mt-4 text-lg text-primary-heading">Transforma tus habilidades de IA hoy</p>
        </div>
        <div className="relative flex justify-center flex-col lg:flex-row items-center lg:items-stretch gap-8">
          {pricingPlans.map((plan) => (
            <div key={plan.id} className="relative w-full max-w-lg">
              {plan.highlight && (
                <>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <span className="badge text-xs text-primary-heading font-semibold border-0 bg-button-light-bg">
                      MÁS POPULAR
                    </span>
                  </div>
                  {/* Removed the gold highlight border */}
                </>
              )}
              <div className="relative flex flex-col h-full gap-5 lg:gap-8 z-10 bg-gradient-to-br from-[#EADFC7] to-[#F9F7F0] backdrop-blur-md rounded-lg border border-gray-200 p-8 shadow-xl">
                <div className="flex flex-col gap-2">
                  <p className="text-lg lg:text-xl font-bold text-primary-heading">{plan.name}</p>
                  <div className="w-full rounded-lg overflow-hidden mb-4 relative h-[250px]">
                    <img
                      src={plan.image || "/placeholder.svg"}
                      alt={plan.name}
                      className="rounded-lg w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-primary-text">{plan.description}</p>
                </div>
                <div className="flex items-end gap-2">
                  <p className="text-5xl tracking-tight font-extrabold text-primary-heading">
                    {plan.currency}
                    {plan.price}
                  </p>
                  <div className="flex flex-col justify-end mb-[4px]">
                    <p className="text-xs text-primary-text uppercase font-semibold">{plan.period}</p>
                  </div>
                </div>
                <p className="text-primary-text italic">
                  {plan.id === "foundation" &&
                    "Técnicas esenciales para transformar tu prompting de nivel amateur a profesional."}
                  {plan.id === "professional" &&
                    "Todo lo que necesitas para convertirte en un experto en ingeniería de prompts e implementar soluciones de IA profesionalmente."}
                  {plan.id === "complete" &&
                    "Tu sistema completo de transformación—todo lo que necesitas para convertirte en un experto ingeniero de IA y construir soluciones profesionales."}
                </p>
                <ul className="space-y-2.5 leading-relaxed text-base flex-1 text-primary-text">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-[18px] h-[18px] opacity-80 shrink-0 text-primary-heading"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="space-y-2">
                  <a
                    href="#pricing"
                    className="btn bg-button-light-bg text-primary-heading border-none w-full flex gap-2 rounded-md text-base font-semibold px-6 py-3 hover:bg-button-light-bg"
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
                    {plan.cta}
                  </a>
                  <p className="flex items-center justify-center gap-2 text-sm text-center text-primary-text font-medium relative">
                    Pago único. Acceso de por vida.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
