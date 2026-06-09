import './App.css'
import Navbar from './Components/sections/Navbar'
import Hero from './Components/sections/Hero'
import Problema from './Components/sections/Problema'
import Justificacion from './Components/sections/Justificacion'
import Objetivos from './Components/sections/Objetivos'
import Alcances from './Components/sections/Alcances'
import ModeloNegocio from './Components/sections/ModeloNegocio'
function App() {
  return (
    <>
            <Navbar />
            <main>
              <Hero />
              <Problema />
              <Justificacion />
              <Objetivos />
              <Alcances />
              <ModeloNegocio />
            </main>
    </>
  )
}

export default App
