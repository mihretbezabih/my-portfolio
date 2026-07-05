import React from 'react'

const ParticlesComponent = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent"></div>
      
      <div className="absolute top-10 left-1/4 w-2 h-2 bg-indigo-400/30 rounded-full"></div>
      <div className="absolute top-20 right-1/3 w-3 h-3 bg-purple-400/30 rounded-full"></div>
      <div className="absolute bottom-10 left-1/3 w-2 h-2 bg-pink-400/30 rounded-full"></div>
      <div className="absolute top-1/2 right-10 w-4 h-4 bg-indigo-400/20 rounded-full"></div>
      <div className="absolute bottom-20 right-1/4 w-2 h-2 bg-purple-400/30 rounded-full"></div>
    </div>
  )
}

export default ParticlesComponent