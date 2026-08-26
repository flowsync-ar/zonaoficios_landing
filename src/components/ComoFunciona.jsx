const pasosParticulares = [
  {
    numero: '1',
    color: 'bg-brand-green',
    titulo: 'Buscá el oficio que necesitás',
    descripcion: 'Plomería, electricidad, gas, pintura y más.',
  },
  {
    numero: '2',
    color: 'bg-brand-orange',
    titulo: 'Elegí un profesional cerca tuyo',
    descripcion: 'Mirá quién está disponible en tu zona.',
  },
  {
    numero: '3',
    color: 'bg-brand-red',
    titulo: 'Contactalo directo y listo',
    descripcion: 'Te comunicás sin intermediarios.',
  },
]

const pasosProfesionales = [
  {
    numero: '1',
    color: 'bg-brand-green',
    titulo: 'Creá tu perfil profesional',
    descripcion: 'Sumá tu oficio y tu zona de trabajo.',
  },
  {
    numero: '2',
    color: 'bg-brand-orange',
    titulo: 'Recibí solicitudes de tu zona',
    descripcion: 'Los clientes te encuentran directo.',
  },
  {
    numero: '3',
    color: 'bg-brand-red',
    titulo: 'Cerrá el trabajo y sumá reputación',
    descripcion: 'Coordiná y hacé crecer tu reputación.',
  },
]

function Pasos({ titulo, pasos }) {
  return (
    <div>
      <h3 className="text-center text-sm font-semibold uppercase tracking-wide text-brand-blue sm:text-base">
        {titulo}
      </h3>
      <div className="mt-2 flex flex-col gap-2">
        {pasos.map((paso) => (
          <div key={paso.numero} className="flex items-start gap-2">
            <span
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${paso.color}`}
            >
              {paso.numero}
            </span>
            <p className="min-w-0 text-sm text-brand-dark sm:text-base">
              <span className="font-semibold">{paso.titulo}.</span>{' '}
              <span className="text-brand-dark/70">{paso.descripcion}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ComoFunciona() {
  return (
    <section className="bg-gray-50 px-6 py-4 sm:py-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-lg font-bold text-brand-dark sm:text-2xl">
          Cómo funciona
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-8">
          <Pasos titulo="Si buscás un profesional" pasos={pasosParticulares} />
          <Pasos titulo="Si sos profesional" pasos={pasosProfesionales} />
        </div>
      </div>
    </section>
  )
}

export default ComoFunciona
