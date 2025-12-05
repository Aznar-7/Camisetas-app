import React from 'react'     
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navigate } from 'react-router-dom'
import { Home } from '../Views/Home/Home.jsx'
import { Detail } from '../Views/Detail/Detail.jsx'

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Rutas de la pagina */}
        {/* Home */}
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Home />} />

        {/* Detalle del producto*/}
        <Route path='/product/:id' element={<Detail />} />

        {/* Ruta por defecto - redirige a Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  )
}
