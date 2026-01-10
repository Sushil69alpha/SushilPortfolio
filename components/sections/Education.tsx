'use client'

import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import SectionStars from '@/components/SectionStars'
import Planet from '@/components/Planet'

const education = [
  {
    degree: 'Bachelors of Engineering - Computer Science Engineering',
    institution: 'Brindavan College of Engineering',
    location: 'Bangalore',
    cgpa: 'CGPA 8.9',
    period: '12/2020 - 05/2024',
  },
  {
    degree: '12th Grade - PCMC (Senior High school)',
    institution: 'Sri Chaitanya PU college',
    location: 'Bangalore',
    cgpa: 'Aggregate 74%',
    period: '06/2019 - 07/2020',
  },
  {
    degree: '10th Grade (High School)',
    institution: 'Modern Public English School',
    location: 'Bangalore',
    cgpa: 'Aggregate 84%',
    period: '06/2017 - 04/2018',
  },
]

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-20 md:py-28 cosmic-gradient overflow-hidden"
    >
      <SectionStars starCount={165} speed={0.35} />
      <div className="absolute inset-0 ai-grid opacity-20"></div>
      
      {/* Planets - Green/Blue theme */}
      <Planet 
        size={130} 
        color="#10b981" 
        position={{ top: '12%', right: '10%' }} 
        delay={0.2}
        rings={true}
      />
      <Planet 
        size={90} 
        color="#3b82f6" 
        position={{ bottom: '18%', left: '8%' }} 
        delay={0.5}
      />
      <Planet 
        size={105} 
        color="#22d3ee" 
        position={{ top: '55%', left: '12%' }} 
        delay={0.8}
        rings={true}
      />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-ai-purple/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-ai-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-ai-blue/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-ai-cyan to-ai-purple bg-clip-text text-transparent mb-4">
            Education
          </h2>
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 pb-8 border-l-2 border-ai-cyan/30 last:border-l-0 last:pb-0"
            >
              <div className="absolute -left-2.5 top-0 w-5 h-5 bg-ai-cyan rounded-full glow-cyan"></div>
              <div className="bg-space-navy/50 backdrop-blur-sm p-6 rounded-lg border border-ai-cyan/20 hover:border-ai-cyan/50 transition-all hover:shadow-lg hover:shadow-ai-cyan/20">
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-br from-ai-cyan/20 to-ai-purple/20 rounded-lg">
                    <GraduationCap size={24} className="text-ai-cyan" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-200">
                      {edu.degree}
                    </h3>
                    <p className="text-lg font-medium text-ai-cyan">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      {edu.location} • {edu.period}
                    </p>
                    <p className="text-sm text-gray-300 mt-2 font-medium">
                      {edu.cgpa}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


