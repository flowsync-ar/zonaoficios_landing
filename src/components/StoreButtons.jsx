function StoreButtons() {
  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
      <div className="relative">
        <span className="absolute -top-3 -right-3 z-10 rounded-full bg-brand-orange px-2 py-0.5 text-xs font-semibold text-white shadow">
          Próximamente
        </span>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="flex cursor-not-allowed items-center gap-3 rounded-xl bg-brand-dark px-5 py-3 text-white opacity-60"
        >
          <img src="/appstore.png" alt="" className="h-7 w-7" aria-hidden="true" />
          <span className="text-left leading-tight">
            <span className="block text-[10px] uppercase tracking-wide">
              Descargar en
            </span>
            <span className="block text-base font-semibold">App Store</span>
          </span>
        </button>
      </div>

      <div className="relative">
        <span className="absolute -top-3 -right-3 z-10 rounded-full bg-brand-orange px-2 py-0.5 text-xs font-semibold text-white shadow">
          Próximamente
        </span>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="flex cursor-not-allowed items-center gap-3 rounded-xl bg-brand-dark px-5 py-3 text-white opacity-60"
        >
          <img src="/googlestore.png" alt="" className="h-7 w-7" aria-hidden="true" />
          <span className="text-left leading-tight">
            <span className="block text-[10px] uppercase tracking-wide">
              Disponible en
            </span>
            <span className="block text-base font-semibold">Google Play</span>
          </span>
        </button>
      </div>
    </div>
  )
}

export default StoreButtons
