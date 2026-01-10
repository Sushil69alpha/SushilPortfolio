'use client'

import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import SectionStars from '@/components/SectionStars'
import Planet from '@/components/Planet'

const experiences = [
  {
    company: 'Indian Space Research Organisation (URSC), Bangalore',
    role: 'Software Development Engineer (Full Time)',
    period: 'April 2025 to Present',
    highlights: [
      'Developed and maintained full-stack web applications for the Quality Management System (QMS) program using PHP, JavaScript, HTML, and CSS',
      'Built responsive and cross-browser compatible interfaces, improving system accessibility and user adoption across departments',
      'Designed and deployed Python automation scripts to streamline workflows and reduce manual processing time',
      'Applied machine learning algorithms for functional project modules, enhancing data analytics, prediction accuracy, and decision-making',
      'Ensured scalability, performance optimization, and security of enterprise-level applications in line with organizational standards',
      'Collaborated with scientists and cross-functional engineering teams, contributing to the end-to-end Software Development Lifecycle (SDLC) from requirement gathering to deployment',
    ],
  },
  {
    company: 'Horizon Ventures',
    role: 'Prompt Engineer / AI Engineer (Intern)',
    period: 'Jan 2025 to Mar 2025',
    highlights: [
      'Developed AI-powered web applications for document editing using models like ChatGPT, DeepSeek, Replit, Cursor, Claude, Grok, CoPilot, Lemma, and LM Studios to enhance content generation through advanced prompting',
      'Built an intelligent screen recording and automation system that records tasks and replicates them using frameworks such as Selenium, PyAutoGUI (for keyboard and mouse interaction), and PyWhatKit',
      'Designed and deployed an attendance app that allows drivers and employees to log attendance and upload work-related videos for real-time tracking and analysis',
      'Leveraged multiple AI models and automation tools to streamline workflows, enhance task automation, and improve efficiency in AI-driven applications',
      'Researched, tested, and optimized AI and automation solutions by integrating various LLMs and automation frameworks to build scalable, efficient, and user-friendly applications',
    ],
  },
  {
    company: 'Tech Mahindra',
    role: 'Associate Technical Support (Full-time)',
    period: 'June 2024 to Dec 2024',
    highlights: [
      'Tested and maintained software programs and modules with 100% adherence to quality standards',
      'Analyzed requirements, created technical designs, and implemented solutions for client-specific applications',
      'Provided technical support using Salesforce CRM and Genesys Cloud, managing 25-30 client interactions daily',
      'Developed and documented process flow diagrams, software requirements, and debugging procedures',
      'Delivered reports, resulting in improved system performance and customer satisfaction',
      'Collaborated with cross-functional teams to resolve technical issues and optimize software usability',
      'Recognized with the Bravo Award for outstanding performance as the best employee',
    ],
  }
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 md:py-28 cosmic-gradient overflow-hidden"
    >
      <SectionStars starCount={170} speed={0.35} />
      <div className="absolute inset-0 ai-grid opacity-20"></div>
      
      {/* Planets - Blue/Purple theme */}
      <Planet 
        size={130} 
        color="#3b82f6" 
        position={{ top: '12%', right: '10%' }} 
        delay={0.2}
        rings={true}
      />
      <Planet 
        size={95} 
        color="#8b5cf6" 
        position={{ bottom: '18%', left: '8%' }} 
        delay={0.5}
      />
      <Planet 
        size={105} 
        color="#6366f1" 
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
            Experience
          </h2>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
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
                      {exp.role}
                    </h3>
                    <p className="text-lg font-medium text-ai-cyan">
                      {exp.company}
                    </p>
                    {exp.period && (
                      <p className="text-sm text-gray-400 mt-1">
                        {exp.period}
                      </p>
                    )}
                  </div>
                </div>
                <ul className="space-y-2 ml-12">
                  {exp.highlights.map((highlight, idx) => (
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

