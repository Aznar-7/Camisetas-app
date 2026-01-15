import { Navbar } from './Components/Navbar/Navbar'
import { Footer } from './Components/Footer/Footer' // Descoméntalo cuando lo tengas listo
import AppRoutes from './Routes/routes'
import { CartDrawer } from './Components/CartDrawer/CartDrawer'

function App() {
  return (
    <div className="min-h-screen bg-secondary flex flex-col font-sans selection:bg-highlight/30">
      <Navbar />
      
      {/* El Drawer debe estar aquí para que sea accesible desde cualquier página */}
      <CartDrawer />
      
      <main className="flex-grow">
        {/* Deja que AppRoutes maneje qué se ve. 
            El Hero debería estar dentro del componente 'Home' que cargue AppRoutes */}
        <AppRoutes />
      </main>

      <Footer /> 
    </div>
  )
}

export default App