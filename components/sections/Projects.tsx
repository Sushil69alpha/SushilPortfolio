'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import SectionStars from '@/components/SectionStars'
import Planet from '@/components/Planet'

type Project = {
  title: string
  description: string
  techStack: string[]
  githubLink?: string
  demoLink?: string
  isPublished?: boolean
}

const projects: Project[] = [
  {
    title: 'AI Interview Experience Job-Bot Automation',
    description:
      'Final Year Project – AI-based platform for interview practice using OpenAI GPT models and Whisper. Published in IJARIIE.',
    techStack: ['Python', 'AI/ML', 'OpenAI', 'GPT', 'Whisper', 'Automation'],
    githubLink: 'https://github.com/Sushil69alpha',
    demoLink: 'https://interview-job-bot.vercel.app/',
    isPublished: true,
  },
  {
    title: 'Sentiment Analysis using Machine Learning',
    description:
      'ML project using NLP techniques to classify sentiments as positive, negative, or neutral.',
    techStack: ['Python', 'ML', 'NLP', 'Scikit-learn'],
    githubLink: 'https://github.com/Sushil69alpha/SentimentalAnalysis',
  },
  {
    title: 'Prediction of Agriculture Crop Production',
    description:
      'Linear regression model to predict crop production using agricultural data.',
    techStack: ['Python', 'ML', 'Linear Regression', 'Pandas'],
    githubLink: 'https://github.com/Sushil69alpha/upskillcampus',
  },
  {
    title: 'Car Showroom Management System',
    description:
      'DBMS project for managing car reservations using PHP, MySQL, and XAMPP.',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Fast N Fitness App',
    description:
      'Mobile fitness app built using Java, SQLite, and Android Studio.',
    techStack: ['Java', 'SQLite', 'Android Studio'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 cosmic-gradient overflow-hidden">
      <SectionStars starCount={200} speed={0.4} />

      <Planet size={150} color="#22d3ee" position={{ top: '10%', left: '10%' }} delay={0.2} rings />
      <Planet size={85} color="#ec4899" position={{ bottom: '20%', right: '10%' }} delay={0.5} />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-ai-cyan to-ai-purple bg-clip-text text-transparent">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-space-deep/50 p-6 rounded-lg border border-ai-cyan/20"
            >
              <h3 className="text-xl font-semibold text-ai-cyan mb-3">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs rounded-full bg-ai-cyan/10 text-ai-cyan border border-ai-cyan/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 items-center">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-ai-cyan"
                  >
                    <Github size={18} />
                    GitHub
                  </a>
                )}

                {project.demoLink && (
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-ai-cyan"
                  >
                    <ExternalLink size={18} />
                    Demo
                  </a>
                )}

                {project.isPublished && (
                  <a
                    href="/ecertificate-jobbot.jpg"
                    target="_blank"
                    className="text-xs px-3 py-1 border border-ai-purple/30 text-ai-purple rounded-full"
                  >
                    Published
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
