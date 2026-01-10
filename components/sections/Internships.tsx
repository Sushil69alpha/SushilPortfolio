'use client'

import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import SectionStars from '@/components/SectionStars'
import Planet from '@/components/Planet'

const internships = [
  {
    company: 'UniConverge Technologies Pvt.Ltd',
    role: 'Data Science and Machine Learning Intern',
    period: '08/2023 - 09/2023',
    highlights: [
      'Interfaces used: Pandas, NumPy, and Matplotlib',
      'Data Pre-processing and model building',
      'Model tuning and optimization',
      'Determined the accuracy of crop yield using machine learning Mean_Squared_error algorithm',
    ],
  },
  {
    company: 'Varcons Technologies',
    role: 'Machine Learning with Python Intern',
    period: '08/2023 - 09/2023',
    highlights: [
      'Built a Python application that asks for a keyword and identifies the sentiment of that keyword in public',
      'Understanding the sentiment and improving accuracy by Logistic Regression',
      'Applied NLP techniques for text analysis',
    ],
  },
  {
    company: 'IBM',
    role: 'Artificial Intelligence and Cloud Computing',
    period: '02/2024 - 03/2024',
    highlights: [
      'Engaged in cutting-edge projects at IBM, exploring the intersections of Artificial Intelligence and Cloud Computing',
      'Drove innovation and efficiency through AI and cloud integration',
      'Worked on real-world applications combining AI and cloud technologies',
    ],
  },
]

export default function Internships() {
  return (
    <section
      id="internships"
      className="relative py-20 md:py-28 cosmic-gradient overflow-hidden"
    >
      <SectionStars starCount={175} speed={0.4} />
      <div className="absolute inset-0 ai-grid opacity-20"></div>
      
      {/* Planets - Orange/Blue theme */}
      <Planet 
        size={125} 
        color="#f59e0b" 
        position={{ top: '12%', left: '10%' }} 
        delay={0.2}
        rings={true}
      />
      <Planet 
        size={95} 
        color="#3b82f6" 
        position={{ bottom: '18%', right: '8%' }} 
        delay={0.5}
      />
      <Planet 
        size={110} 
        color="#22d3ee" 
        position={{ top: '55%', right: '12%' }} 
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
            Internships
          </h2>
        </motion.div>

        <div className="space-y-8">
          {internships.map((intern, index) => (
            <motion.div
              key={intern.company}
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
                    <Briefcase size={24} className="text-ai-cyan" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-200">
                      {intern.role}
                    </h3>
                    <p className="text-lg font-medium text-ai-cyan">
                      {intern.company}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      {intern.period}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 ml-12">
                  {intern.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="text-gray-300 flex items-start gap-2"
                    >
                      <span className="text-ai-cyan mt-2">▸</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


