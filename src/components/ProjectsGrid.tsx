import React, { useState } from 'react'
import { projects } from '../data/siteData'
import { motion } from 'framer-motion'
import ProjectModal from './ProjectModal'

export default function ProjectsGrid(){
  const [selected, setSelected] = useState<null | any>(null)

  return (
    <section id="projects" className="py-12">
      <motion.h2 initial={{opacity:0}} whileInView={{opacity:1}} className="text-2xl font-semibold">Réalisations & Projets</motion.h2>
      <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(p => (
          <motion.article
            key={p.id}
            className={`overflow-hidden rounded-lg bg-slate-900 shadow-lg cursor-pointer`}
            whileHover={{scale:1.02}}
            initial={{opacity:0,y:8}}
            whileInView={{opacity:1,y:0}}
            onClick={() => setSelected(p)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelected(p) }}
          >
            {p.image && (
              <div className="h-40 bg-slate-800">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                {p.featured && <span className="text-xs bg-primary text-white px-2 py-1 rounded">Projet principal</span>}
              </div>
              <p className="mt-2 text-sm text-slate-300">{p.description}</p>
              <div className="mt-3 text-xs text-slate-400">Tech: {p.tech?.join(', ')}</div>
              {p.link && <div className="mt-3"><a href={p.link} target="_blank" rel="noopener noreferrer" className="text-primary">Voir le site</a></div>}
            </div>
          </motion.article>
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
