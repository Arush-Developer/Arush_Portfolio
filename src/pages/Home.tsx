import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowRight, Code, Brain, Rocket, User, Mail, Briefcase } from 'lucide-react';

const Home: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      welcome: "Welcome to the Portfolio of",
      name: "Arush Gupta",
      title: "Future Tech Leader",
      subtitle: "Class 12 PCM • Backend Developer • AI/ML Aspirant • JEE Candidate",
      tagline: "Engineering the Future with Code, Vision & Purpose",
      description: "Passionate about building intelligent systems that solve real-world problems. Currently interning at Scaler School of Technology while preparing for JEE.",
      cta: "Explore My Journey"
    },
    hi: {
      welcome: "स्वागत है पोर्टफोलियो में",
      name: "अरुष गुप्ता",
      title: "भविष्य के तकनीकी नेता",
      subtitle: "कक्षा 12 PCM • बैकएंड डेवलपर • AI/ML आकांक्षी • JEE उम्मीदवार",
      tagline: "कोड, दृष्टि और उद्देश्य के साथ भविष्य का निर्माण",
      description: "वास्तविक दुनिया की समस्याओं को हल करने वाले बुद्धिमान सिस्टम बनाने का जुनून। फिलहाल JEE की तैयारी करते हुए Scaler School of Technology में इंटर्नशिप कर रहा हूँ।",
      cta: "मेरी यात्रा देखें"
    }
  };

  const quickLinks = [
    {
      title: language === 'en' ? 'About Me' : 'मेरे बारे में',
      description: language === 'en' ? 'Learn about my journey and aspirations' : 'मेरी यात्रा और आकांक्षाओं के बारे में जानें',
      icon: User,
      path: '/about',
      color: 'from-orange-400 to-amber-500'
    },
    {
      title: language === 'en' ? 'Skills' : 'कौशल',
      description: language === 'en' ? 'Technologies and tools I work with' : 'तकनीकें और उपकरण जिनके साथ मैं काम करता हूँ',
      icon: Code,
      path: '/skills',
      color: 'from-amber-400 to-yellow-500'
    },
    {
      title: language === 'en' ? 'Projects' : 'प्रोजेक्ट्स',
      description: language === 'en' ? 'AI-powered solutions I\'ve built' : 'AI-संचालित समाधान जो मैंने बनाए हैं',
      icon: Brain,
      path: '/projects',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      title: language === 'en' ? 'Blog' : 'ब्लॉग',
      description: language === 'en' ? 'Thoughts on tech and innovation' : 'तकनीक और नवाचार पर विचार',
      icon: Rocket,
      path: '/blog',
      color: 'from-orange-500 to-red-400'
    },
    {
      title: language === 'en' ? 'Contact' : 'संपर्क',
      description: language === 'en' ? 'Let\'s build the future together' : 'आइए मिलकर भविष्य बनाएं',
      icon: Mail,
      path: '/contact',
      color: 'from-red-400 to-pink-500'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {/* Floating Particles */}
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-orange-400 dark:bg-cyan-400 rounded-full opacity-60"
              animate={{
                x: [0, Math.random() * 200 - 100],
                y: [0, Math.random() * 200 - 100],
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 4 + 3,
                repeat: Infinity,
                repeatType: "reverse",
                delay: Math.random() * 2
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}

          {/* Gradient Orbs */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.3, 0.1],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-orange-400 to-amber-400 dark:from-cyan-400 dark:to-blue-400 rounded-full blur-3xl"
          />

          <motion.div
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.1, 0.2, 0.1],
              rotate: [360, 180, 0]
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-yellow-400 to-orange-400 dark:from-blue-400 dark:to-cyan-400 rounded-full blur-3xl"
          />
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Welcome Message */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <div className="inline-flex items-center space-x-3 bg-white/20 dark:bg-black/20 backdrop-blur-lg rounded-full px-6 py-3 border border-orange-200/50 dark:border-cyan-400/50">
                <Briefcase size={20} className="text-orange-600 dark:text-cyan-400" />
                <span className="text-gray-700 dark:text-gray-300 font-medium text-sm sm:text-base">
                  {content[language].welcome}
                </span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 dark:from-cyan-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                {content[language].name}
              </span>
            </motion.h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-2xl sm:text-3xl font-semibold text-orange-700 dark:text-cyan-300 mb-4"
            >
              {content[language].title}
            </motion.p>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-6 font-medium"
            >
              {content[language].subtitle}
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-xl sm:text-2xl lg:text-3xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed max-w-4xl mx-auto"
            >
              {content[language].tagline}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              {content[language].description}
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(251, 146, 60, 0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-3 bg-gradient-to-r from-orange-500 to-amber-500 dark:from-cyan-400 dark:to-blue-400 text-white dark:text-black px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span>{content[language].cta}</span>
                  <ArrowRight size={24} />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20 bg-white/50 dark:bg-black/20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent mb-6">
              {language === 'en' ? 'Explore My World' : 'मेरी दुनिया देखें'}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-amber-600 dark:from-cyan-400 dark:to-blue-400 mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 50, rotateY: -30 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  rotateY: 5,
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)'
                }}
                className="group"
              >
                <Link to={link.path}>
                  <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg p-8 rounded-2xl border border-orange-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${link.color} rounded-xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <link.icon className="w-8 h-8 text-white" />
                      </div>

                      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 group-hover:text-orange-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
                        {link.title}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                        {link.description}
                      </p>

                      <div className="flex items-center text-orange-600 dark:text-cyan-400 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                        <span className="mr-2">{language === 'en' ? 'Explore' : 'देखें'}</span>
                        <ArrowRight size={18} />
                      </div>
                    </div>

                    {/* Floating Particles */}
                    <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-orange-400/50 dark:bg-cyan-400/50 rounded-full opacity-0 group-hover:opacity-100"
                          animate={{
                            x: [0, Math.random() * 100 - 50],
                            y: [0, Math.random() * 100 - 50],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 3,
                            delay: i * 0.5,
                            repeat: Infinity,
                          }}
                          style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;