import { motion } from "framer-motion";

const About = () => {
  const skills = [
    { name: "Java", level: 90 },
    { name: "Spring Boot", level: 88 },
    { name: "Hibernate / JPA", level: 85 },
    { name: "REST APIs & JWT", level: 88 },
    { name: "React & Vite", level: 85 },
    { name: "JavaScript (ES6)", level: 82 },
    { name: "MySQL / SQL", level: 85 },
    { name: "Bootstrap & Tailwind", level: 82 }
  ];

  const highlights = [
    { label: "Current Training", value: "Besant Technologies (Sep 2026 – Jan 2027)" },
    { label: "Recent Experience", value: "Software Trainer – Apollo Computer Education" },
    { label: "Flagship Project", value: "TrustBank (JWT, Multi-Currency, Virtual Cards)" },
    { label: "Education", value: "MBA (Systems Management) · B.Sc. (ECS)" }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg space-y-6 flex flex-col justify-center"
          >
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Aspiring Java Full Stack Developer with hands-on experience building and
              deploying full-stack web applications using Java, Spring Boot, Spring Security
              (JWT), React.js, and MySQL. Currently pursuing Java Full Stack Development
              training at Besant Technologies, Anna Nagar (Sep 2026 – Jan 2027).
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Built and deployed TrustBank, a full-stack banking web application featuring
              JWT authentication, multi-currency accounts (INR, USD, EUR, GBP, JPY), virtual
              card management, and cross-user transfers on Render.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg space-y-4"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              At a Glance
            </h3>
            {highlights.map((item) => (
              <div
                key={item.label}
                className="border-b border-gray-100 dark:border-gray-600 last:border-b-0 pb-3 last:pb-0"
              >
                <div className="text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                  {item.label}
                </div>
                <div className="text-gray-800 dark:text-gray-200 font-medium mt-0.5">
                  {item.value}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Skills & Technologies
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-700 rounded-lg p-4 shadow-lg text-center"
              >
                <div className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                  {skill.name}
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  />
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {skill.level}%
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;