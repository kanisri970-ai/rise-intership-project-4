import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Target, Code, Award, Briefcase, Calendar } from "lucide-react";

function AnimatedCounter({ value, label }: { value: number; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex flex-col items-center p-4 glass-card rounded-2xl">
      <span className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
        {count}+
      </span>
      <span className="text-sm font-medium text-gray-600 dark:text-gray-400 text-center">
        {label}
      </span>
    </div>
  );
}

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative">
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
              About Me
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-primary rounded-full"></div>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I am Kani Sri, a passionate B.Tech IT student dedicated to building impactful digital solutions. I combine technical expertise with creative problem-solving to craft modern web applications.
              </p>
              
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <div className="flex items-center gap-3 text-xl font-bold text-gray-900 dark:text-white mb-4">
                  <Target className="text-blue-500" />
                  Career Objective
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  To leverage my technical skills in web development and programming to contribute to innovative projects while continuously growing as a developer and technologist.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <AnimatedCounter value={3} label="Projects" />
                <AnimatedCounter value={2} label="Internships" />
                <AnimatedCounter value={5} label="Certifications" />
                <AnimatedCounter value={1} label="Year Coding" />
              </div>
            </div>

            <div className="space-y-6">
              <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
                
                <div className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  <GraduationCap className="text-purple-500 w-8 h-8" />
                  Education
                </div>
                
                <div className="space-y-6 relative z-10">
                  <div className="border-l-2 border-blue-500/30 pl-4 space-y-2">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">B.Tech in Information Technology</h3>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <Briefcase size={16} />
                      <span>Anna University affiliated college</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <Calendar size={16} />
                      <span>2022 - 2026</span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 rounded-full font-medium text-sm mt-2">
                      <Award size={14} />
                      CGPA: 8.5/10
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
