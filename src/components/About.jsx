import { motion } from "framer-motion";
import profileImg from "../assets/myphoto.jpg.png";

const About = () => {

const skills = [
{ name:"Java", level:90 },
{ name:"Spring Boot", level:88 },
{ name:"Hibernate", level:85 },
{ name:"REST API", level:88 },
{ name:"React", level:85 },
{ name:"JavaScript", level:82 },
{ name:"MySQL", level:85 },
{ name:"MongoDB", level:80 }
];

return(

<section
id="about"
className="py-20 bg-gray-50 dark:bg-gray-800"
>

<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

<motion.div
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.8}}
viewport={{once:true}}
className="text-center mb-16"
>

<h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
About Me
</h2>

<div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>

</motion.div>



<div className="grid md:grid-cols-2 gap-12 items-center">

<motion.div
initial={{opacity:0,x:-30}}
whileInView={{opacity:1,x:0}}
transition={{duration:0.8}}
viewport={{once:true}}
>

<div className="relative">

<div className="w-80 h-80 mx-auto relative">

<div className="
absolute inset-0
bg-gradient-to-r
from-blue-600 to-purple-600
rounded-full blur-3xl opacity-20
"></div>

<img
src={profileImg}
alt="Aishwarya"
className="
relative z-10
w-full h-full
object-cover
rounded-full
border-4 border-white
dark:border-gray-700
shadow-xl
"
/>

</div>

</div>

</motion.div>



<motion.div
initial={{opacity:0,x:30}}
whileInView={{opacity:1,x:0}}
transition={{duration:0.8}}
viewport={{once:true}}
className="space-y-6"
>

<p className="
text-lg
text-gray-600 dark:text-gray-300
leading-relaxed
">
Java Full Stack Developer focused on building secure,
scalable applications using Spring Boot, React and MySQL.
I enjoy building real-world products from backend APIs
to polished frontend interfaces.
</p>

<p className="
text-lg
text-gray-600 dark:text-gray-300
leading-relaxed
">
Recent work includes a Paytm Clone Banking MVP featuring
wallet management, UPI-style transfers, QR payments and
transaction PIN security.
</p>

</motion.div>

</div>



<motion.div
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.8}}
viewport={{once:true}}
className="mt-20"
>

<h3 className="
text-2xl font-bold text-center mb-12
text-gray-900 dark:text-white
">
Skills & Technologies
</h3>

<div className="
grid grid-cols-2 md:grid-cols-4 gap-6
">

{skills.map((skill,index)=>(

<motion.div
key={index}
initial={{opacity:0,y:20}}
whileInView={{opacity:1,y:0}}
transition={{
duration:0.5,
delay:index*0.1
}}
viewport={{once:true}}

className="
bg-white dark:bg-gray-700
rounded-lg
p-4
shadow-lg
text-center
"
>

<div className="text-lg font-semibold mb-2">
{skill.name}
</div>

<div className="
w-full bg-gray-200
dark:bg-gray-600
rounded-full h-2
">

<motion.div
className="
bg-gradient-to-r
from-blue-600 to-purple-600
h-2 rounded-full
"
initial={{width:0}}
whileInView={{
width:`${skill.level}%`
}}
transition={{
duration:1,
delay:index*0.1
}}
viewport={{once:true}}
/>

</div>

<div className="
text-sm text-gray-500
dark:text-gray-400 mt-1
">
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
