import React from 'react'
import { skills } from '../data/siteData'
import { motion } from 'framer-motion'

export default function Skills(){
  return (
    <section id="skills" className="py-12">
      <motion.h2 initial={{opacity:0}} whileInView={{opacity:1}} className="text-2xl font-semibold">Compétences</motion.h2>
      <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s)=> (
          <motion.div key={s.category} className="p-4 border rounded-lg bg-white/5" initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}}>
            <h3 className="font-semibold">{s.category}</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {s.items.map(i => <li key={i}>• {i}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
