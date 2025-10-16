import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Calendar, Clock, ArrowRight, Brain, Code, Rocket } from 'lucide-react';

const Blog: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: "Blog & Insights",
      subtitle: "Thoughts on technology, AI, and the future",
      comingSoon: "Coming Soon",
      description: "I'm working on creating valuable content about AI/ML, backend development, and my journey as a student developer. Stay tuned for insights, tutorials, and thoughts on the future of technology."
    },
    hi: {
      title: "ब्लॉग और अंतर्दृष्टि",
      subtitle: "तकनीक, AI और भविष्य पर विचार",
      comingSoon: "जल्द आ रहा है",
      description: "मैं AI/ML, बैकएंड डेवलपमेंट और एक छात्र डेवलपर के रूप में अपनी यात्रा के बारे में मूल्यवान सामग्री बनाने पर काम कर रहा हूँ। अंतर्दृष्टि, ट्यूटोरियल और तकनीक के भविष्य पर विचारों के लिए बने रहें।"
    }
  };

  const upcomingTopics = [
    {
      title: language === 'en' ? 'Building JARVIS: My AI Assistant Journey' : 'JARVIS बनाना: मेरी AI असिस्टेंट यात्रा',
      description: language === 'en' ? 'Deep dive into creating a voice-activated AI assistant' : 'वॉयस-एक्टिवेटेड AI असिस्टेंट बनाने की गहरी जानकारी',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      readTime: '8 min'
    },
    {
      title: language === 'en' ? 'Backend Development for Beginners' : 'शुरुआती लोगों के लिए बैकएंड डेवलपमेंट',
      description: language === 'en' ? 'Essential concepts and tools for backend development' : 'बैकएंड डेवलपमेंट के लिए आवश्यक अवधारणाएं और उपकरण',
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      readTime: '6 min'
    },
    {
      title: language === 'en' ? 'The Future of AI in Education' : 'शिक्षा में AI का भविष्य',
      description: language === 'en' ? 'How AI is transforming the way we learn and teach' : 'AI कैसे हमारे सीखने और सिखाने के तरीके को बदल रहा है',
      icon: Rocket,
      color: 'from-green-500 to-emerald-500',
      readTime: '10 min'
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

        {/* Coming Soon Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-16"
        >
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-3xl p-12 border border-orange-200/50 dark:border-gray-700/50 shadow-2xl max-w-4xl mx-auto">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-amber-500 dark:from-cyan-400 dark:to-blue-400 rounded-full mb-8 shadow-lg"
            >
              <Rocket className="w-10 h-10 text-white dark:text-black" />
            </motion.div>

            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
              {content[language].comingSoon}
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto">
              {content[language].description}
            </p>
          </div>
        </motion.div>

        {/* Upcoming Topics */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-orange-600 to-amber-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent mb-12">
            {language === 'en' ? 'Upcoming Topics' : 'आने वाले विषय'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingTopics.map((topic, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotateY: -30 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  rotateY: 5,
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)'
                }}
                className="group bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg p-8 rounded-2xl border border-orange-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-r ${topic.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${topic.color} rounded-xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <topic.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 group-hover:text-orange-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
                    {topic.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    {topic.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{topic.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{language === 'en' ? 'Soon' : 'जल्द'}</span>
                      </div>
                    </div>

                    <div className="flex items-center text-orange-600 dark:text-cyan-400 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                      <ArrowRight size={18} />
                    </div>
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
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 dark:from-cyan-400 dark:to-blue-400 p-8 md:p-12 rounded-3xl text-white dark:text-black shadow-2xl relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="grid grid-cols-8 grid-rows-8 h-full">
                {Array.from({ length: 64 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      opacity: [0, 0.5, 0],
                      scale: [0.8, 1.2, 0.8]
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.05,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="border border-white/20"
                  />
                ))}
              </div>
            </div>

            <div className="relative z-10 text-center">
              <h3 className="text-3xl font-bold mb-6">
                {language === 'en' ? 'Stay Updated' : 'अपडेट रहें'}
              </h3>
              
              <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
                {language === 'en' 
                  ? 'Be the first to know when I publish new articles about AI, development, and technology insights.'
                  : 'जब मैं AI, डेवलपमेंट और तकनीकी अंतर्दृष्टि के बारे में नए लेख प्रकाशित करूं तो सबसे पहले जानें।'
                }
              </p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder={language === 'en' ? 'Enter your email' : 'अपना ईमेल दर्ज करें'}
                  className="flex-1 px-6 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-white/20 backdrop-blur-lg rounded-lg font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30"
                >
                  {language === 'en' ? 'Subscribe' : 'सब्सक्राइब'}
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;