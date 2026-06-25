import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github, Code, CheckSquare, Rocket } from "lucide-react";

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio website built with modern web technologies showcasing skills and projects with smooth animations.",
      tech: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
      icon: <Code className="w-12 h-12 text-white" />,
      gradient: "from-blue-500 to-cyan-400",
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "Daily Habit Tracker",
      description: "A web application to track daily habits and goals with streak counting, progress visualization, and local storage persistence.",
      tech: ["JavaScript", "LocalStorage", "CSS Grid"],
      icon: <CheckSquare className="w-12 h-12 text-white" />,
      gradient: "from-purple-500 to-pink-500",
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "Marketing Landing Page",
      description: "A high-converting marketing landing page for a fictional SaaS product with animations, CTA sections, and responsive design.",
      tech: ["HTML", "CSS", "Bootstrap", "AOS"],
      icon: <Rocket className="w-12 h-12 text-white" />,
      gradient: "from-orange-500 to-red-500",
      demoLink: "#",
      githubLink: "#"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white inline-block relative"
          >
            Featured Projects
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-primary rounded-full"></div>
          </motion.h2>
        </div>

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 dark:to-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {project.icon}
                </motion.div>
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 pt-4 mt-auto">
                  <a href={project.demoLink} className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a href={project.githubLink} className="flex items-center justify-center p-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors text-gray-700 dark:text-gray-300">
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
