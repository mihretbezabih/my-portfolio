import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube,
  FaFacebook,
  FaTiktok,
  FaSnapchat,
  FaPinterest,
  FaReddit,
  FaDiscord,
  FaTwitch,
  FaDev,
  FaMedium,
  FaStackOverflow,
  FaGitlab,
  FaBitbucket,
  FaDribbble,
  FaBehance,
  FaFigma,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGlobe
} from 'react-icons/fa'
import { portfolioData } from '../data/portfolioData'

const Connect = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const socialPlatforms = [
    { icon: FaGithub, url: portfolioData.social.github, label: 'GitHub', color: '#333', bg: 'hover:bg-[#333]' },
    { icon: FaLinkedin, url: portfolioData.social.linkedin, label: 'LinkedIn', color: '#0A66C2', bg: 'hover:bg-[#0A66C2]' },
    { icon: FaTwitter, url: portfolioData.social.twitter, label: 'Twitter', color: '#1DA1F2', bg: 'hover:bg-[#1DA1F2]' },
    { icon: FaInstagram, url: portfolioData.social.instagram, label: 'Instagram', color: '#E4405F', bg: 'hover:bg-[#E4405F]' },
    { icon: FaYoutube, url: portfolioData.social.youtube, label: 'YouTube', color: '#FF0000', bg: 'hover:bg-[#FF0000]' },
    { icon: FaFacebook, url: portfolioData.social.facebook, label: 'Facebook', color: '#1877F2', bg: 'hover:bg-[#1877F2]' },
    { icon: FaTiktok, url: portfolioData.social.tiktok, label: 'TikTok', color: '#000000', bg: 'hover:bg-[#000000]' },
    { icon: FaSnapchat, url: portfolioData.social.snapchat, label: 'Snapchat', color: '#FFFC00', bg: 'hover:bg-[#FFFC00]' },
    { icon: FaPinterest, url: portfolioData.social.pinterest, label: 'Pinterest', color: '#BD081C', bg: 'hover:bg-[#BD081C]' },
    { icon: FaReddit, url: portfolioData.social.reddit, label: 'Reddit', color: '#FF4500', bg: 'hover:bg-[#FF4500]' },
    { icon: FaDiscord, url: portfolioData.social.discord, label: 'Discord', color: '#5865F2', bg: 'hover:bg-[#5865F2]' },
    { icon: FaTwitch, url: portfolioData.social.twitch, label: 'Twitch', color: '#9146FF', bg: 'hover:bg-[#9146FF]' },
    { icon: FaDev, url: portfolioData.social.devto, label: 'Dev.to', color: '#0A0A0A', bg: 'hover:bg-[#0A0A0A]' },
    { icon: FaMedium, url: portfolioData.social.medium, label: 'Medium', color: '#000000', bg: 'hover:bg-[#000000]' },
    { icon: FaStackOverflow, url: portfolioData.social.stackoverflow, label: 'Stack Overflow', color: '#F58025', bg: 'hover:bg-[#F58025]' },
    { icon: FaGitlab, url: portfolioData.social.gitlab, label: 'GitLab', color: '#FC6D26', bg: 'hover:bg-[#FC6D26]' },
    { icon: FaBitbucket, url: portfolioData.social.bitbucket, label: 'Bitbucket', color: '#0052CC', bg: 'hover:bg-[#0052CC]' },
    { icon: FaDribbble, url: portfolioData.social.dribbble, label: 'Dribbble', color: '#EA4C89', bg: 'hover:bg-[#EA4C89]' },
    { icon: FaBehance, url: portfolioData.social.behance, label: 'Behance', color: '#1769FF', bg: 'hover:bg-[#1769FF]' },
    { icon: FaFigma, url: portfolioData.social.figma, label: 'Figma', color: '#F24E1E', bg: 'hover:bg-[#F24E1E]' },
  ]

  const contactInfo = [
    { icon: FaEnvelope, label: 'Email', value: portfolioData.personal.email, link: `mailto:${portfolioData.personal.email}` },
    { icon: FaPhone, label: 'Phone', value: portfolioData.personal.phone, link: `tel:${portfolioData.personal.phone}` },
    { icon: FaMapMarkerAlt, label: 'Location', value: portfolioData.personal.location, link: null },
    { icon: FaGlobe, label: 'Website', value: portfolioData.personal.website, link: portfolioData.personal.website },
  ]

  return (
    <section id="connect" className="py-20 bg-dark/50 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect</span>
          </h2>

          <p className="text-center text-gray-400 max-w-2xl mx-auto mb-12">
            Connect with me on social media or reach out directly. I'm always open to new opportunities and collaborations.
          </p>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:border-indigo-500/50 transition-all duration-300 group"
              >
                <div className="w-14 h-14 mx-auto bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <item.icon className="text-white text-2xl" />
                </div>
                <p className="text-gray-400 text-sm">{item.label}</p>
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-white hover:text-indigo-400 transition-colors">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-white">{item.value}</p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Social Media Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
          >
            <h3 className="text-2xl font-bold text-center mb-8">
              Find Me <span className="gradient-text">Everywhere</span>
            </h3>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
              {socialPlatforms.map((platform, index) => (
                <motion.a
                  key={index}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ 
                    y: -8,
                    scale: 1.05,
                    transition: { type: 'spring', stiffness: 300 }
                  }}
                  className={`group relative bg-white/5 rounded-2xl p-4 text-center border border-white/10 hover:border-transparent transition-all duration-300 ${platform.bg}`}
                  title={platform.label}
                >
                  <platform.icon 
                    className="text-3xl mx-auto text-gray-400 group-hover:text-white transition-colors duration-300" 
                    style={{ color: `var(--icon-color)` }}
                  />
                  <p className="text-xs text-gray-500 mt-2 group-hover:text-white transition-colors duration-300">
                    {platform.label}
                  </p>
                  
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                       style={{ boxShadow: `0 0 30px ${platform.color}33` }}></div>
                </motion.a>
              ))}
            </div>

            <div className="mt-8 p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-xl border border-indigo-500/20 text-center">
              <p className="text-gray-400 text-sm">
                💡 Follow me for daily tech insights, project updates, and coding tips!
              </p>
            </div>
          </motion.div>

          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-green-500/10 border border-green-500/30 rounded-full">
              <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-green-400 font-medium">
                🟢 Available for freelance work
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Connect