import StoreButtons from './StoreButtons'

function Thumb({ src, alt, className = '' }) {
  return (
    <div
      className={`mt-6 hidden aspect-[9/19] w-36 shrink-0 overflow-hidden rounded-[1.5rem] shadow-lg ring-1 ring-black/10 md:block lg:w-44 ${className}`}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  )
}

function Hero() {
  return (
    <section className="px-6 pt-6 pb-4 sm:pt-8 sm:pb-6">
      <div className="mx-auto flex max-w-5xl items-start justify-center gap-6 lg:gap-10">
        <Thumb src="/screenshot-particular.png" alt="Pantalla de zonaoficios para particulares" />

        <div className="flex max-w-3xl flex-col items-center text-center">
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
            albañiles y otros profesionales de oficios cerca tuyo, rápido y
            sin vueltas.
          </p>
          <div className="mt-4">
            <StoreButtons />
          </div>
        </div>

        <Thumb src="/screenshot-profesional.png" alt="Pantalla de zonaoficios para profesionales" />
      </div>
    </section>
  )
}

export default Hero
