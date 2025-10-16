import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Instagram, ExternalLink, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const content = {
    en: {
      title: "Let's Connect",
      subtitle: "Ready to build the future together?",
      form: {
        name: "Your Name",
        email: "Your Email",
        subject: "Subject",
        message: "Your Message",
        submit: "Send Message",
        submitting: "Sending..."
      },
      contact: {
        email: "Email Me",
        phone: "Call Me",
        location: "Location",
        availability: "Availability"
      },
      social: {
        title: "Follow My Journey"
      }
    },
    hi: {
      title: "आइए जुड़ें",
      subtitle: "एक साथ भविष्य बनाने के लिए तैयार हैं?",
      form: {
        name: "आपका नाम",
        email: "आपका ईमेल",
        subject: "विषय",
        message: "आपका संदेश",
        submit: "संदेश भेजें",
        submitting: "भेजा जा रहा है..."
      },
      contact: {
        email: "मुझे ईमेल करें",
        phone: "मुझे कॉल करें",
        location: "स्थान",
        availability: "उपलब्धता"
      },
      social: {
        title: "मेरी यात्रा को फॉलो करें"
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
    
    // Show success message
    alert(language === 'en' ? 'Message sent successfully!' : 'संदेश सफलतापूर्वक भेजा गया!');
  };

  const contactInfo = [
    {
      icon: Mail,
      label: content[language].contact.email,
      value: 'arushg.official@gmail.com',
      href: 'mailto:arushg.official@gmail.com',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Phone,
      label: content[language].contact.phone,
      value: '+91 9059243633',
      href: 'tel:+919059243633',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: MapPin,
      label: content[language].contact.location,
      value: language === 'en' ? 'India' : 'भारत',
      href: null,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: MessageCircle,
      label: content[language].contact.availability,
      value: language === 'en' ? 'Available for Projects' : 'प्रोजेक्ट्स के लिए उपलब्ध',
      href: null,
      color: 'from-purple-500 to-indigo-500'
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/arushgupta',
      color: 'hover:text-gray-800 dark:hover:text-gray-200',
      bgColor: 'from-gray-700 to-gray-900'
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-3xl p-8 border border-orange-200/50 dark:border-gray-700/50 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">
                {language === 'en' ? 'Send Me a Message' : 'मुझे संदेश भेजें'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                      {content[language].form.name}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/50 dark:bg-gray-800/50 border border-orange-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-orange-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-orange-500/20 dark:focus:ring-cyan-400/20 transition-all duration-200"
                      placeholder={content[language].form.name}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                      {content[language].form.email}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/50 dark:bg-gray-800/50 border border-orange-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-orange-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-orange-500/20 dark:focus:ring-cyan-400/20 transition-all duration-200"
                      placeholder={content[language].form.email}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                    {content[language].form.subject}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/50 dark:bg-gray-800/50 border border-orange-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-orange-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-orange-500/20 dark:focus:ring-cyan-400/20 transition-all duration-200"
                    placeholder={content[language].form.subject}
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                    {content[language].form.message}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/50 dark:bg-gray-800/50 border border-orange-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-orange-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-orange-500/20 dark:focus:ring-cyan-400/20 transition-all duration-200 resize-vertical"
                    placeholder={content[language].form.message}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-orange-500 to-amber-500 dark:from-cyan-400 dark:to-blue-500 text-white dark:text-black py-4 px-6 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>
                    {isSubmitting ? content[language].form.submitting : content[language].form.submit}
                  </span>
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Contact Information */}
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-3xl p-8 border border-orange-200/50 dark:border-gray-700/50 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">
                {language === 'en' ? 'Get in Touch' : 'संपर्क में रहें'}
              </h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="flex items-center space-x-4 p-4 rounded-xl hover:bg-orange-50 dark:hover:bg-gray-800/50 transition-all duration-300"
                  >
                    <div className={`p-3 bg-gradient-to-r ${item.color} rounded-lg shadow-lg`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-gray-800 dark:text-white font-semibold hover:text-orange-600 dark:hover:text-cyan-400 transition-colors duration-200 flex items-center space-x-1 group"
                        >
                          <span>{item.value}</span>
                          <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                        </a>
                      ) : (
                        <p className="text-gray-800 dark:text-white font-semibold">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-3xl p-8 border border-orange-200/50 dark:border-gray-700/50 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">
                {content[language].social.title}
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`group relative p-6 bg-gradient-to-r ${social.bgColor} rounded-xl text-white hover:shadow-xl transition-all duration-300 text-center`}
                  >
                    <social.icon size={32} className="mx-auto mb-2" />
                    <p className="text-sm font-medium">{social.name}</p>
                    
                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-r from-orange-500/20 to-amber-500/20 dark:from-cyan-400/20 dark:to-blue-400/20 backdrop-blur-lg rounded-3xl p-8 border border-orange-300/30 dark:border-cyan-400/30 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                {language === 'en' ? 'Quick Stats' : 'त्वरित आंकड़े'}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { number: '24h', label: language === 'en' ? 'Response Time' : 'प्रतिक्रिया समय' },
                  { number: '100%', label: language === 'en' ? 'Commitment' : 'प्रतिबद्धता' },
                  { number: '15+', label: language === 'en' ? 'Projects' : 'प्रोजेक्ट्स' },
                  { number: '2+', label: language === 'en' ? 'Years Experience' : 'साल का अनुभव' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
                      {stat.number}
                    </div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;