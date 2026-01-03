'use client'

import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, MapPin, Phone } from 'lucide-react'
import SectionStars from '@/components/SectionStars'
import Planet from '@/components/Planet'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: '8088sushil@gmail.com',
    href: 'mailto:8088sushil@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 8197361464',
    href: 'tel:+918197361464',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/contact-sushil',
    href: 'https://linkedin.com/in/contact-sushil',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Sushil69alpha',
    href: 'https://github.com/Sushil69alpha',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bangalore, India',
    href: null,
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 cosmic-gradient overflow-hidden"
    >
      <SectionStars starCount={190} speed={0.4} />
      <div className="absolute inset-0 ai-grid opacity-20"></div>
      
      {/* Planets - Multi-color theme */}
      <Planet 
        size={140} 
        color="#22d3ee" 
        position={{ top: '12%', left: '8%' }} 
        delay={0.2}
        rings={true}
      />
      <Planet 
        size={95} 
        color="#8b5cf6" 
        position={{ bottom: '18%', right: '10%' }} 
        delay={0.5}
        rings={true}
      />
      <Planet 
        size={110} 
        color="#3b82f6" 
        position={{ top: '55%', right: '8%' }} 
        delay={0.8}
      />
      <Planet 
        size={80} 
        color="#ec4899" 
        position={{ bottom: '35%', left: '12%' }} 
        delay={1.1}
      />
      <Planet 
        size={100} 
        color="#06b6d4" 
        position={{ top: '30%', left: '50%' }} 
        delay={1.4}
        rings={true}
      />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-ai-purple/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-ai-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-ai-blue/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-ai-cyan to-ai-purple bg-clip-text text-transparent mb-4">
            Contact
          </h2>
          <p className="text-gray-300">
            Get in touch with me for opportunities and collaborations.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-space-deep/50 backdrop-blur-sm p-6 rounded-lg border border-ai-cyan/20 hover:border-ai-cyan/50 transition-all hover:shadow-lg hover:shadow-ai-cyan/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-ai-cyan/20 to-ai-purple/20 rounded-lg border border-ai-cyan/30">
                      <Icon size={24} className="text-ai-cyan" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-400 mb-1">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-gray-200 hover:text-ai-cyan transition-colors text-base font-medium"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-200 text-base font-medium">{info.value}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
