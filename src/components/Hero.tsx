import React from 'react'
import { motion } from 'framer-motion'
import { siteMeta } from '../data/siteData'
import ProfileImage from './ProfileImage'

export default function Hero(){
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-primary to-accent blur-3xl mix-blend-screen" />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center mb-6">
          <ProfileImage src={'/profile/adem%20ouerhani.jpg?v=1'} name={'Adem Ouerhani'} size={112} />
        </div>
        <motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.1}} className="text-4xl sm:text-5xl font-bold">{siteMeta.name}</motion.h1>
        <motion.p initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.2}} className="mt-4 text-xl">{siteMeta.title}</motion.p>
        <motion.p initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.3}} className="mt-6 text-lg max-w-2xl mx-auto">Je suis Adem Ouerhani, étudiant en Développement des Systèmes d'Information et développeur Full Stack. Je conçois des applications performantes et intuitives pour transformer les processus métiers.</motion.p>
        <motion.div initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.4}} className="mt-8 flex items-center justify-center gap-4">
          <a href="#projects" className="px-5 py-3 bg-primary text-white rounded-md shadow hover:opacity-90">Voir mes projets</a>
          <a href="#contact" className="px-5 py-3 border border-slate-200 rounded-md hover:bg-slate-50">Me contacter</a>
        </motion.div>
      </div>
    </section>
  )
}
