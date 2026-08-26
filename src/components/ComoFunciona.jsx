const pasos = [
  {
    numero: '1',
    color: 'bg-brand-green',
    titulo: 'Buscá el oficio que necesitás',
    descripcion:
      'Plomería, electricidad, gas, pintura, albañilería y más, todo en un solo lugar.',
  },
  {
    numero: '2',
    color: 'bg-brand-orange',
    titulo: 'Elegí un profesional cerca tuyo',
    descripcion:
      'Mirá quiénes están disponibles en tu zona y elegí el que más te convenga.',
  },
  {
    numero: '3',
    color: 'bg-brand-red',
    titulo: 'Contactalo directo y listo',
    descripcion:
      'Te comunicás directamente con el profesional, sin intermediarios.',
  },
]

function ComoFunciona() {
  return (
    <section className="bg-gray-50 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl font-bold text-brand-dark sm:text-3xl">
          Cómo funciona
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {pasos.map((paso) => (
            <div key={paso.numero} className="flex flex-col items-center text-center">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white ${paso.color}`}
              >
                {paso.numero}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-brand-dark">
                {paso.titulo}
              </h3>
              <p className="mt-2 text-sm text-brand-dark/70">
                {paso.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ComoFunciona
