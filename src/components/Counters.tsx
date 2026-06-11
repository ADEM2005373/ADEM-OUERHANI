import React from 'react'
import { motion } from 'framer-motion'

export default function Counters(){
  const items = [
    {label: 'Projets réalisés', value: 12},
    {label: 'Technologies maîtrisées', value: 18},
    {label: 'Expériences professionnelles', value: 3},
    {label: 'Heures de développement', value: 1200}
  ]

  return (
    <section className="py-8">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {items.map(it => (
          <motion.div key={it.label} initial={{opacity:0,y:6}} whileInView={{opacity:1,y:0}} className="p-4 bg-white/5 rounded">
            <div className="text-2xl font-bold">{it.value}</div>
            <div className="text-sm text-slate-400">{it.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
