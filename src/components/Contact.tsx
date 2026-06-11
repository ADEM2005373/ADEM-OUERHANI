import React from 'react'
import { siteMeta } from '../data/siteData'

export default function Contact(){
  return (
    <section id="contact" className="py-12">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <div className="mt-6 max-w-xl text-sm text-slate-300">
        <p className="mb-4">Tu peux me joindre via les coordonnées suivantes :</p>
        <ul className="space-y-3">
          {siteMeta.email && (
            <li>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${siteMeta.email}`} className="text-primary hover:underline">{siteMeta.email}</a>
            </li>
          )}
          {siteMeta.phone && (
            <li>
              <strong>Téléphone:</strong>{' '}
              <a href={`tel:${siteMeta.phone}`} className="text-primary hover:underline">{siteMeta.phone}</a>
            </li>
          )}
          {siteMeta.github && (
            <li>
              <strong>GitHub:</strong>{' '}
              <a href={siteMeta.github} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Voir mon profil</a>
            </li>
          )}
          {siteMeta.linkedin && (
            <li>
              <strong>LinkedIn:</strong>{' '}
              <a href={siteMeta.linkedin.startsWith('http') ? siteMeta.linkedin : `https://${siteMeta.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Mon LinkedIn</a>
            </li>
          )}
        </ul>
      </div>
    </section>
  )
}
