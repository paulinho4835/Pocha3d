import Header from './components/Header'
import Hero from './components/Hero'
import Catalogo from './components/Catalogo'
import Servicios from './components/Servicios'
import Galeria from './components/Galeria'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Catalogo />
        <Servicios />
        <Galeria />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default App