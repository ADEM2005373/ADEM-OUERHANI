import React from 'react'
import { motion } from 'framer-motion'
import { siteMeta } from '../data/siteData'
import ProfileImage from './ProfileImage'

export default function About(){
  return (
    <section id="about" className="py-12">
      <motion.h2 initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.4}} className="text-2xl font-semibold">À propos</motion.h2>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <motion.div initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} transition={{duration:0.4}} className="md:col-span-1 flex justify-center">
          <ProfileImage src={'/profile/adem%20ouerhani.jpg?v=1'} name={'Adem Ouerhani'} size={160} />
        </motion.div>
        <motion.p className="mt-0 md:mt-0 max-w-3xl md:col-span-2 text-slate-300" initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} transition={{duration:0.4}}>
        Je suis Adem Ouerhani, étudiant en Développement des Systèmes d'Information et passionné par la création de solutions numériques innovantes.

        Au cours de mon parcours académique et professionnel, j'ai participé à plusieurs projets de développement web, de gestion d'entreprise et de transformation digitale.

        J'interviens aussi bien sur le développement frontend que backend, avec un intérêt particulier pour les architectures modernes, les applications de gestion et les solutions destinées à améliorer les processus métiers.

        Mon objectif est de concevoir des applications performantes, intuitives et capables de répondre aux besoins réels des entreprises.
        </motion.p>
      </div>
    </section>
  )
}
