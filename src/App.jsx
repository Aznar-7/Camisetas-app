import { useState } from 'react'
import AppRoutes from './Routes/routes.jsx'
import { Navbar } from './Components/Navbar/Navbar.jsx'
import { Footer } from './Components/Footer/Footer.jsx'
import { CartDrawer } from './Components/CartDrawer/CartDrawer.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <CartDrawer />
      <AppRoutes />
      <Footer/>
    </>
  )
}

export default App
