import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase, GraduationCap } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
id:1,
type:'work',
title:'Software Trainer',
company:'Apollo Computer Education',
location:'Chennai, India',
period:'2024 - 2025',

description:
'Delivered classroom and practical training in programming, full stack development and office tools. Trained students in C, C++, Java, Spring Boot, Python, Django, HTML, CSS, JavaScript, React, Node.js, MS SQL Server and Microsoft Office tools while supporting hands-on project guidance.',

skills:[
'C',
'C++',
'Java',
'Spring Boot',
'Python',
'Django',
'HTML',
'CSS',
'JavaScript',
'React',
'Node.js',
'MS SQL Server',
'MS Word',
'PowerPoint',
'Excel'
]
},
   {
  id: 2,
  type: 'work',
  title: 'Junior Software Engineer',
  company: 'Eagle-Tech IT Solutions',
  location: 'Chennai, India',
  period: '2022-2024',
  description: 'Developed scalable full-stack web applications using Java, Spring Boot, and React. Designed and implemented RESTful APIs with secure authentication and efficient database management using MySQL and MongoDB. Worked on microservices architecture, containerization using Docker, and deployed applications on AWS cloud platforms. Contributed to building high-performance, maintainable, and production-ready systems.',
  skills: ['Java', 'Spring Boot', 'Hibernate', 'React', 'REST API', 'MongoDB', 'MySQL', 'Microservices', 'Docker', 'AWS']
},
    {
  id: 3,
  type: 'education',
  title: 'Full Stack Developer Course',
  company: 'Eagle-Tech IT Solutions',
  location: 'Chennai, India',
  period: '2021 - 2022',
  description: 'Completed an intensive full-stack development training program focusing on modern web technologies. Gained hands-on experience in building responsive frontend applications and developing robust backend systems using Java and Spring Boot. Worked on real-time projects to strengthen practical knowledge and problem-solving skills.',
  skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Java', 'Hibernate', 'Spring', 'Spring Boot']
},
    {
  id: 4,
  type: 'education',
  title: 'MBA - Systems Management',
  company: 'University of Madras',
  location: 'Chennai, India',
  period: '2021 - 2023',
  description: 'Completed Master of Business Administration with specialization in Systems Management. Gained knowledge in information systems, project management, business analysis, and organizational processes. Developed strong analytical, leadership, and decision-making skills.',
  skills: ['Systems Management', 'Project Management', 'Business Analysis', 'Leadership', 'Communication']
},
{
  id: 5,
  type: 'education',
  title: 'B.Sc. Electronics and Communication Science',
  company: 'Justice Basheer Ahmed Sayeed College for Women',
  location: 'Chennai, India',
  period: '2017 - 2020',
  description: 'Completed undergraduate degree in Electronics and Communication Science with strong foundation in core subjects such as Microprocessor, Microcontroller, IoT, and Cell Phone Servicing. Gained practical knowledge in electronics, communication systems, and hardware troubleshooting along with basic programming concepts.',
  skills: ['Microprocessor', 'Microcontroller', 'IoT', 'Cell Phone Servicing', 'Electronics', 'Communication Systems', 'Problem Solving']
}
  ]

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
            My journey from non-IT background to full-stack development, showcasing continuous learning and practical application.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-gray-800 z-10">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse opacity-75"></div>
              </div>

              {/* Content card */}
              <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                <div className="bg-white dark:bg-gray-700 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${
                      experience.type === 'work' 
                        ? 'bg-blue-100 dark:bg-blue-900' 
                        : 'bg-green-100 dark:bg-green-900'
                    }`}>
                      {experience.type === 'work' ? (
                        <Briefcase className={`${
                          experience.type === 'work' 
                            ? 'text-blue-600 dark:text-blue-400' 
                            : 'text-green-600 dark:text-green-400'
                        }`} size={24} />
                      ) : (
                        <GraduationCap className="text-green-600 dark:text-green-400" size={24} />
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
  )
}

export default Experience
