import ComoFunciona from './components/ComoFunciona'
import Descarga from './components/Descarga'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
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
