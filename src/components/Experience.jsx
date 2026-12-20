import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase, GraduationCap } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      type: "work",
      title: "Software Development Trainer",
      company: "Apollo Computer Education",
      location: "Chennai, India",
      period: "Sep 2024 – Dec 2025",
      description:
        "Delivered theoretical and hands-on programming training in Core Java, J2EE, JSP, Python, C, C++, HTML, CSS, and JavaScript. Guided learners through debugging and practical coding exercises using IntelliJ IDEA, NetBeans, and Dev-C++.",
      skills: [
        "Core Java",
        "J2EE",
        "JSP",
        "Python",
        "C",
        "C++",
        "HTML5",
        "CSS3",
        "JavaScript"
      ]
    },
    {
      id: 2,
      type: "work",
      title: "Junior Software Trainee (Internship)",
      company: "Eagle-Tech IT Solutions",
      location: "Chennai, India",
      period: "Jul 2022 – Sep 2022",
      description:
        "Assisted in software development tasks and supported live technical training sessions. Gained practical exposure to real-time project workflows and client interactions.",
      skills: ["Software Development", "Team Collaboration", "Client Communication"]
    },
    {
      id: 3,
      type: "education",
      title: "Java Full Stack Development (Training)",
      company: "Besant Technologies, Anna Nagar",
      location: "Chennai, India",
      period: "Sep 2026 – Jan 2027 (In Progress)",
      description:
        "Completed HTML5, CSS3, JavaScript, React.js, and AWS (Foundational). In progress: Core & Advanced Java, Spring Boot, and DevOps.",
      skills: ["React.js", "JavaScript", "AWS (Foundational)", "Core Java", "Spring Boot"]
    },
    {
      id: 4,
      type: "education",
      title: "MBA – Systems Management",
      company: "University of Madras",
      location: "Chennai, India",
      period: "2021 – 2023",
      description:
        "Completed Master of Business Administration specializing in Systems Management.",
      skills: ["Systems Management", "Information Systems", "Analysis"]
    },
    {
      id: 5,
      type: "education",
      title: "B.Sc. – Electronics and Communication Science",
      company: "Justice Basheer Ahmed Sayeed College for Women",
      location: "Chennai, India",
      period: "2017 – 2020",
      description:
        "Completed undergraduate degree in Electronics and Communication Science.",
      skills: ["Electronics", "Embedded Systems", "IoT"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Experience & Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Training, internship experience, ongoing full-stack preparation, and academic
            background.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "flex-row-reverse" : ""
              }`}
            >
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-gray-800 z-10">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse opacity-75"></div>
              </div>

              <div className={`w-5/12 ${index % 2 === 0 ? "pr-8" : "pl-8"}`}>
                <div className="bg-white dark:bg-gray-700 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${
                        experience.type === "work"
                          ? "bg-blue-100 dark:bg-blue-900"
                          : "bg-green-100 dark:bg-green-900"
                      }`}
                    >
                      {experience.type === "work" ? (
                        <Briefcase
                          className="text-blue-600 dark:text-blue-400"
                          size={24}
                        />
                      ) : (
                        <GraduationCap
                          className="text-green-600 dark:text-green-400"
                          size={24}
                        />
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {experience.title}
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold">
                        {experience.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-1" />
                      {experience.period}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-1" />
                      {experience.location}
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {experience.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {experience.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;