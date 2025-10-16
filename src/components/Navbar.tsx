import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Globe, Bot } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = {
    en: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
      { name: 'Skills', path: '/skills' },
      { name: 'Projects', path: '/projects' },
      { name: 'Blog', path: '/blog' },
      { name: 'Contact', path: '/contact' }
    ],
    hi: [
      { name: 'होम', path: '/' },
      { name: 'बारे में', path: '/about' },
      { name: 'कौशल', path: '/skills' },
      { name: 'प्रोजेक्ट्स', path: '/projects' },
      { name: 'ब्लॉग', path: '/blog' },
      { name: 'संपर्क', path: '/contact' }
    ]
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-black/80 border-b border-orange-200/50 dark:border-cyan-400/20 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent"
            >
              Arush Gupta
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {navItems[language].map((item, index) => (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    <span className={`relative z-10 ${
                      isActive(item.path)
                        ? 'text-orange-600 dark:text-cyan-400'
                        : 'text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-cyan-400'
                    }`}>
                      {item.name}
                    </span>
                    
                    {/* Active indicator */}
                    {isActive(item.path) && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-orange-100 dark:bg-cyan-400/10 rounded-lg"
                        initial={false}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    
                    {/* Hover effect */}
                    <motion.div
                      className="absolute inset-0 bg-orange-50 dark:bg-cyan-400/5 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-200"
                    />
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Theme and Language Toggle */}
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-orange-100 dark:bg-gray-800 text-orange-600 dark:text-cyan-400 hover:bg-orange-200 dark:hover:bg-gray-700 transition-all duration-300"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleLanguage}
              className="p-2 rounded-lg bg-orange-100 dark:bg-gray-800 text-orange-600 dark:text-cyan-400 hover:bg-orange-200 dark:hover:bg-gray-700 transition-all duration-300 flex items-center space-x-1"
            >
              <Globe size={16} />
              <span className="text-sm font-medium">{language === 'en' ? 'हि' : 'EN'}</span>
            </motion.button>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg bg-orange-100 dark:bg-gray-800 text-orange-600 dark:text-cyan-400 hover:bg-orange-200 dark:hover:bg-gray-700 transition-all duration-300"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/90 dark:bg-black/90 backdrop-blur-lg border-t border-orange-200/50 dark:border-cyan-400/20">
              {navItems[language].map((item, index) => (
                <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)}>
                  <motion.div
                    whileHover={{ x: 10 }}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ${
                      isActive(item.path)
                        ? 'bg-orange-100 dark:bg-cyan-400/10 text-orange-600 dark:text-cyan-400'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-cyan-400/5 hover:text-orange-600 dark:hover:text-cyan-400'
                    }`}
                  >
                    {item.name}
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;