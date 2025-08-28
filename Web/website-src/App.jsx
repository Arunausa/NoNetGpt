import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Screenshots from './components/Screenshots'
import Models from './components/Models'
import Download from './components/Download'
import Documentation from './components/Documentation'
import Footer from './components/Footer'
import DocsPage from './components/DocsPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Header />
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <Features />
              <Screenshots />
              <Models />
              <Download />
              <Documentation />
            </main>
          } />
          <Route path="/docs" element={<DocsPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
