import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Link from "next/link"
import "./globals.css"
import { Header } from "@/components/layout/header"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ui-sans-serif", // Keeping this as per previous request for ui-sans-serif
  display: "swap",
})

export const metadata: Metadata = {
  title: "Maestría en Ingeniería de Prompts Avanzada | Técnicas Profesionales de IA",
  description:
    "Domina técnicas avanzadas de ingeniería de prompts para multiplicar por 10 tus resultados de IA. Aprende estrategias de nivel profesional utilizadas por empresas Fortune 500 para desbloquear todo el potencial de la IA.",
  keywords:
    "ingeniería de prompts, técnicas de IA, prompting avanzado, maestría ChatGPT, optimización IA, IA profesional, IA empresarial",
  authors: [{ name: "Academia de Maestría en IA" }],
  openGraph: {
    title: "Maestría en Ingeniería de Prompts Avanzada | Técnicas Profesionales de IA",
    description:
      "Domina técnicas avanzadas de ingeniería de prompts para multiplicar por 10 tus resultados de IA y desbloquear rendimiento de nivel profesional.",
    url: "https://maestriapromptsai.com",
    siteName: "Maestría en Ingeniería de Prompts",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maestría en Ingeniería de Prompts Avanzada | Técnicas Profesionales de IA",
    description:
      "Domina técnicas avanzadas de ingeniería de prompts para multiplicar por 10 tus resultados de IA y desbloquear rendimiento de nivel profesional.",
    creator: "@maestriapromptsai",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-ui-sans-serif antialiased bg-gradient-to-br from-primary-bg to-[#F0EAE0] text-primary-text">
        <Header />
        {children}
        <footer className="bg-gradient-to-br from-primary-bg to-[#F0EAE0] border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-8 py-24">
            <div className="flex lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col ">
              <div className="w-64 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left">
                <Link href="/" className="flex gap-2 justify-center md:justify-start items-center">
                  <svg
                    className="w-8 h-8 text-primary-heading"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 375 374.999991"
                    fill="currentColor"
                  >
                    <path d="M154.684 129.625C182.188 187.934 226.734 292.145 191.883 315.297C157.027 338.445 68.312 266.188 34.297 214.98C0.285 163.773 0.965 103.492 35.82 80.344C70.672 57.191 129.945 77.188 154.684 129.625Z"></path>
                    <path d="M254.617 150.008C253.086 218.559 219.125 319.477 177.289 320.281C135.457 321.09 99.438 212.484 98.254 151.023C97.066 89.559 130.02 39.082 171.855 38.273C213.688 37.469 256.094 83.875 254.617 150.008Z"></path>
                    <path d="M323.918 219.562C281.574 264.129 198.254 340.039 163.969 316.059C129.68 292.074 164.523 183.09 199.758 132.715C234.992 82.34 291.352 60.945 325.637 84.93C359.926 108.91 372.855 168.059 323.918 219.562Z"></path>
                  </svg>
                  <strong className="font-extrabold tracking-tight text-base md:text-lg text-primary-heading">
                    Maestría Prompts
                  </strong>
                </Link>
                <p className="mt-3 text-sm text-primary-text">Domina la IA, No la Mediocridad</p>
                <p className="mt-3 text-sm text-primary-text">Copyright © 2025 - Todos los derechos reservados</p>
              </div>
              <div className="flex-grow flex flex-wrap justify-center -mb-10 md:mt-0 mt-10 text-center">
                <div className="lg:w-1/3 md:w-1/2 w-full px-4">
                  <div className="footer-title font-semibold text-primary-heading tracking-widest text-sm md:text-left mb-3">
                    ENLACES
                  </div>
                  <div className="flex flex-col justify-center items-center md:items-start gap-2 mb-10 text-sm">
                    <Link href="#pricing" className="text-primary-text hover:text-primary-heading transition-colors">
                      Precios
                    </Link>
                    <Link
                      href="#testimonials"
                      className="text-primary-text hover:text-primary-heading transition-colors"
                    >
                      Testimonios
                    </Link>
                    <Link
                      href="mailto:soporte@maestriapromptsai.com"
                      className="text-primary-text hover:text-primary-heading transition-colors"
                    >
                      Soporte
                    </Link>
                  </div>
                </div>
                <div className="lg:w-1/3 md:w-1/2 w-full px-4">
                  <div className="footer-title font-semibold text-primary-heading tracking-widest text-sm md:text-left mb-3">
                    LEGAL
                  </div>
                  <div className="flex flex-col justify-center items-center md:items-start gap-2 mb-10 text-sm">
                    <Link href="/terminos" className="text-primary-text hover:text-primary-heading transition-colors">
                      Términos de Servicio
                    </Link>
                    <Link href="/privacidad" className="text-primary-text hover:text-primary-heading transition-colors">
                      Política de Privacidad
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
