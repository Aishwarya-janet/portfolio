import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Movie Scene Summarizer",
      description: "AI-powered application that automatically transcribes video content using Whisper AI and generates scene-by-scene summaries with highlights.",
      techStack: ["React", "Python", "FastAPI", "MongoDB", "OpenAI Whisper", "Docker"],
      github: "https://github.com/arjunofficial-0907/movie-scene-summarizer",
      demo: "https://movie-summarizer.netlify.app",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      title: "Couples Relationship App",
      description: "Full-stack relationship management platform with authentication, shared todos, love notes, and interactive quizzes for couples.",
      techStack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Netlify", "Render"],
      github: "https://github.com/arjunofficial-0907/couples-app",
      demo: "https://couples-app.netlify.app",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      title: "Personal Portfolio",
      description: "Modern, responsive portfolio website built with React and Vite, featuring dark mode, animations, and contact form functionality.",
      techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "React Router"],
      github: "https://github.com/yourusername/portfolio",
      demo: "https://your-portfolio.netlify.app",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=250&fit=crop"
    },
    {
      id: 4,
      title: "E-Commerce Dashboard",
      description: "Admin dashboard for e-commerce management with real-time analytics, inventory tracking, and order management.",
      techStack: ["React", "Chart.js", "Tailwind CSS", "Redux Toolkit", "Node.js"],
      github: "https://github.com/yourusername/ecommerce-dashboard",
      demo: "https://ecommerce-dashboard.netlify.app",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop"
    },
    {
      id: 5,
      title: "Weather Forecast App",
      description: "Beautiful weather application with 7-day forecasts, location search, and interactive weather maps.",
      techStack: ["React", "OpenWeather API", "CSS3", "Geolocation API"],
      github: "https://github.com/yourusername/weather-app",
      demo: "https://weather-forecast-app.netlify.app",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=250&fit=crop"
    },
    {
      id: 6,
      title: "Task Management Tool",
      description: "Productivity app with drag-and-drop kanban boards, team collaboration, and deadline tracking features.",
      techStack: ["React", "DnD Kit", "Firebase", "Material-UI", "PWA"],
      github: "https://github.com/yourusername/task-manager",
      demo: "https://task-management-tool.netlify.app",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop"
    }
  ]

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in full-stack development, 
            machine learning integration, and modern web technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <Github size={18} />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
