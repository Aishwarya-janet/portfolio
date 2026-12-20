import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "TrustBank – Full-Stack Banking Web Application",
      subtitle: "Personal Project",
      description:
        "Built and deployed a full-stack banking web application using React.js and Spring Boot with stateless JWT authentication, multi-currency accounts (INR, USD, EUR, GBP, JPY), currency conversion, cross-user transfers with 1% fee calculation, transaction history, and virtual card management (generation, funding, PIN updates, blocking, masking, and duplicate-account validations) on Render.",
      techStack: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "JWT",
        "Spring Data JPA",
        "Hibernate",
        "MySQL",
        "React.js",
        "Vite",
        "Tailwind CSS",
        "REST APIs"
      ],
      frontendRepo: "https://github.com/Aishwarya-janet",
      backendRepo: "https://github.com/Aishwarya-janet",
      demo: "https://bank-frontend-emn5.onrender.com",
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900"
    },
    {
      id: 2,
      title: "Measuring Distance Using Ultrasonic Sensor with NodeMCU ESP8266",
      subtitle: "Academic Project · Jan 2020 – Apr 2020",
      description:
        "Developed an IoT prototype distance measurement system using an HC-SR04 ultrasonic sensor and NodeMCU ESP8266 with real-time monitoring on a mobile interface via HC-05 Bluetooth, serial monitor output, and LED proximity indicators.",
      techStack: [
        "NodeMCU ESP8266",
        "HC-SR04 Ultrasonic Sensor",
        "HC-05 Bluetooth Module"
      ],
      frontendRepo: null,
      backendRepo: null,
      demo: null,
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Projects
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-blue-600 to-purple-600"></div>
          <p className="mt-5 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Full-stack banking deployment and embedded IoT prototype work from my
            resume.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-12">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="
              bg-gray-50 dark:bg-gray-800
              rounded-3xl
              overflow-hidden
              shadow-2xl
              hover:-translate-y-2
              transition
              "
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[320px] object-cover"
              />

              <div className="p-8 md:p-10">
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">
                  {project.subtitle}
                </p>

                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="text-base md:text-lg leading-relaxed text-gray-600 dark:text-gray-300 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="
                      px-3 py-1.5
                      rounded-full
                      text-sm
                      font-medium
                      bg-blue-100 text-blue-800
                      dark:bg-blue-900/50 dark:text-blue-200
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.demo || project.frontendRepo) && (
                  <div className="flex flex-wrap gap-6 text-base font-medium text-gray-800 dark:text-gray-200">
                    {project.frontendRepo && (
                      <a
                        href={project.frontendRepo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 hover:text-blue-600"
                      >
                        <Github size={20} />
                        Frontend Code
                      </a>
                    )}

                    {project.backendRepo && (
                      <a
                        href={project.backendRepo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 hover:text-blue-600"
                      >
                        <Github size={20} />
                        Backend Code
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 hover:text-purple-600"
                      >
                        <ExternalLink size={20} />
                        Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;