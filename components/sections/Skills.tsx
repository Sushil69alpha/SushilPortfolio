'use client'

import { motion } from 'framer-motion'
import { Code, Brain, Globe, Wrench, Cloud } from 'lucide-react'
import SectionStars from '@/components/SectionStars'
import Planet from '@/components/Planet'

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code,
    skills: ['Python', 'C', 'HTML', 'JavaScript', 'PHP', 'SQL', 'XML', 'Java', 'OOPS', 'DBMS'],
  },
  {
    title: 'AI & Data Science',
    icon: Brain,
    skills: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Analytics', 'LLMs', 'Prompt Engineering'],
  },
  {
    title: 'Web & Frameworks',
    icon: Globe,
    skills: ['ReactJS', 'Next.js', 'Django', 'Full Stack', 'WordPress'],
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    skills: ['Visual Studio Code', 'PyCharm', 'Oracle SQL Plus', 'Tableau', 'Power BI', 'MySQL', 'Git', 'Microsoft Office', 'Android Studio'],
  },
  {
    title: 'Cloud & OS',
    icon: Cloud,
    skills: ['AWS', 'Cloud Computing', 'Windows', 'Linux'],
  },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 md:py-28 cosmic-gradient overflow-hidden"
    >
      <SectionStars starCount={180} speed={0.4} />
      <div className="absolute inset-0 ai-grid opacity-20"></div>
      
      {/* Planets - Purple/Cyan theme */}
      <Planet 
        size={140} 
        color="#8b5cf6" 
        position={{ top: '15%', left: '8%' }} 
        delay={0.2}
        rings={true}
      />
      <Planet 
        size={90} 
        color="#22d3ee" 
        position={{ bottom: '15%', right: '12%' }} 
        delay={0.5}
      />
      <Planet 
        size={110} 
        color="#a78bfa" 
        position={{ top: '60%', right: '8%' }} 
        delay={0.8}
        rings={true}
      />
      <Planet 
        size={70} 
        color="#06b6d4" 
        position={{ bottom: '40%', left: '15%' }} 
        delay={1.1}
      />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-ai-purple/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-ai-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-ai-blue/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-ai-cyan to-ai-purple bg-clip-text text-transparent mb-4">
            Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-space-deep/50 backdrop-blur-sm p-6 rounded-lg border border-ai-cyan/20 hover:border-ai-cyan/50 transition-all hover:shadow-lg hover:shadow-ai-cyan/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-br from-ai-cyan/20 to-ai-purple/20 rounded-lg group-hover:from-ai-cyan/30 group-hover:to-ai-purple/30 transition-all">
                    <Icon size={24} className="text-ai-cyan" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-200">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-ai-cyan/10 text-ai-cyan border border-ai-cyan/30 rounded-full text-sm font-medium hover:bg-ai-cyan/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

