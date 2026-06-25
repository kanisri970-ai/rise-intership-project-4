import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar, Building, ChevronRight } from "lucide-react";

export function InternshipSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const internships = [
    {
      role: "Web Development Intern",
      company: "TechSpark Solutions",
      location: "Remote",
      duration: "June 2024 - August 2024 (2 months)",
      description: "Developed and maintained responsive web pages using HTML, CSS, and JavaScript. Collaborated with the design team to implement UI components and improve user experience.",
      skills: ["HTML5", "CSS3", "JavaScript", "Git", "Team Collaboration"]
    },
    {
      role: "Python Programming Intern",
      company: "CodeCraft Academy",
      location: "Online",
      duration: "December 2023 - January 2024 (1 month)",
      description: "Completed an intensive Python programming internship focused on data structures, algorithms, and basic automation scripts. Delivered 3 mini-projects.",
      skills: ["Python", "Data Structures", "Algorithms", "Automation"]
    }
  ];

  return (
    <section id="internships" className="py-24 relative bg-gray-50/50 dark:bg-black/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white inline-block relative"
          >
            Internship Experience
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-primary rounded-full"></div>
          </motion.h2>
        </div>

        <div ref={ref} className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-purple-500 before:to-transparent">
          {internships.map((internship, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#0a0a1a] bg-blue-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 -translate-x-1/2">
                <Briefcase size={16} />
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] ml-14 md:ml-0 glass-card p-6 rounded-2xl hover:shadow-xl hover:border-blue-500/30 transition-all duration-300">
                <div className="flex flex-col space-y-2 mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white text-gradient">{internship.role}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1"><Building size={14}/> {internship.company} ({internship.location})</span>
                    <span className="flex items-center gap-1"><Calendar size={14}/> {internship.duration}</span>
                  </div>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                  {internship.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {internship.skills.map((skill, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded border border-blue-200 dark:border-blue-800">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
