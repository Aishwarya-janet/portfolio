import { motion } from "framer-motion";
import { ChevronDown, Github, Mail } from "lucide-react";

const Hero = () => {

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior:"smooth"
    });
  };

  return (
    <section
      id="home"
      className="
      min-h-screen
      flex items-center justify-center
      relative overflow-hidden
      bg-gradient-to-br
      from-indigo-50 via-white to-purple-100
      dark:from-gray-900 dark:via-gray-800 dark:to-black
      "
    >

      {/* Background glow */}
      <div className="absolute w-96 h-96 bg-blue-500/20 blur-3xl rounded-full -top-20 -left-20"></div>
      <div className="absolute w-96 h-96 bg-purple-500/20 blur-3xl rounded-full bottom-0 right-0"></div>

      <div className="max-w-5xl mx-auto px-6 text-center z-10">

        <motion.div
          initial={{opacity:0,y:40}}
          animate={{opacity:1,y:0}}
          transition={{duration:0.8}}
        >

          {/* Badge */}
          <motion.div
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{delay:.2}}
            className="
            inline-block
            px-5 py-2
            rounded-full
            bg-white shadow-md
            text-indigo-600 font-medium
            mb-6
            "
          >
            Available for Freelance Projects 🚀
          </motion.div>

          <motion.h1
            initial={{opacity:0,y:20}}
            animate={{opacity:1,y:0}}
            transition={{delay:.3}}
            className="
            text-5xl md:text-7xl
            font-extrabold
            mb-5
            bg-gradient-to-r
            from-blue-600
            to-purple-600
            bg-clip-text
            text-transparent
            "
          >
            Aishwarya I
          </motion.h1>

          <motion.h2
            initial={{opacity:0,y:20}}
            animate={{opacity:1,y:0}}
            transition={{delay:.5}}
            className="
            text-2xl md:text-3xl
            font-semibold
            text-gray-700 dark:text-gray-300
            mb-6
            "
          >
            Java Full Stack Developer
          </motion.h2>

          <motion.p
            initial={{opacity:0,y:20}}
            animate={{opacity:1,y:0}}
            transition={{delay:.7}}
            className="
            text-lg md:text-xl
            text-gray-600 dark:text-gray-400
            max-w-3xl mx-auto
            leading-relaxed
            mb-10
            "
          >
            I build secure and scalable web applications using
            Spring Boot, React, REST APIs and MySQL.
            Focused on backend-heavy freelance solutions,
            business dashboards and custom client projects.
          </motion.p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">

            <motion.button
              onClick={scrollToAbout}
              whileHover={{scale:1.05}}
              whileTap={{scale:.95}}
              className="
              bg-gradient-to-r
              from-blue-600 to-purple-600
              text-white
              px-8 py-4
              rounded-full
              font-semibold
              shadow-xl
              "
            >
              View Portfolio
            </motion.button>

            <a
              href="https://github.com/Aishwarya-janet"
              target="_blank"
              rel="noreferrer"
              className="
              px-8 py-4
              rounded-full
              border
              font-semibold
              flex items-center gap-2
              hover:shadow-lg
              "
            >
              <Github size={18}/>
              GitHub
            </a>

            <a
              href="mailto:aish7355@gmail.com"
              className="
              px-8 py-4
              rounded-full
              border
              font-semibold
              flex items-center gap-2
              hover:shadow-lg
              "
            >
              <Mail size={18}/>
              Hire Me
            </a>

          </div>

        </motion.div>

      </div>

      <motion.button
        onClick={scrollToAbout}
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{delay:1.2}}
        className="
        absolute bottom-8
        left-1/2 -translate-x-1/2
        animate-bounce
        "
      >
        <ChevronDown size={34}/>
      </motion.button>

    </section>
  );
};

export default Hero;