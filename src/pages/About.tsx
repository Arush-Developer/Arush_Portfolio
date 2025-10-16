import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Code, Zap, Target, Award, MapPin, Calendar, GraduationCap, Briefcase } from 'lucide-react';

const About: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: "About Me",
      subtitle: "Passionate about building the future with technology",
      bio: "I'm Arush Gupta, a Class 12 PCM student preparing for IIT JEE from PW Vidyapeeth. As a backend developer and AI/ML enthusiast, I'm currently interning at Scaler School of Technology. I build real-world intelligent systems with Python, HTML, CSS, and AI tools. I aim to lead the future of tech through innovation, responsibility, and bold ideas.",
      currentFocus: "Current Focus",
      focusDescription: "Building AI-powered applications while preparing for JEE and interning at Scaler School of Technology"
    },
    hi: {
      title: "मेरे बारे में",
      subtitle: "तकनीक के साथ भविष्य बनाने का जुनून",
      bio: "मैं अरुष गुप्ता हूँ, कक्षा 12 PCM का छात्र जो PW विद्यापीठ से IIT JEE की तैयारी कर रहा हूँ। एक बैकएंड डेवलपर और AI/ML उत्साही के रूप में, मैं वर्तमान में Scaler School of Technology में इंटर्नशिप कर रहा हूँ। मैं Python, HTML, CSS और AI टूल्स के साथ वास्तविक दुनिया के बुद्धिमान सिस्टम बनाता हूँ। मेरा लक्ष्य नवाचार, जिम्मेदारी और साहसिक विचारों के माध्यम से तकनीक के भविष्य का नेतृत्व करना है।",
      currentFocus: "वर्तमान फोकस",
      focusDescription: "JEE की तैयारी करते हुए और Scaler School of Technology में इंटर्नशिप करते हुए AI-powered एप्लिकेशन बनाना"
    }
  };

  const stats = [
    {
      icon: Code,
      number: '15+',
      label: language === 'en' ? 'Projects Built' : 'बनाए गए प्रोजेक्ट्स',
      color: 'from-orange-500 to-amber-500'
    },
    {
      icon: Zap,
      number: '2+',
      label: language === 'en' ? 'Years Learning' : 'सीखने के साल',
      color: 'from-amber-500 to-yellow-500'
    },
    {
      icon: Target,
      number: '100%',
      label: language === 'en' ? 'Dedication' : 'समर्पण',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Award,
      number: '1',
      label: language === 'en' ? 'Internship' : 'इंटर्नशिप',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const timeline = [
    {
      icon: GraduationCap,
      title: language === 'en' ? 'Student at PW Vidyapeeth' : 'PW विद्यापीठ में छात्र',
      description: language === 'en' ? 'Class 12 PCM, preparing for IIT JEE' : 'कक्षा 12 PCM, IIT JEE की तैयारी',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Briefcase,
      title: language === 'en' ? 'Intern at Scaler School of Technology' : 'Scaler School of Technology में इंटर्न',
      description: language === 'en' ? 'Backend development and AI/ML projects' : 'बैकएंड डेवलपमेंट और AI/ML प्रोजेक्ट्स',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Code,
      title: language === 'en' ? 'AI/ML Enthusiast' : 'AI/ML उत्साही',
      description: language === 'en' ? 'Building intelligent systems and solutions' : 'बुद्धिमान सिस्टम और समाधान बनाना',
      color: 'from-green-500 to-emerald-500'
    }
  ];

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-80 h-80 mx-auto">
              {/* Rotating Border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 dark:from-cyan-400 dark:via-blue-400 dark:to-purple-400 p-1"
              >
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-900" />
              </motion.div>
              
              {/* Profile Content */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-orange-100 to-amber-100 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-40 h-40 rounded-full bg-gradient-to-br from-orange-400 to-amber-400 dark:from-cyan-400 dark:to-blue-400 flex items-center justify-center text-white dark:text-black text-6xl font-bold shadow-2xl"
                >
                  AG
                </motion.div>
              </div>

              {/* Floating Elements */}
              {[Code, Zap, Target, Award].map((Icon, index) => (
                <motion.div
                  key={index}
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 10, 0]
                  }}
                  transition={{
                    duration: 3,
                    delay: index * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute w-12 h-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-full shadow-lg flex items-center justify-center border border-orange-200 dark:border-gray-600"
                  style={{
                    top: `${20 + index * 20}%`,
                    right: index % 2 === 0 ? '-10%' : 'auto',
                    left: index % 2 === 1 ? '-10%' : 'auto'
                  }}
                >
                  <Icon className="w-6 h-6 text-orange-600 dark:text-cyan-400" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg p-8 rounded-2xl border border-orange-200/50 dark:border-gray-700/50 shadow-lg">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                {content[language].bio}
              </p>

              {/* Current Focus */}
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 dark:from-cyan-400 dark:to-blue-400 p-6 rounded-xl text-white dark:text-black shadow-lg">
                <h3 className="text-xl font-semibold mb-2">
                  {content[language].currentFocus}
                </h3>
                <p className="opacity-90">
                  {content[language].focusDescription}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg p-6 rounded-xl border border-orange-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg mb-4 shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                {stat.number}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-orange-600 to-amber-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent mb-12">
            {language === 'en' ? 'My Journey' : 'मेरी यात्रा'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg p-8 rounded-2xl border border-orange-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${item.color} rounded-xl mb-6 shadow-lg`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;