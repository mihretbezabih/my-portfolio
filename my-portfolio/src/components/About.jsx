import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { portfolioData } from '../data/portfolioData'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="py-20 bg-dark/50">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a passionate {portfolioData.personal.title} with a love for creating 
                beautiful, functional, and user-centric applications.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                  <p className="text-gray-400 text-sm">📍 Location</p>
                  <p className="text-white font-medium">{portfolioData.personal.location}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                  <p className="text-gray-400 text-sm">🎓 Education</p>
                  <p className="text-white font-medium">{portfolioData.education.degree}</p>
                  <p className="text-gray-400 text-sm">{portfolioData.education.school}</p>
                </div>
                
                <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                  <p className="text-gray-400 text-sm">📧 Email</p>
                  <p className="text-white font-medium">{portfolioData.personal.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-4">What I Do</h3>
              <ul className="space-y-4">
                {['Frontend Development', 'Backend Development', 'UI/UX Design', 'API Integration'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-300">
                    <span className="text-indigo-400">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About