import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SiHtml5, SiJavascript, SiPython, SiReact, SiGithub, SiTailwindcss, SiBootstrap, SiFigma, SiMysql } from "react-icons/si";
import { Code2, Palette } from "lucide-react";

interface SkillBarProps {
  name: string;
  percentage: number;
  icon: React.ReactNode;
  delay: number;
}

function SkillBar({ name, percentage, icon, delay }: SkillBarProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center text-sm font-medium text-gray-700 dark:text-gray-300">
        <div className="flex items-center gap-2">
          <span className="text-blue-500 dark:text-blue-400">{icon}</span>
          <span>{name}</span>
        </div>
        <span>{percentage}%</span>
      </div>
      <div className="h-2.5 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full bg-gradient-primary rounded-full relative"
        >
          <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
        </motion.div>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const coreSkills = [
    { name: "HTML", percentage: 90, icon: <SiHtml5 size={18} /> },
    { name: "CSS", percentage: 85, icon: <Palette size={18} /> },
    { name: "JavaScript", percentage: 75, icon: <SiJavascript size={18} /> },
    { name: "Python", percentage: 70, icon: <SiPython size={18} /> },
    { name: "Git & GitHub", percentage: 80, icon: <SiGithub size={18} /> },
    { name: "React", percentage: 65, icon: <SiReact size={18} /> },
  ];

  const toolsAndTech = [
    { name: "VS Code", icon: <Code2 size={16} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={16} /> },
    { name: "Bootstrap", icon: <SiBootstrap size={16} /> },
    { name: "Figma", icon: <SiFigma size={16} /> },
    { name: "MySQL", icon: <SiMysql size={16} /> },
  ];

  return (
    <section id="skills" className="py-24 relative bg-gray-50/50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="space-y-16"
        >
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white inline-block relative">
              Technical Skills
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-primary rounded-full"></div>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="glass-card p-8 rounded-2xl space-y-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Core Proficiencies</h3>
              <div className="space-y-6">
                {coreSkills.map((skill, index) => (
                  <SkillBar 
                    key={skill.name}
                    name={skill.name}
                    percentage={skill.percentage}
                    icon={skill.icon}
                    delay={0.1 * index}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div className="glass-card p-8 rounded-2xl h-full">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Tools & Technologies</h3>
                <div className="flex flex-wrap gap-3">
                  {toolsAndTech.map((tool, index) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm"
                    >
                      {tool.icon}
                      {tool.name}
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-12 p-6 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-100 dark:border-blue-800/30">
                  <p className="text-gray-700 dark:text-gray-300 italic text-center font-medium">
                    "Continuously learning and adapting to new technologies to build better experiences."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
