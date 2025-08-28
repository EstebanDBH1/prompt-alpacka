import Link from "next/link"

export default function PrivacidadPage() {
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
          <h1 className="text-4xl font-bold mb-4 text-primary-heading">Política de Privacidad</h1>
          <p className="text-lg text-primary-text">Última actualización: 30 de enero de 2025</p>
        </div>

        <div className="prose max-w-none text-primary-text">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">1. Información que Recopilamos</h2>
            <p className="mb-4">Recopilamos información que usted nos proporciona directamente, como cuando:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Realiza una compra en nuestro sitio web</li>
              <li>Se suscribe a nuestro boletín informativo</li>
              <li>Se comunica con nuestro equipo de soporte</li>
              <li>Participa en encuestas o promociones</li>
            </ul>
            <p className="mb-4">
              Esta información puede incluir su nombre, dirección de correo electrónico, información de pago y cualquier
              otra información que elija proporcionarnos.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">2. Cómo Utilizamos su Información</h2>
            <p className="mb-4">Utilizamos la información recopilada para:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Procesar y completar sus transacciones</li>
              <li>Enviarle productos digitales adquiridos</li>
              <li>Comunicarnos con usted sobre su cuenta o transacciones</li>
              <li>Enviarle actualizaciones de productos y contenido educativo (si se suscribió)</li>
              <li>Mejorar nuestros productos y servicios</li>
              <li>Cumplir con obligaciones legales</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">3. Compartir Información</h2>
            <p className="mb-4">
              No vendemos, intercambiamos ni transferimos su información personal a terceros sin su consentimiento,
              excepto en las siguientes circunstancias:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Proveedores de servicios que nos ayudan a operar nuestro sitio web y procesar pagos</li>
              <li>Cuando sea requerido por ley o para proteger nuestros derechos</li>
              <li>En caso de fusión, adquisición o venta de activos</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">4. Seguridad de los Datos</h2>
            <p className="mb-4">
              Implementamos medidas de seguridad apropiadas para proteger su información personal contra acceso no
              autorizado, alteración, divulgación o destrucción. Esto incluye:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Encriptación SSL para todas las transacciones</li>
              <li>Almacenamiento seguro de datos</li>
              <li>Acceso limitado a información personal por parte del personal autorizado</li>
              <li>Revisiones regulares de nuestras prácticas de seguridad</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">
              5. Cookies y Tecnologías de Seguimiento
            </h2>
            <p className="mb-4">
              Utilizamos cookies y tecnologías similares para mejorar su experiencia en nuestro sitio web. Las cookies
              nos ayudan a:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Recordar sus preferencias</li>
              <li>Analizar el tráfico del sitio web</li>
              <li>Personalizar contenido</li>
              <li>Mejorar la funcionalidad del sitio</li>
            </ul>
            <p className="mb-4">
              Puede configurar su navegador para rechazar cookies, pero esto puede afectar la funcionalidad del sitio.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">6. Sus Derechos</h2>
            <p className="mb-4">Usted tiene derecho a:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Acceder a la información personal que tenemos sobre usted</li>
              <li>Solicitar la corrección de información inexacta</li>
              <li>Solicitar la eliminación de su información personal</li>
              <li>Oponerse al procesamiento de su información personal</li>
              <li>Retirar su consentimiento en cualquier momento</li>
              <li>Darse de baja de nuestras comunicaciones de marketing</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">7. Retención de Datos</h2>
            <p className="mb-4">
              Conservamos su información personal solo durante el tiempo necesario para cumplir con los propósitos para
              los cuales fue recopilada, incluyendo cualquier requisito legal, contable o de informes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">8. Cambios a esta Política</h2>
            <p className="mb-4">
              Podemos actualizar esta Política de Privacidad ocasionalmente. Le notificaremos sobre cualquier cambio
              publicando la nueva política en esta página y actualizando la fecha de "última actualización".
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-primary-heading">9. Contacto</h2>
            <p className="mb-4">
              Si tiene preguntas sobre esta Política de Privacidad o sobre cómo manejamos su información personal, puede
              contactarnos en:
            </p>
            <p className="mb-4">
              Email: privacidad@maestriapromptsai.com
              <br />
              Sitio web: https://maestriapromptsai.com
              <br />
              Asunto: Consulta sobre Privacidad
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
