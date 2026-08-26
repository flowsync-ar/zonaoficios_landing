import StoreButtons from './StoreButtons'

function Descarga() {
  return (
    <section className="px-6 py-16 sm:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <h2 className="text-2xl font-bold text-brand-dark sm:text-3xl">
          Descargá la app
        </h2>
        <p className="mt-3 text-brand-dark/70">
          Muy pronto disponible en tu celular.
        </p>
        <div className="mt-8">
          <StoreButtons />
        </div>
      </div>
    </section>
  )
}

export default Descarga
