import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Code, Palette, Github, Brain, Database, Globe } from 'lucide-react';

const Skills: React.FC = () => {
  const { language } = useLanguage();

  const skills = [
    { name: 'Python', level: 90, icon: Code, category: 'Programming', color: 'from-green-400 to-blue-500' },
    { name: 'HTML/CSS', level: 95, icon: Globe, category: 'Web Dev', color: 'from-orange-400 to-red-500' },
    { name: 'GitHub', level: 85, icon: Github, category: 'Version Control', color: 'from-gray-600 to-gray-800' },
    { name: 'Canva', level: 98, icon: Palette, category: 'Design', color: 'from-purple-400 to-pink-500' },
    { name: 'AI Tools', level: 92, icon: Brain, category: 'AI/ML', color: 'from-cyan-400 to-blue-500' },
    { name: 'Backend Dev', level: 80, icon: Database, category: 'Development', color: 'from-indigo-400 to-purple-500' }
  ];

  const content = {
    en: {
      title: "Skills & Expertise",
      subtitle: "Technologies I work with to build the future",
      alsoFamiliar: "Also Familiar With"
    },
    hi: {
      title: "कौशल और विशेषज्ञता",
      subtitle: "भविष्य बनाने के लिए जिन तकनीकों के साथ मैं काम करता हूँ",
      alsoFamiliar: "इनसे भी परिचित"
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent mb-6">
            {content[language].title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            {content[language].subtitle}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-amber-600 dark:from-cyan-400 dark:to-blue-400 mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50, rotateY: -90 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10, rotateY: 5 }}
              className="group relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-orange-200/50 dark:border-gray-700/50 overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
              
              {/* Skill Icon */}
              <div className="relative z-10">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${skill.color} rounded-xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <skill.icon className="w-8 h-8 text-white" />
                </div>

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                    {skill.category}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                      {language === 'en' ? 'Proficiency' : 'दक्षता'}
                    </span>
                    <span className="text-lg font-bold bg-gradient-to-r from-orange-600 to-amber-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
                      {skill.level}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full shadow-lg`}
                    />
                  </div>
                </div>

                {/* Skill Level Indicator */}
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
                      className={`w-2 h-2 rounded-full ${
                        i < Math.floor(skill.level / 20) 
                          ? `bg-gradient-to-r ${skill.color}` 
                          : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Floating Particles */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/50 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{
                      x: [0, Math.random() * 100 - 50],
                      y: [0, Math.random() * 100 - 50],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">
            {content[language].alsoFamiliar}
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['JavaScript', 'React', 'Node.js', 'MongoDB', 'Figma', 'VS Code', 'Linux', 'Docker'].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-6 py-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium border border-orange-200/50 dark:border-gray-700/50 hover:border-orange-300 dark:hover:border-cyan-400 hover:shadow-lg transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;