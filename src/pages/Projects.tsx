import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { ExternalLink, Github, ChevronUp, CheckCircle, Clock, Calendar, ArrowUp } from 'lucide-react';
import { Project } from '../types';

const Projects: React.FC = () => {
  const { language } = useLanguage();
  const [currentProject, setCurrentProject] = useState(0);

  const projects: Project[] = [
    {
      id: '1',
      title: 'E-commerce Shoe Store',
      description: {
        en: 'A complete e-commerce platform for shoes with cart functionality, product catalog, responsive design, and secure payment integration.',
        hi: 'जूतों के लिए एक पूर्ण ई-कॉमर्स प्लेटफ़ॉर्म जिसमें कार्ट फ़ंक्शनैलिटी, उत्पाद कैटलॉग, रेस्पॉन्सिव डिज़ाइन और सुरक्षित भुगतान एकीकरण है।'
      },
      status: 'completed',
      tools: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2'
    },
    {
      id: '2',
      title: 'Chatbot for Notes',
      description: {
        en: 'An AI-powered chatbot that helps students organize and retrieve their study notes effectively using natural language processing.',
        hi: 'एक AI-संचालित चैटबॉट जो छात्रों को प्राकृतिक भाषा प्रसंस्करण का उपयोग करके अपने अध्ययन नोट्स को व्यवस्थित करने और प्रभावी रूप से पुनः प्राप्त करने में मदद करता है।'
      },
      status: 'completed',
      tools: ['Python', 'NLP', 'API Integration', 'Machine Learning'],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2'
    },
    {
      id: '3',
      title: 'JARVIS AI Assistant',
      description: {
        en: 'A voice-activated AI assistant inspired by Iron Man\'s JARVIS, capable of performing various tasks, answering queries, and controlling smart devices.',
        hi: 'आयरन मैन के JARVIS से प्रेरित एक वॉयस-एक्टिवेटेड AI असिस्टेंट, जो विभिन्न कार्य करने, प्रश्नों का उत्तर देने और स्मार्ट डिवाइसेस को नियंत्रित करने में सक्षम है।'
      },
      status: 'in-progress',
      tools: ['Python', 'Speech Recognition', 'AI/ML', 'APIs', 'IoT'],
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2'
    },
    {
      id: '4',
      title: 'Deepfake Detector',
      description: {
        en: 'An advanced ML model to detect deepfake videos and images using computer vision and deep learning techniques for digital security.',
        hi: 'डिजिटल सुरक्षा के लिए कंप्यूटर विज़न और डीप लर्निंग तकनीकों का उपयोग करके डीपफेक वीडियो और छवियों का पता लगाने के लिए एक उन्नत ML मॉडल।'
      },
      status: 'in-progress',
      tools: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning', 'Computer Vision'],
      image: 'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2'
    },
    {
      id: '5',
      title: 'Face Detection Login',
      description: {
        en: 'A secure biometric authentication system using facial recognition technology for enhanced user login security and convenience.',
        hi: 'उन्नत उपयोगकर्ता लॉगिन सुरक्षा और सुविधा के लिए चेहरा पहचान तकनीक का उपयोग करके एक सुरक्षित बायोमेट्रिक प्रमाणीकरण सिस्टम।'
      },
      status: 'planned',
      tools: ['Python', 'OpenCV', 'Face Recognition', 'Database', 'Security'],
      image: 'https://images.pexels.com/photos/8386427/pexels-photo-8386427.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2'
    },
    {
      id: '6',
      title: 'AI Relationship Guardian',
      description: {
        en: 'An AI system designed to help couples maintain healthy relationships through personalized advice, insights, and communication analysis.',
        hi: 'व्यक्तिगत सलाह, अंतर्दृष्टि और संचार विश्लेषण के माध्यम से जोड़ों को स्वस्थ रिश्ते बनाए रखने में मदद करने के लिए डिज़ाइन किया गया एक AI सिस्टम।'
      },
      status: 'planned',
      tools: ['Python', 'NLP', 'Psychology AI', 'Database', 'Analytics'],
      image: 'https://images.pexels.com/photos/8386421/pexels-photo-8386421.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2'
    }
  ];

  const content = {
    en: {
      title: "Featured Projects",
      subtitle: "Building solutions that shape the future",
      completed: "Completed",
      inProgress: "In Progress",
      planned: "Planned",
      swipeUp: "Swipe up for next project"
    },
    hi: {
      title: "विशेष प्रोजेक्ट्स",
      subtitle: "भविष्य को आकार देने वाले समाधान बनाना",
      completed: "पूर्ण",
      inProgress: "प्रगति में",
      planned: "योजनाबद्ध",
      swipeUp: "अगले प्रोजेक्ट के लिए ऊपर स्वाइप करें"
    }
  };

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-700';
      case 'in-progress':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-700';
      case 'planned':
        return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 border-blue-200 dark:border-blue-700';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30 border-gray-200 dark:border-gray-700';
    }
  };

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} />;
      case 'in-progress':
        return <Clock size={16} />;
      case 'planned':
        return <Calendar size={16} />;
      default:
        return null;
    }
  };

  const getStatusText = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return content[language].completed;
      case 'in-progress':
        return content[language].inProgress;
      case 'planned':
        return content[language].planned;
      default:
        return '';
    }
  };

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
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

        {/* Project Stack */}
        <div className="relative max-w-4xl mx-auto h-[600px] perspective-1000">
          <AnimatePresence mode="wait">
            {projects.map((project, index) => {
              const isActive = index === currentProject;
              const isNext = index === (currentProject + 1) % projects.length;
              const isPrev = index === (currentProject - 1 + projects.length) % projects.length;
              
              if (!isActive && !isNext && !isPrev) return null;

              return (
                <motion.div
                  key={project.id}
                  initial={{ 
                    y: index > currentProject ? 100 : -100,
                    opacity: 0,
                    scale: 0.8,
                    rotateX: index > currentProject ? 15 : -15
                  }}
                  animate={{ 
                    y: isActive ? 0 : index > currentProject ? 50 : -50,
                    opacity: isActive ? 1 : 0.3,
                    scale: isActive ? 1 : 0.9,
                    rotateX: isActive ? 0 : index > currentProject ? 10 : -10,
                    zIndex: isActive ? 10 : index > currentProject ? 5 : 1
                  }}
                  exit={{ 
                    y: -100,
                    opacity: 0,
                    scale: 0.8,
                    rotateX: -15
                  }}
                  transition={{ 
                    duration: 0.6,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 cursor-pointer"
                  onClick={isActive ? undefined : nextProject}
                >
                  <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-orange-200/50 dark:border-gray-700/50 h-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                      {/* Project Image */}
                      <div className="relative overflow-hidden">
                        <motion.img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        
                        {/* Status Badge */}
                        <div className="absolute top-4 left-4">
                          <span className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(project.status)}`}>
                            {getStatusIcon(project.status)}
                            <span>{getStatusText(project.status)}</span>
                          </span>
                        </div>
                      </div>

                      {/* Project Info */}
                      <div className="p-8 flex flex-col justify-center">
                        <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-4">
                          {project.title}
                        </h3>

                        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
                          {project.description[language]}
                        </p>

                        {/* Tools */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-3 py-1 bg-orange-100 dark:bg-gray-700 text-orange-700 dark:text-cyan-400 rounded-full text-sm font-medium border border-orange-200 dark:border-gray-600"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        {/* Action Buttons */}
                        {project.status === 'completed' && (
                          <div className="flex space-x-4">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 dark:from-cyan-400 dark:to-blue-400 text-white dark:text-black rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                            >
                              <ExternalLink size={18} />
                              <span>{language === 'en' ? 'Live Demo' : 'लाइव डेमो'}</span>
                            </motion.button>

                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200"
                            >
                              <Github size={18} />
                              <span>{language === 'en' ? 'View Code' : 'कोड देखें'}</span>
                            </motion.button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Swipe Indicator */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-4 right-4 flex items-center space-x-2 text-gray-500 dark:text-gray-400"
          >
            <span className="text-sm">{content[language].swipeUp}</span>
            <ArrowUp size={16} />
          </motion.div>
        </div>

        {/* Project Navigation */}
        <div className="flex justify-center items-center mt-8 space-x-4">
          <div className="flex space-x-2">
            {projects.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                onClick={() => setCurrentProject(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentProject
                    ? 'bg-orange-600 dark:bg-cyan-400 scale-125'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-orange-400 dark:hover:bg-cyan-600'
                }`}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextProject}
            className="p-3 rounded-full bg-orange-100 dark:bg-gray-800 text-orange-600 dark:text-cyan-400 hover:bg-orange-200 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            <ChevronUp size={24} />
          </motion.button>
        </div>

        {/* Project Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-8"
        >
          <p className="text-gray-500 dark:text-gray-400">
            {currentProject + 1} {language === 'en' ? 'of' : 'में से'} {projects.length}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;