'use client'

import { motion } from 'framer-motion'
import { Rocket } from 'lucide-react'
import SectionStars from '@/components/SectionStars'
import Planet from '@/components/Planet'

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 cosmic-gradient overflow-hidden"
    >
      <SectionStars starCount={150} speed={0.3} />
      <div className="absolute inset-0 ai-grid opacity-20"></div>
      
      {/* Planets - Cyan/Blue theme */}
      <Planet 
        size={120} 
        color="#22d3ee" 
        position={{ top: '10%', right: '15%' }} 
        delay={0.2}
        rings={true}
      />
      <Planet 
        size={80} 
        color="#3b82f6" 
        position={{ bottom: '20%', left: '10%' }} 
        delay={0.5}
      />
      <Planet 
        size={100} 
        color="#06b6d4" 
        position={{ top: '50%', left: '5%' }} 
        delay={0.8}
        rings={true}
      />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-ai-purple/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-ai-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-ai-blue/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <Rocket className="text-ai-cyan" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-ai-cyan to-ai-purple bg-clip-text text-transparent">
              About Me
            </h2>
          </div>
          <div className="bg-space-navy/50 backdrop-blur-sm border border-ai-cyan/20 rounded-xl p-8 shadow-lg shadow-ai-cyan/10">
            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
              I am a Software & AI Engineer and Computer Science graduate with experience in full-stack development, automation, and applied machine learning. I have worked in research-driven environments such as <span className="text-ai-cyan font-semibold">ISRO (URSC)</span> and in industry roles, focusing on building practical, scalable, and reliable software solutions. My interests center on AI, data analytics, and research-oriented problem solving, and I aim to further develop my expertise through advanced study and impactful projects.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

