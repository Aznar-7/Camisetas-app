import { useState } from 'react'
import AppRoutes from './Routes/routes.jsx'
import { Navbar } from './Components/Navbar/Navbar.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <AppRoutes />
    </>
  )
}

export default App
