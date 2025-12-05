import React from 'react'     
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from '../Views/Home/Home.jsx'

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Rutas de la pagina */}
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Home />} />
      </Routes>
    </Router>
  )
}
