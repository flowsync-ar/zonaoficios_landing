import StoreButtons from './StoreButtons'

function Hero() {
  return (
    <section className="px-6 pt-6 pb-4 sm:pt-8 sm:pb-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <img
          src="/logo.png"
          alt="zonaoficios"
          className="mb-3 h-auto w-full max-w-[260px] sm:max-w-sm"
        />
        <p className="text-base font-semibold text-brand-blue sm:text-xl">
          Encontrá al profesional que necesitás
        </p>
        <p className="mt-2 max-w-xl text-sm text-brand-dark/80 sm:text-base">
          Buscá y contactá plomeros, electricistas, gasistas, pintores,
          albañiles y otros profesionales de oficios cerca tuyo, rápido y sin
          vueltas.
        </p>
        <div className="mt-4">
          <StoreButtons />
        </div>
      </div>
    </section>
  )
}

export default Hero
