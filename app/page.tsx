import { HeroSection } from "@/components/sections/hero-section"
import { ProblemSolutionSection } from "@/components/sections/problem-solution-section"
import { FeaturesSection } from "@/components/sections/features-section"
import { PricingSection } from "@/components/sections/pricing-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { FAQSection } from "@/components/sections/faq-section"

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProblemSolutionSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary-bg to-[#F0EAE0] border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-24 px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-24 items-center">
            <div className="flex-1 flex flex-col gap-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary-heading">
                Domina la IA, No la Mediocridad
              </h2>
              <p className="text-lg text-primary-text">
                Deja de conformarte con resultados básicos de IA. Aprende las técnicas avanzadas que los profesionales
                usan para lograr resultados extraordinarios.
              </p>
              <p className="text-lg text-primary-text">
                Transforma tus habilidades de IA hoy y desbloquea todo el potencial de la inteligencia artificial.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#pricing"
                className="btn bg-button-light-bg text-primary-heading border-none flex gap-2 rounded-md text-base font-semibold px-6 py-3 hover:bg-button-light-bg"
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
          </div>
        </div>
      </section>
    </main>
  )
}
