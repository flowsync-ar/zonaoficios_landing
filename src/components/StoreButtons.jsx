function StoreButtons() {
  return (
    <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
      <div className="relative">
        <span className="absolute -top-3 -right-3 z-10 rounded-full bg-brand-orange px-1.5 py-0.5 text-[9px] font-semibold text-white shadow">
          Próximamente
        </span>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-brand-dark px-3 py-1.5 text-white opacity-60"
        >
          <img src="/appstore.png" alt="" className="h-5 w-5" aria-hidden="true" />
          <span className="text-left leading-tight">
            <span className="block text-[8px] uppercase tracking-wide">
              Descargar en
            </span>
            <span className="block text-xs font-semibold">App Store</span>
          </span>
        </button>
      </div>

      <div className="relative">
        <span className="absolute -top-3 -right-3 z-10 rounded-full bg-brand-orange px-1.5 py-0.5 text-[9px] font-semibold text-white shadow">
          Próximamente
        </span>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-brand-dark px-3 py-1.5 text-white opacity-60"
        >
          <img src="/googlestore.png" alt="" className="h-5 w-5" aria-hidden="true" />
          <span className="text-left leading-tight">
            <span className="block text-[8px] uppercase tracking-wide">
              Disponible en
            </span>
            <span className="block text-xs font-semibold">Google Play</span>
          </span>
        </button>
      </div>
    </div>
  )
}

export default StoreButtons
