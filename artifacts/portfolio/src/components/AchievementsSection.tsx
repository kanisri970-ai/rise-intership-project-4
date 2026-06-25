import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Star, BookOpen } from "lucide-react";

export function AchievementsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const academicAchievements = [
    { title: "Department topper in Web Technologies course", year: "2024" },
    { title: "Participated in National Level Hackathon (TechFest)", year: "2024" },
    { title: "Active member of college Coding Club", year: "2022-Present" },
    { title: "Completed 100 Days of Code challenge", year: "2023" }
  ];

  const courses = [
    "Full Stack Web Development Bootcamp",
    "Data Structures and Algorithms",
    "UI/UX Design Fundamentals",
    "Database Management Systems",
    "Cloud Computing Basics"
  ];

  return (
    <section id="achievements" className="py-24 relative bg-gray-50/50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white inline-block relative"
          >
            Achievements & Recognitions
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-primary rounded-full"></div>
          </motion.h2>
        </div>

        <motion.div 
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Academic Achievements */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="text-yellow-500 w-8 h-8" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Highlights</h3>
            </div>
            
            <div className="space-y-4">
              {academicAchievements.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 p-4 glass-card rounded-xl hover:-translate-y-1 transition-transform"
                >
                  <div className="mt-1 flex-shrink-0">
                    <Star className="text-blue-500 w-5 h-5" fill="currentColor" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{item.year}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="text-purple-500 w-8 h-8" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Additional Courses</h3>
            </div>
            
            <div className="flex flex-col gap-3">
              {courses.map((course, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative flex items-center p-4 glass-card rounded-xl border-l-4 border-l-purple-500 hover:border-l-blue-500 transition-colors"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-r-xl"></div>
                  <span className="relative z-10 font-medium text-gray-800 dark:text-gray-200">
                    {course}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
