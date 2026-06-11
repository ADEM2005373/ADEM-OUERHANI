import React from 'react'
import { siteMeta } from './data/siteData'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import ProjectsGrid from './components/ProjectsGrid'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen text-slate-900 dark:text-white">
      <header className="container mx-auto px-6 py-6">
        <nav className="flex items-center justify-between">
          <div className="text-lg font-semibold">{siteMeta.name}</div>
          <div className="flex items-center space-x-4">
            <a href="#projects" className="hover:underline">Projets</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-6">
        <Hero />
        <About />
        <Skills />
        <ProjectsGrid />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
