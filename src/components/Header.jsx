function Header() {
  return (
    <header className="w-full py-4 px-6">
      <div className="mx-auto flex max-w-5xl items-center">
        <img
          src="/logo.png"
          alt="zonaoficios"
          className="hidden h-10 w-auto sm:block"
        />
        <img
          src="/mobile-logo.png"
          alt="zonaoficios"
          className="h-10 w-10 sm:hidden"
        />
      </div>
    </header>
  )
}

export default Header
