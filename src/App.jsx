import ComoFunciona from './components/ComoFunciona'
import Footer from './components/Footer'
import Hero from './components/Hero'

function App() {
  return (
    <div className="flex min-h-dvh flex-col justify-center bg-white">
      <main>
        <Hero />
        <ComoFunciona />
      </main>
      <Footer />
    </div>
  )
}

export default App
