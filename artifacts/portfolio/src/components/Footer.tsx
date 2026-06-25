import { SiGithub, SiInstagram } from "react-icons/si";
import { Linkedin } from "lucide-react";
import { VisitorCounter } from "./VisitorCounter";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#0a0a1a] border-t border-gray-200 dark:border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        <div className="flex gap-6 mb-8">
          <a 
            href="#" 
            className="p-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-full transition-all duration-300"
            aria-label="GitHub"
          >
            <SiGithub size={20} />
          </a>
          <a 
            href="#" 
            className="p-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-full transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a 
            href="#" 
            className="p-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-900/30 rounded-full transition-all duration-300"
            aria-label="Instagram"
          >
            <SiInstagram size={20} />
          </a>
        </div>

        <p className="text-gray-500 dark:text-gray-400 text-sm mb-2 text-center">
          Made with love and code
        </p>
        <p className="text-gray-500 dark:text-gray-500 text-xs text-center">
          © {currentYear} Kani Sri. All rights reserved.
        </p>

        <VisitorCounter />

      </div>
    </footer>
  );
}
