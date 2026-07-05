import React from 'react'
import { motion } from 'framer-motion'
import { 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaEnvelope, 
  FaDownload, 
  FaCode,
  FaArrowDown,
  FaInstagram,
  FaYoutube,
  FaFacebook,
  FaTiktok
} from 'react-icons/fa'
import { portfolioData } from '../data/portfolioData'
import ParticlesComponent from './Particles'
import TypingEffect from './TypingEffect'

const Hero = () => {
  const socialLinks = [
    { icon: FaGithub, url: portfolioData.social.github, color: 'hover:text-gray-400' },
    { icon: FaLinkedin, url: portfolioData.social.linkedin, color: 'hover:text-blue-500' },
    { icon: FaTwitter, url: portfolioData.social.twitter, color: 'hover:text-blue-400' },
    { icon: FaInstagram, url: portfolioData.social.instagram, color: 'hover:text-pink-500' },
    { icon: FaYoutube, url: portfolioData.social.youtube, color: 'hover:text-red-500' },
    { icon: FaFacebook, url: portfolioData.social.facebook, color: 'hover:text-blue-600' },
    { icon: FaTiktok, url: portfolioData.social.tiktok, color: 'hover:text-white' },
    { icon: FaEnvelope, url: `mailto:${portfolioData.personal.email}`, color: 'hover:text-red-400' },
  ]

  const scrollToAbout = () => {
    const element = document.getElementById('about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      <ParticlesComponent />
      
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent"></div>
      </div>

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 rounded-full text-indigo-400 text-sm font-medium mb-6 border border-indigo-500/20"
            >
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
              Available for work
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
            >
              Hi, I'm{' '}
              <br />
              <span className="gradient-text">
                {portfolioData.personal.name}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl mt-4 text-gray-400"
            >
              <TypingEffect />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 mt-4 max-w-xl leading-relaxed"
            >
              {portfolioData.personal.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <button
                onClick={scrollToAbout}
                className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-indigo-500/25 transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <FaCode /> Get Started
              </button>
              <button className="px-8 py-3 border border-gray-700 text-white rounded-full font-medium hover:bg-white/5 transition-all duration-300 flex items-center gap-2 group">
                <FaDownload className="group-hover:animate-bounce" /> Resume
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex gap-6 mt-8"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className={`text-gray-400 ${social.color} transition-colors duration-300 text-2xl`}
                >
                  <social.icon />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-8 mt-8"
            >
              
              <div>
                <p className="text-3xl font-bold gradient-text">20+</p>
                <p className="text-gray-400 text-sm">Projects</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">15+</p>
                <p className="text-gray-400 text-sm">Happy Clients</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Animated Circular Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Outer Rotating Ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #6366f1, #8b5cf6, #ec4899, #6366f1)',
                  padding: '4px',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-full h-full rounded-full bg-dark p-1">
                  {/* Inner rotating ring */}
                  <motion.div
                    className="w-full h-full rounded-full"
                    style={{
                      background: 'conic-gradient(from 180deg, #6366f1, #8b5cf6, #ec4899, #6366f1)',
                      padding: '3px',
                    }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  >
                    <div className="w-full h-full rounded-full bg-dark/95 p-1">
                      {/* Profile Image Container */}
                      <div className="w-full h-full rounded-full overflow-hidden relative">
                        <img
                          src={portfolioData.personal.profileImage || portfolioData.personal.avatar}
                          alt={portfolioData.personal.name}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Overlay gradient on hover */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-t from-indigo-500/20 to-transparent opacity-0"
                          whileHover={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Floating Badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full p-4 shadow-lg shadow-indigo-500/25 z-10"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <FaCode className="text-white text-xl" />
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full p-4 shadow-lg shadow-pink-500/25 z-10"
                whileHover={{ scale: 1.2, rotate: -10 }}
              >
                <span className="text-white text-xl">🚀</span>
              </motion.div>

              {/* Pulsing Status Dot */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-2 -left-2 w-5 h-5 bg-green-400 rounded-full border-2 border-dark shadow-lg shadow-green-400/50 z-10"
              />

              {/* Pulsing Ring Effect */}
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-indigo-500/30"
                style={{ opacity: 0.5 }}
              />
              
              <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                className="absolute inset-0 rounded-full border-2 border-purple-500/20"
                style={{ opacity: 0.3 }}
              />

              {/* Experience Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute top-1/2 -right-8 transform -translate-y-1/2 bg-white/10 backdrop-blur-lg rounded-xl px-4 py-2 border border-white/20 hidden lg:block"
              >
                <p className="text-xs text-gray-400">Experience</p>
                <p className="text-lg font-bold gradient-text">3+ Years</p>
              </motion.div>

              {/* Projects Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-1/4 -left-8 transform translate-y-1/2 bg-white/10 backdrop-blur-lg rounded-xl px-4 py-2 border border-white/20 hidden lg:block"
              >
                <p className="text-xs text-gray-400">Projects</p>
                <p className="text-lg font-bold gradient-text">20+</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="cursor-pointer"
            onClick={scrollToAbout}
          >
            <FaArrowDown className="text-gray-400 text-2xl hover:text-white transition-colors" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero