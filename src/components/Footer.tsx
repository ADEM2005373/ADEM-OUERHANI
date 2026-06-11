import React from 'react'
import { siteMeta } from '../data/siteData'

export default function Footer(){
  return (
    <footer className="mt-12 py-6 border-t">
      <div className="container mx-auto px-6 text-sm text-slate-500 flex items-center justify-between">
        <div>{siteMeta.name} © 2026</div>
        <div>Développeur Full Stack & Étudiant en Développement des Systèmes d'Information</div>
      </div>
    </footer>
  )
}
