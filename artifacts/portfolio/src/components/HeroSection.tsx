import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, ChevronDown } from "lucide-react";

export function HeroSection() {
  const titles = ["Web Developer", "Problem Solver", "Tech Enthusiast", "Open Source Contributor"];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] mix-blend-screen animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] mix-blend-screen animate-pulse delay-1000" />
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] mix-blend-screen animate-pulse delay-2000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <motion.div 
            className="flex-1 text-center lg:text-left space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <h2 className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-400">
                Hello, I'm
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold font-serif text-gray-900 dark:text-white tracking-tight">
                Kani Sri
              </h1>
              <h3 className="text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300">
                B.Tech IT Student & <span className="text-gradient">Aspiring Web Developer</span>
              </h3>
              
              <div className="h-8 md:h-10">
                <motion.div
                  key={currentTitleIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-lg md:text-xl font-mono text-blue-600 dark:text-blue-400"
                >
                  &gt; {titles[currentTitleIndex]}_
                </motion.div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a 
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "#contact")}
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-primary text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
                data-testid="button-contact-me"
              >
                <Mail size={18} />
                Contact Me
              </a>
              <a 
                href="#"
                onClick={(e) => { e.preventDefault(); alert('Resume download would trigger here.'); }}
                className="w-full sm:w-auto px-8 py-3 rounded-full border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:border-blue-500 hover:text-blue-500 dark:hover:border-blue-400 dark:hover:text-blue-400 transition-all flex items-center justify-center gap-2"
                data-testid="button-download-resume"
              >
                <Download size={18} />
                Download Resume
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 animate-spin-slow opacity-80 blur-md"></div>
              <div className="absolute inset-2 rounded-full bg-white dark:bg-[#0a0a1a] flex items-center justify-center z-10 border border-gray-200 dark:border-gray-800">
                <span className="text-7xl font-bold font-serif text-gradient">KS</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <a href="#about" onClick={(e) => handleSmoothScroll(e, "#about")} className="text-gray-400 hover:text-blue-500 transition-colors">
          <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
}
