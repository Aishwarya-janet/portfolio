import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const Projects = () => {

const projects = [

{
id:1,
title:"Paytm Clone Banking MVP",
description:
"Production-style digital wallet platform with authentication, wallet balance, add money, UPI-style transfers, QR Pay, transaction PIN verification, transaction history and receiver lookup. Built as a fintech MVP using React and Spring Boot.",
techStack:[
"React",
"Spring Boot",
"MySQL",
"JWT",
"Tailwind CSS",
"REST API"
],
github:"https://github.com/Aishwarya-janet/Paytm-clone",
demo:"https://paytm-clone-dusky.vercel.app",
image:
"https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900"
}

];

return(

<section
id="projects"
className="py-24 bg-white dark:bg-gray-900"
>

<div className="max-w-6xl mx-auto px-6">

<motion.div
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{duration:.8}}
viewport={{once:true}}
className="text-center mb-16"
>

<h2 className="
text-4xl md:text-5xl
font-bold mb-4
text-gray-900 dark:text-white
">
Featured Project
</h2>

<div className="
w-24 h-1 mx-auto
bg-gradient-to-r
from-blue-600 to-purple-600">
</div>

<p className="
mt-5
text-lg
text-gray-600 dark:text-gray-300
max-w-2xl mx-auto">
Premium full-stack fintech project built for
portfolio and freelance client demonstrations.
</p>

</motion.div>



<div className="max-w-4xl mx-auto">

{projects.map((project)=>(

<motion.div
key={project.id}
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:.8}}
viewport={{once:true}}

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
className="
w-full
h-[360px]
object-cover"
/>

<div className="p-10">

<h3 className="
text-3xl
font-bold mb-5
text-gray-900 dark:text-white
">
{project.title}
</h3>

<p className="
text-lg
leading-relaxed
text-gray-600 dark:text-gray-300
mb-8
">
{project.description}
</p>


<div className="
flex flex-wrap gap-3 mb-8
">

{project.techStack.map((tech)=>(

<span
key={tech}
className="
px-4 py-2
rounded-full
text-sm
font-medium
bg-blue-100
text-blue-800
"
>
{tech}
</span>

))}

</div>


<div className="
flex gap-8
text-lg font-medium
">

<a
href={project.github}
target="_blank"
rel="noreferrer"
className="
flex items-center gap-2
hover:text-blue-600
"
>
<Github size={20}/>
View Code
</a>


<a
href={project.demo}
target="_blank"
rel="noreferrer"
className="
flex items-center gap-2
hover:text-purple-600
"
>
<ExternalLink size={20}/>
Live Demo
</a>

</div>

</div>

</motion.div>

))}

</div>

</div>

</section>

);

};

export default Projects;