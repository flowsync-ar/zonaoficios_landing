import ComoFunciona from './components/ComoFunciona'
import Descarga from './components/Descarga'
import Footer from './components/Footer'
import Hero from './components/Hero'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <Hero />
        <ComoFunciona />
        <Descarga />
      </main>
      <Footer />
    </div>
  )
}

export default App
