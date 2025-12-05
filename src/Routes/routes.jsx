import React from 'react'     
import { Routes, Route, Navigate } from 'react-router-dom'
import { Home } from '../Views/Home/Home.jsx'
import { Detail } from '../Views/Detail/Detail.jsx'
import { Checkout } from '../Views/Checkout/Checkout.jsx'

export default function AppRoutes() {
  return (
      <Routes>
        {/* Rutas de la pagina */}
        {/* Home */}
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Home />} />

        {/* Detalle del producto*/}
        <Route path='/product/:id' element={<Detail />} />

        {/* Checkout */}
        <Route path='/checkout' element={<Checkout />} />

        {/* Ruta por defecto - redirige a Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
  )
}
