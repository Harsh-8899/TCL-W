import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const socialLinks = [
    { href: "https://instagram.com", icon: <Instagram size={20} />, label: "Instagram" },
    { href: "https://youtube.com", icon: <Youtube size={20} />, label: "YouTube" },
    { href: "https://linkedin.com", icon: <Linkedin size={20} />, label: "LinkedIn" },
    { href: "https://wa.me", icon: <MessageCircle size={20} />, label: "WhatsApp" },
  ];

  return (
    <footer id="contact" className="bg-black/50 py-16 relative overflow-hidden mt-20">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }} 
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-2 mb-4">
               <img src="https://horizons-cdn.hostinger.com/6572ccdf-9210-49a9-bd4d-3ced5c3b9150/7ebfd12edbfb9190c64bb8fcc9d3c77b.png" alt="Turbo Cricket League Logo" className="h-12 w-auto" />
              <span className="text-2xl font-bold neon-text-gradient">
                TCL
              </span>
            </div>
            <p className="text-gray-400 mb-4 text-sm">
              Turbo Cricket League
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6, delay: 0.1 }} 
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">About</Link></li>
              <li><Link to="/journey" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Player Journey</Link></li>
              <li><Link to="/auction" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Auction</Link></li>
              <li><Link to="/careers" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Careers</Link></li>
              <li><Link to="/news" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">News</Link></li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6, delay: 0.2 }} 
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-purple-400 flex-shrink-0" />
                <a href="mailto:info@turbocricketleague.com" className="text-gray-400 hover:text-blue-400 text-sm">info@turbocricketleague.com</a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-purple-400 flex-shrink-0 mt-1" />
                <p className="text-gray-400 text-sm">A-116, Urbtech Trade centre, Sector 132, Noida</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6, delay: 0.3 }} 
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Follow Us</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(link => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 transition-colors">{link.icon}</a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 1 }} 
          transition={{ duration: 0.6, delay: 0.4 }} 
          viewport={{ once: true }} 
          className="border-t border-gray-800 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-xs">© 2025 Turbo Cricket League. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="text-gray-500 text-xs hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="text-gray-500 text-xs hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
export default Footer;