import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Github, Linkedin, Instagram, Mail, Heart, Sun, Moon, Globe, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const content = {
    en: {
      copyright: "© 2025 Arush Gupta. All Rights Reserved.",
      madeWith: "Made with",
      and: "and",
      coffee: "lots of coffee",
      quickLinks: "Quick Links",
      connect: "Connect",
      description: "Building the future with AI, one line of code at a time. Passionate about creating solutions that make a difference."
    },
    hi: {
      copyright: "© 2025 अरुष गुप्ता। सभी अधिकार सुरक्षित।",
      madeWith: "बनाया गया",
      and: "और",
      coffee: "बहुत सारी कॉफी के साथ",
      quickLinks: "त्वरित लिंक",
      connect: "जुड़ें",
      description: "AI के साथ भविष्य का निर्माण, एक समय में एक कोड लाइन। ऐसे समाधान बनाने के बारे में भावुक जो बदलाव लाते हैं।"
    }
  };

  const quickLinks = {
    en: ['Home', 'About', 'Skills', 'Projects', 'Vision', 'Timeline', 'Tech Stack', 'Contact'],
    hi: ['होम', 'बारे में', 'कौशल', 'प्रोजेक्ट्स', 'दृष्टि', 'समयरेखा', 'तकनीक', 'संपर्क']
  };

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/arushgupta',
      color: 'hover:text-gray-700 dark:hover:text-gray-300',
      bgColor: 'from-gray-600 to-gray-800'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://linkedin.com/in/arush-gupta-tech-leader',
      color: 'hover:text-blue-600',
      bgColor: 'from-blue-500 to-blue-700'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://instagram.com/arush_learner',
      color: 'hover:text-pink-600',
      bgColor: 'from-pink-500 to-purple-600'
    },
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:arushg.official@gmail.com',
      color: 'hover:text-purple-600 dark:hover:text-cyan-400',
      bgColor: 'from-purple-500 to-pink-600'
    }
  ];

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section.toLowerCase().replace(/\s+/g, '-'));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-black to-purple-900 dark:from-black dark:via-gray-900 dark:to-cyan-900 border-t border-gray-800 dark:border-gray-700 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.h3
                whileHover={{ scale: 1.05 }}
                className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent mb-6"
              >
                Arush Gupta
              </motion.h3>
              <p className="text-gray-300 dark:text-gray-400 mb-8 max-w-md leading-relaxed">
                {content[language].description}
              </p>

              {/* Made with love */}
              <div className="flex items-center space-x-2 text-sm text-gray-400 dark:text-gray-500 mb-8">
                <span>{content[language].madeWith}</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Heart className="w-4 h-4 text-red-500" />
                </motion.div>
                <span>{content[language].and}</span>
                <span>{content[language].coffee}</span>
                <motion.span
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-lg"
                >
                  ☕
                </motion.span>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-white/5 dark:bg-black/20 backdrop-blur-lg rounded-xl p-6 border border-gray-700 dark:border-gray-600">
                <h4 className="text-lg font-semibold text-white dark:text-cyan-400 mb-3">
                  {language === 'en' ? 'Stay Updated' : 'अपडेट रहें'}
                </h4>
                <p className="text-gray-300 dark:text-gray-400 text-sm mb-4">
                  {language === 'en' 
                    ? 'Get notified about my latest projects and tech insights'
                    : 'मेरे नवीनतम प्रोजेक्ट्स और तकनीकी अंतर्दृष्टि के बारे में सूचित रहें'
                  }
                </p>
                <div className="flex space-x-2">
                  <input
                    type="email"
                    placeholder={language === 'en' ? 'Enter your email' : 'अपना ईमेल दर्ज करें'}
                    className="flex-1 px-4 py-2 bg-white/10 dark:bg-black/30 border border-gray-600 dark:border-gray-500 rounded-lg text-white dark:text-gray-300 placeholder-gray-400 focus:outline-none focus:border-purple-400 dark:focus:border-cyan-400 transition-colors duration-200"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 dark:from-cyan-400 dark:to-blue-400 text-white dark:text-black rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                  >
                    {language === 'en' ? 'Subscribe' : 'सब्सक्राइब'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white dark:text-cyan-400 mb-6">
                {content[language].quickLinks}
              </h4>
              <ul className="space-y-3">
                {quickLinks[language].map((link, index) => (
                  <li key={link}>
                    <motion.button
                      whileHover={{ x: 5, color: '#a855f7' }}
                      onClick={() => scrollToSection(quickLinks.en[index])}
                      className="text-gray-300 dark:text-gray-400 hover:text-purple-400 dark:hover:text-cyan-400 transition-all duration-200 text-left"
                    >
                      {link}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Connect & Controls */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white dark:text-cyan-400 mb-6">
                {content[language].connect}
              </h4>
              
              {/* Social Links */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className={`group relative p-3 bg-gradient-to-r ${social.bgColor} rounded-lg text-white hover:shadow-xl transition-all duration-300 text-center overflow-hidden`}
                  >
                    <social.icon size={20} className="mx-auto mb-1" />
                    <p className="text-xs font-medium">{social.name}</p>
                    
                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.a>
                ))}
              </div>

              {/* Theme & Language Controls */}
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleTheme}
                  className="flex items-center space-x-3 w-full px-4 py-3 bg-white/10 dark:bg-black/20 rounded-lg text-gray-300 dark:text-gray-400 hover:text-purple-400 dark:hover:text-cyan-400 hover:bg-white/15 dark:hover:bg-black/25 transition-all duration-300"
                >
                  <motion.div
                    animate={{ rotate: theme === 'light' ? 0 : 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                  </motion.div>
                  <span className="text-sm font-medium">
                    {theme === 'light' 
                      ? (language === 'en' ? 'Dark Mode' : 'डार्क मोड') 
                      : (language === 'en' ? 'Light Mode' : 'लाइट मोड')
                    }
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleLanguage}
                  className="flex items-center space-x-3 w-full px-4 py-3 bg-white/10 dark:bg-black/20 rounded-lg text-gray-300 dark:text-gray-400 hover:text-purple-400 dark:hover:text-cyan-400 hover:bg-white/15 dark:hover:bg-black/25 transition-all duration-300"
                >
                  <Globe size={18} />
                  <span className="text-sm font-medium">
                    {language === 'en' ? 'हिंदी' : 'English'}
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToTop}
                  className="flex items-center space-x-3 w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 dark:from-cyan-400 dark:to-blue-400 rounded-lg text-white dark:text-black hover:shadow-lg transition-all duration-300"
                >
                  <ArrowUp size={18} />
                  <span className="text-sm font-medium">
                    {language === 'en' ? 'Back to Top' : 'शीर्ष पर वापस'}
                  </span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 dark:border-gray-600 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 dark:text-gray-500 text-sm text-center md:text-left">
              {content[language].copyright}
            </p>
            
            {/* Fun Status */}
            <div className="flex items-center space-x-3">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-3 h-3 bg-green-400 rounded-full"
              />
              <span className="text-gray-400 dark:text-gray-500 text-sm">
                {language === 'en' ? 'Currently building the future' : 'फिलहाल भविष्य का निर्माण कर रहा हूँ'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;