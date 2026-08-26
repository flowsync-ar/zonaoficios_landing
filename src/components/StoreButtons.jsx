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
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7 fill-current"
            aria-hidden="true"
          >
            <path d="M16.7 12.4c0-2.6 2.1-3.9 2.2-4-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.4-.8s2 .8 3.3.8c1.4 0 2.3-1.2 3.1-2.5.7-1 1.1-2 1.3-2.6-.1 0-2.8-1.1-2.8-4.1zM14.1 4.9c.7-.8 1.1-1.9 1-3-1 .1-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.2-.5 2.8-1.4z" />
          </svg>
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
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7 fill-current"
            aria-hidden="true"
          >
            <path d="M4.4 2.9c-.3.3-.4.7-.4 1.1v16c0 .4.1.8.4 1.1l.1.1L13.6 12 4.5 2.8z" />
            <path d="M16.8 15.2l-3.2-3.2 3.2-3.2 3.9 2.2c.6.4.6 1.6 0 2z" />
            <path d="M13.6 12l-9.1 9.1c.3.2.8.2 1.3-.1l9.4-5.4z" />
            <path d="M13.6 12L5.8 3c-.5-.2-1-.2-1.3.1z" />
          </svg>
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
