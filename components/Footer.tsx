"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Twitter, Linkedin as LinkedIn, Instagram, Globe, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    'Website Development',
    'E-commerce Solutions',
    'Brand Identity',
    'Digital Marketing',
    'SEO Optimization',
    'Maintenance & Support'
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  const socialLinks = [
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: LinkedIn, href: '#', name: 'LinkedIn' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Globe, href: '#', name: 'Website' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold mb-6 text-white">Techminds Creative Solutions</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We blend creativity with cutting-edge technology to help visionary brands stand out online.
              </p>
              <div className="space-y-3">
                
                <div className="flex items-center">
                  <Phone className="text-[#0b4d91] mr-3" size={18} />
                  <span className="text-gray-300">+8801886431831</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="text-[#0b4d91] mr-3" size={18} />
                  <span className="text-gray-300">New York, NY</span>
                </div>
                <div className="flex items-center">
                  <Mail className="text-[#0b4d91] mr-3" size={18} />
                  <span className="text-gray-300">info@techmindscreative.com</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Services */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 text-white">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <motion.a
                      href="#services"
                      className="text-gray-300 hover:text-[#0b4d91] transition-colors duration-300 flex items-center group"
                      whileHover={{ x: 5 }}
                    >
                      <div className="w-2 h-2 bg-[#0b4d91] rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {service}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 text-white">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      className="text-gray-300 hover:text-[#0b4d91] transition-colors duration-300 flex items-center group"
                      whileHover={{ x: 5 }}
                    >
                      <div className="w-2 h-2 bg-[#0b4d91] rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Newsletter & Social */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 text-white">Stay Connected</h4>
              <p className="text-gray-300 mb-6">Subscribe to our newsletter for updates and tips.</p>
              
              <div className="flex mb-8">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 rounded-l-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-[#0b4d91]"
                />
                <button className="px-6 py-3 bg-[#0b4d91] hover:bg-[#0a4280] rounded-r-xl transition-colors duration-300">
                  <Mail size={20} />
                </button>
              </div>

              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#0b4d91] transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-300 text-center md:text-left mb-4 md:mb-0">
            © 2025 Techminds Creative Solutions. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-6">
            <a href="#" className="text-gray-300 hover:text-[#0b4d91] transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-300 hover:text-[#0b4d91] transition-colors">Terms of Service</a>
            
            <motion.button
              onClick={scrollToTop}
              className="ml-6 w-12 h-12 bg-[#0b4d91] rounded-xl flex items-center justify-center text-white hover:bg-[#0a4280] transition-all duration-300"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;