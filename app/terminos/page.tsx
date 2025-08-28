import Link from "next/link"

export default function TerminosPage() {
  return (
    <main className="min-h-screen bg-primary-bg text-primary-text">
      <div className="max-w-4xl mx-auto px-8 py-16">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-6 transition-colors text-primary-text hover:text-primary-heading"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Volver al inicio
          </Link>
          <h1 className="text-4xl font-bold mb-4 text-primary-heading">Términos de Servicio</h1>
          <p className="text-lg text-primary-text">Última actualización: 30 de enero de 2025</p>
        </div>

        <div className="prose max-w-none text-primary-text">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">1. Aceptación de los Términos</h2>
            <p className="mb-4">
              Al acceder y utilizar este sitio web y nuestros productos digitales, usted acepta estar sujeto a estos
              Términos de Servicio y todas las leyes y regulaciones aplicables. Si no está de acuerdo con alguno de
              estos términos, se le prohíbe usar o acceder a este sitio.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">2. Descripción del Servicio</h2>
            <p className="mb-4">
              Maestría Prompts ofrece recursos educativos digitales, incluyendo ebooks, guías y materiales de
              entrenamiento relacionados con la ingeniería de prompts y técnicas avanzadas de inteligencia artificial.
            </p>
            <p className="mb-4">
              Nuestros productos están diseñados para fines educativos y profesionales. No garantizamos resultados
              específicos, ya que el éxito depende de la aplicación individual de las técnicas enseñadas.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">3. Compras y Pagos</h2>
            <p className="mb-4">
              Todos los pagos se procesan de forma segura a través de nuestros proveedores de pago autorizados. Los
              precios están sujetos a cambios sin previo aviso.
            </p>
            <p className="mb-4">
              Una vez completada la compra, recibirá acceso inmediato a los materiales digitales adquiridos. Todos los
              productos son de entrega digital.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">4. Política de Reembolso</h2>
            <p className="mb-4">
              Ofrecemos una garantía de devolución de dinero de 30 días para todos nuestros productos digitales. Si no
              está satisfecho con su compra, puede solicitar un reembolso completo dentro de los 30 días posteriores a
              la compra.
            </p>
            <p className="mb-4">
              Para solicitar un reembolso, contacte nuestro equipo de soporte en soporte@maestriapromptsai.com con su
              número de pedido y motivo del reembolso.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">5. Propiedad Intelectual</h2>
            <p className="mb-4">
              Todo el contenido de este sitio web y nuestros productos digitales, incluyendo pero no limitado a texto,
              gráficos, logotipos, imágenes y software, es propiedad de Maestría Prompts y está protegido por las leyes
              de derechos de autor.
            </p>
            <p className="mb-4">
              Se le otorga una licencia limitada, no exclusiva e intransferible para usar nuestros materiales únicamente
              para fines personales y educativos. Está prohibida la redistribución, reventa o uso comercial sin
              autorización expresa.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">6. Limitación de Responsabilidad</h2>
            <p className="mb-4">
              En ningún caso Maestría Prompts será responsable de daños directos, indirectos, incidentales, especiales o
              consecuentes que resulten del uso o la imposibilidad de usar nuestros productos o servicios.
            </p>
            <p className="mb-4">
              Nuestros materiales se proporcionan "tal como están" sin garantías de ningún tipo, ya sean expresas o
              implícitas.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">7. Modificaciones</h2>
            <p className="mb-4">
              Nos reservamos el derecho de revisar estos términos de servicio en cualquier momento sin previo aviso. Al
              usar este sitio web, usted acepta estar sujeto a la versión actual de estos términos de servicio.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">8. Contacto</h2>
            <p className="mb-4">Si tiene preguntas sobre estos Términos de Servicio, puede contactarnos en:</p>
            <p className="mb-4">
              Email: soporte@maestriapromptsai.com
              <br />
              Sitio web: https://maestriapromptsai.com
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}