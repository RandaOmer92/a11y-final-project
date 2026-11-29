import { useState } from 'react'
import { HashRouter, NavLink, Route, Routes } from "react-router";
import Home from './views/Home'
import FAQ from './views/FAQ'
import Contact from './views/Contact'


import './App.css'

function App() {
 

  return (
    <HashRouter>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/faq">FAQ</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <div className="content-container">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>

    </HashRouter>
  )
}

export default App
