import React from 'react'
import { motion } from 'framer-motion'

export default function ProjectModal({ project, onClose }:{project:any,onClose:()=>void}){
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <motion.div initial={{scale:0.95,opacity:0}} animate={{scale:1,opacity:1}} className="relative z-10 max-w-3xl w-full bg-slate-900 rounded-lg overflow-hidden shadow-xl">
        <button onClick={onClose} aria-label="Fermer" className="absolute top-4 right-4 text-slate-300 z-20">✕</button>
        {project.image && (
          <div className="w-full h-56 bg-slate-800">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <div className="p-4 flex gap-3 overflow-x-auto bg-slate-900">
            {project.gallery.map((g:string, i:number) => (
              <img key={i} src={g} alt={`${project.title} ${i+1}`} className="h-24 w-36 object-cover rounded" />
            ))}
          </div>
        )}
        <div className="p-6">
          <h3 className="text-2xl font-semibold">{project.title}</h3>
          {project.featured && <div className="text-sm text-primary mt-1">Projet principal</div>}
          <p className="mt-4 text-sm text-slate-300">{project.description}</p>
          <div className="mt-4 text-xs text-slate-400">Technologies: {project.tech?.join(', ')}</div>
          {project.role && <div className="mt-2 text-sm text-slate-300">Rôle: {project.role}</div>}
          {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-primary">Voir le projet</a>}
        </div>
      </motion.div>
    </div>
  )
}
