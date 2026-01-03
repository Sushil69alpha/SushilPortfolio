'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import SectionStars from '@/components/SectionStars'
import Planet from '@/components/Planet'

const projects = [
  {
    title: 'AI Interview Experience Job-Bot Automation',
    description: 'Final Year Project - The website facilitates interview experiences by providing a platform where users can practice answering interview questions in a simulated environment. AI-based using OpenAI model, GPT models, Whisper OpenAI and OpenAI API key technologies. Published in International Journal of Advanced Research, Ideas and Innovations in Technology.',
    techStack: ['Python', 'AI/ML', 'OpenAI', 'GPT Models', 'Whisper', 'Automation'],
    githubLink: '#',
    demoLink: '#',
    isPublished: true,
  },
  {
    title: 'Sentiment Analysis using Machine Learning',
    description: 'A machine learning project that analyzes sentiment from text data using various ML algorithms and NLP techniques. Model\'s ability to accurately classify sentiments, whether they be positive, negative, or neutral, has showcased the potential of machine learning in understanding human emotions.',
    techStack: ['Python', 'Machine Learning', 'NLP', 'Scikit-learn', 'Logistic Regression'],
    githubLink: '#',
    demoLink: '#',
  },
  {
    title: 'Prediction of Agriculture Crop Production using Machine Learning',
    description: 'A linear regression model is created and trained using the features to predict the target variable. The model is evaluated by predicting values on the testing set, and the mean squared error (MSE) is calculated to measure the accuracy of the predictions.',
    techStack: ['Python', 'Machine Learning', 'Linear Regression', 'Data Analytics', 'Pandas', 'NumPy'],
    githubLink: '#',
    demoLink: '#',
  },
  {
    title: 'Car Showroom Management System',
    description: 'DBMS project - The website simplifies customer car reservations by using PHP for programming, XAMPP for server hosting, and HTML, CSS, and JavaScript for front-end design. MySQL handles the data management, making it simple to book based on client requirements.',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'XAMPP'],
    githubLink: '#',
    demoLink: null,
  },
  {
    title: 'Fast N Fitness App',
    description: 'Mobile Application Development project - Developed a fitness monitoring web and Mobile application using Java, XML, CSS, JavaScript, and SQLite using Android Studio and Visual Studio. Provides user information and uses graphical representation to assess workout data.',
    techStack: ['Java', 'XML', 'CSS', 'JavaScript', 'SQLite', 'Android Studio'],
    githubLink: '#',
    demoLink: null,
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 cosmic-gradient overflow-hidden"
    >
      <SectionStars starCount={200} speed={0.4} />
      <div className="absolute inset-0 ai-grid opacity-20"></div>
      
      {/* Planets - Cyan/Pink theme */}
      <Planet 
        size={150} 
        color="#22d3ee" 
        position={{ top: '10%', left: '10%' }} 
        delay={0.2}
        rings={true}
      />
      <Planet 
        size={85} 
        color="#ec4899" 
        position={{ bottom: '20%', right: '10%' }} 
        delay={0.5}
      />
      <Planet 
        size={115} 
        color="#06b6d4" 
        position={{ top: '50%', right: '8%' }} 
        delay={0.8}
        rings={true}
      />
      <Planet 
        size={75} 
        color="#f472b6" 
        position={{ bottom: '35%', left: '12%' }} 
        delay={1.1}
      />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-ai-purple/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-ai-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-ai-blue/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-ai-cyan to-ai-purple bg-clip-text text-transparent mb-4">
            Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-space-deep/50 backdrop-blur-sm p-6 rounded-lg border border-ai-cyan/20 hover:border-ai-cyan/50 transition-all hover:shadow-lg hover:shadow-ai-cyan/20"
            >
              <h3 className="text-xl font-semibold text-gray-200 mb-3 group-hover:text-ai-cyan transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-ai-cyan/10 text-ai-cyan border border-ai-cyan/30 rounded-full text-xs font-medium hover:bg-ai-cyan/20 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 items-center">
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-ai-cyan transition-colors"
                >
                  <Github size={18} />
                  <span className="text-sm font-medium">GitHub</span>
                </a>
                {project.demoLink && (
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-ai-cyan transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium">Demo</span>
                  </a>
                )}
                {project.isPublished && (
                  <a
                    href="/ecertificate-jobbot.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-ai-purple/10 text-ai-purple border border-ai-purple/30 rounded-full text-xs font-medium hover:bg-ai-purple/20 transition-colors cursor-pointer"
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

