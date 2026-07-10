import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SocialIcons from './components/SocialIcons'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-subha text-slate-900 selection:bg-primary/30">
      <Navbar />
      <main className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <SocialIcons />
        <About />
        <Experience />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}

export default App
