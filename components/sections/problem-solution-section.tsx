export function ProblemSolutionSection() {
  return (
    <section className="bg-gradient-to-br from-[#F9F7F0] to-[#EADFC7] text-primary-heading border-y border-gray-200">
      <div className="flex justify-center items-center py-12 md:py-24">
        <div className="flex flex-col w-full max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Deja de usar prompts básicos que todos usan.</h2>
              <div className="text-xl space-y-4">
                <p className="mb-4 text-primary-heading">
                  Los prompts básicos dan <span className="font-bold">resultados básicos</span>.
                </p>
                <p className="mb-4 text-primary-text">Carecen de estructura y estrategia.</p>
                <p className="mb-4 text-primary-text">Producen salidas genéricas y superficiales.</p>
                <p className="mb-4 text-primary-text">Desperdician tu tiempo con iteraciones.</p>
                <p className="mb-4 text-primary-text">Limitan el verdadero potencial de la IA.</p>
                <p className="mb-6 text-primary-text">Y nunca lograrás resultados de nivel profesional.</p>
                <div className="mt-6 font-bold text-2xl text-primary-heading">
                  Necesitas técnicas avanzadas, no enfoques amateur.
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Domina la ciencia del prompting</h2>
              <p className="text-xl mb-4 text-primary-text">Con ingeniería de prompts avanzada, puedes:</p>
              <ul className="text-lg space-y-3 list-disc pl-5 mb-6 text-primary-text">
                <li>Diseñar prompts que piensan como expertos</li>
                <li>Controlar el comportamiento de la IA con precisión</li>
                <li>Generar salidas consistentes y de alta calidad</li>
                <li>Reducir iteraciones en un 80%</li>
                <li>Desbloquear capacidades avanzadas de IA</li>
              </ul>
              <h3 className="text-xl md:text-2xl font-bold mt-6 text-primary-heading">
                Transfórmate de usuario a ingeniero de IA
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}