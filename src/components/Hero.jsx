import StoreButtons from './StoreButtons'

function Hero() {
  return (
    <section className="px-6 py-16 sm:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <img
          src="/logo.png"
          alt="zonaoficios"
          className="mb-8 h-auto w-full max-w-xs sm:max-w-sm"
        />
        <p className="text-lg font-semibold text-brand-blue sm:text-xl">
          Encontrá al profesional que necesitás
        </p>
        <p className="mt-4 max-w-xl text-base text-brand-dark/80 sm:text-lg">
          Buscá y contactá plomeros, electricistas, gasistas, pintores,
          albañiles y otros profesionales de oficios cerca tuyo, rápido y sin
          vueltas.
        </p>
        <div className="mt-10">
          <StoreButtons />
        </div>
      </div>
    </section>
  )
}

export default Hero
