import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

export function CertificationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certs = [
    {
      name: "Responsive Web Design",
      issuer: "freeCodeCamp",
      year: "2024",
      link: "#"
    },
    {
      name: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      year: "2024",
      link: "#"
    },
    {
      name: "Python for Everybody",
      issuer: "Coursera / Univ of Michigan",
      year: "2023",
      link: "#"
    },
    {
      name: "Git and GitHub Essentials",
      issuer: "LinkedIn Learning",
      year: "2024",
      link: "#"
    },
    {
      name: "Introduction to Web Development",
      issuer: "IBM / Coursera",
      year: "2023",
      link: "#"
    }
  ];

  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white inline-block relative"
          >
            Certifications
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-primary rounded-full"></div>
          </motion.h2>
        </div>

        <motion.div 
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-[1px] rounded-2xl overflow-hidden"
            >
              {/* Animated gradient border on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 bg-[length:200%_auto] animate-[gradient_2s_linear_infinite] transition-opacity duration-300"></div>
              
              <div className="relative h-full bg-white dark:bg-[#0f0f23] rounded-2xl p-6 flex flex-col items-center text-center space-y-4 z-10 glass-card">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-full text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                  <Award size={32} />
                </div>
                
                <div className="flex-1 space-y-2">
                  <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {cert.year}
                  </p>
                </div>
                
                <a 
                  href={cert.link}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                >
                  View Certificate <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
