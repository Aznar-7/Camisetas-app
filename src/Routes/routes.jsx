import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Home } from '../Views/Home/Home.jsx'
import { Detail } from '../Views/Detail/Detail.jsx'
import { Checkout } from '../Views/Checkout/Checkout.jsx'
import { Catalog } from '../Views/Catalog/Catalog.jsx'
import { Tracking } from '../Views/Tracking/Tracking.jsx'
import { NotFound } from '../Views/NotFound/NotFound.jsx'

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

      {/*Catalogo vista general*/}
      <Route path="/category/:categoryId" element={<Catalog />} />
      <Route path="/search" element={<Catalog />} />

      {/*Vista de seguimiento de envio */}
      <Route path="/tracking" element={<Tracking />} />

      {/* Ruta por defecto - redirige a Home */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
