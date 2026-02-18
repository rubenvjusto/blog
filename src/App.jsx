import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './Layout/Header/Header'
import Dev from './pages/Dev'
import Investment from './pages/Investment'
import About from './pages/About'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/dev" replace />} />
          <Route path="/dev" element={<Dev />} />
          <Route path="/investment" element={<Investment />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
