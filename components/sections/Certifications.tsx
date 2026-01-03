'use client'

import { motion } from 'framer-motion'
import { Award, Trophy } from 'lucide-react'
import SectionStars from '@/components/SectionStars'
import Planet from '@/components/Planet'

const certifications = [
  {
    title: 'Prompt Engineering For ChatGPT',
    issuer: 'Coursera',
    type: 'certification',
  },
  {
    title: 'Cloud Computing',
    issuer: 'IBM',
    type: 'certification',
  },
  {
    title: 'Getting Started with Enterprise Data Science',
    issuer: 'IBM',
    type: 'certification',
  },
  {
    title: 'Python 101 for Data Science',
    issuer: 'Cognitive.ai (IBM)',
    type: 'certification',
  },
  {
    title: 'Python and JAVA Bootcamp',
    issuer: "Let's Upgrade",
    type: 'certification',
  },
  {
    title: 'Basic Java Programming',
    issuer: 'Udemy',
    type: 'certification',
  },
  {
    title: 'Certified Full Stack Python Web Development',
    issuer: 'Jspyider/Pyspiders (6 Months)',
    type: 'certification',
  },
  {
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'TATA Forage (2 Months)',
    type: 'certification',
  },
  {
    title: 'Data Analytics and Cloud Computing with Microsoft Azure',
    issuer: 'EY - Ernst and Young (3 Months)',
    type: 'certification',
  },
  {
    title: 'IEEE Quiz – 3rd Prize',
    issuer: 'College',
    type: 'achievement',
  },
  {
    title: 'Student Council Head – CSE',
    issuer: 'College',
    type: 'achievement',
  },
  {
    title: 'School Captain (10th Grade)',
    issuer: 'School',
    type: 'achievement',
  },
  {
    title: 'Sports Championships',
    issuer: 'School',
    type: 'achievement',
  },
]

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-20 md:py-28 cosmic-gradient overflow-hidden"
    >
      <SectionStars starCount={160} speed={0.3} />
      <div className="absolute inset-0 ai-grid opacity-20"></div>
      
      {/* Planets - Purple/Blue theme */}
      <Planet 
        size={125} 
        color="#8b5cf6" 
        position={{ top: '15%', right: '12%' }} 
        delay={0.2}
        rings={true}
      />
      <Planet 
        size={90} 
        color="#3b82f6" 
        position={{ bottom: '15%', left: '10%' }} 
        delay={0.5}
      />
      <Planet 
        size={100} 
        color="#a78bfa" 
        position={{ top: '50%', left: '5%' }} 
        delay={0.8}
        rings={true}
      />
      <Planet 
        size={70} 
        color="#60a5fa" 
        position={{ bottom: '40%', right: '15%' }} 
        delay={1.1}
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
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-ai-cyan to-ai-purple bg-clip-text text-transparent mb-4">
            Certifications & Achievements
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((item, index) => {
            const Icon = item.type === 'certification' ? Award : Trophy
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-space-navy/50 backdrop-blur-sm p-6 rounded-lg border border-ai-cyan/20 hover:border-ai-cyan/50 transition-all hover:shadow-lg hover:shadow-ai-cyan/20 flex items-start gap-4"
              >
                <div className="p-2 bg-gradient-to-br from-ai-cyan/20 to-ai-purple/20 rounded-lg flex-shrink-0 group-hover:from-ai-cyan/30 group-hover:to-ai-purple/30 transition-all">
                  <Icon size={24} className="text-ai-cyan" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-200">
                    {item.title}
                  </h3>
                  {item.issuer && (
                    <p className="text-sm text-ai-cyan/80 mt-1">
                      {item.issuer}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1 capitalize">
                    {item.type}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

