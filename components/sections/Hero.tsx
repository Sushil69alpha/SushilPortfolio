'use client'

import { motion } from 'framer-motion'
import { Download, ArrowRight, Sparkles } from 'lucide-react'
import StarField from '@/components/StarField'
import Typewriter from '@/components/Typewriter'
import Image from 'next/image'

export default function Hero() {
  const handleDownloadCV = () => {
    const link = document.createElement('a')
    link.href = '/Sushil_SDE_Resume.pdf'
    link.download = 'Sushil_Kumar_B_Resume.pdf'
    link.click()
  }

  const handleViewProjects = () => {
    const element = document.querySelector('#projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const roles = [
    'Software & AI Engineer',
    'Computer Science Graduate',
    'Full Stack Developer',
    'Machine Learning Enthusiast',
    'Data Science Professional',
    'Research-Oriented Problem Solver',
  ]

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center cosmic-gradient pt-20 md:pt-24 overflow-hidden"
    >
      <StarField />
      <div className="absolute inset-0 ai-grid opacity-20"></div>
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-ai-purple/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-ai-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-ai-blue/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-r from-ai-cyan via-ai-purple to-ai-blue rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-ai-cyan/50 shadow-2xl shadow-ai-cyan/30">
                <Image
                  src="/profile-photo.jpg"
                  alt="Sushil Kumar B"
                  fill
                  className="object-cover"
                  priority
                  onError={(e) => {
                    // Fallback if image doesn't exist
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    if (target.parentElement) {
                      target.parentElement.innerHTML = `
                        <div class="w-full h-full bg-gradient-to-br from-ai-cyan/20 to-ai-purple/20 flex items-center justify-center">
                          <div class="text-6xl text-ai-cyan">SK</div>
                        </div>
                      `
                    }
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-ai-cyan/10 border border-ai-cyan/30 rounded-full text-ai-cyan text-sm font-medium"
            >
              <Sparkles size={16} />
              <span>AI & Space Technology</span>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-r from-ai-cyan via-white to-ai-purple bg-clip-text text-transparent">
                Sushil Kumar B
              </span>
            </h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-6 min-h-[3rem] flex items-center justify-center lg:justify-start"
            >
              <Typewriter words={roles} typingSpeed={100} deletingSpeed={50} delayBetweenWords={2000} />
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Building practical AI-driven and full-stack solutions with real-world impact.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <button
                onClick={handleDownloadCV}
                className="group flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-ai-cyan to-ai-blue text-white rounded-lg hover:from-ai-blue hover:to-ai-purple transition-all font-medium shadow-lg hover:shadow-ai-cyan/50 glow-cyan"
              >
                <Download size={20} />
                Download CV
              </button>
              <button
                onClick={handleViewProjects}
                className="group flex items-center gap-2 px-8 py-3 bg-transparent text-ai-cyan border-2 border-ai-cyan rounded-lg hover:bg-ai-cyan/10 transition-all font-medium shadow-lg hover:shadow-ai-cyan/30"
              >
                View Projects
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

