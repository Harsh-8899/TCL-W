import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Twitter, Youtube, Linkedin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';

const SocialIcon = ({ href, icon, label }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    whileHover={{ scale: 1.2, rotate: 10 }}
    whileTap={{ scale: 0.9 }}
    className="bg-white/10 p-2 rounded-full text-white hover:bg-white/20 transition-colors"
  >
    {icon}
  </motion.a>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Player Journey', href: '/journey' },
    { label: 'Auction', href: '/auction' },
    { label: 'Careers', href: '/careers' },
    { label: 'News', href: '/news' },
    { label: 'Contact', href: '/contact' },
  ];

  const socialLinks = [
    { href: "https://instagram.com", icon: <Instagram size={16} />, label: "Instagram" },
    { href: "https://twitter.com", icon: <Twitter size={16} />, label: "Twitter" },
    { href: "https://youtube.com", icon: <Youtube size={16} />, label: "YouTube" },
    { href: "https://linkedin.com", icon: <Linkedin size={16} />, label: "LinkedIn" },
    { href: "https://wa.me", icon: <MessageCircle size={16} />, label: "WhatsApp" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-effect shadow-lg' : 'bg-transparent'}`}
    >
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 cursor-pointer flex-shrink-0">
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <img src="https://horizons-cdn.hostinger.com/6572ccdf-9210-49a9-bd4d-3ced5c3b9150/7ebfd12edbfb9190c64bb8fcc9d3c77b.png" alt="TCL Logo" className="h-12 w-auto" style={{ filter: 'drop-shadow(0 0 5px rgba(168, 85, 247, 0.7))' }}/>
              <span className="text-lg font-black neon-text-gradient hidden md:block">
                Turbo Cricket League
              </span>
            </motion.div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => (
              <Link key={link.label} to={link.href} className="text-white hover:text-blue-400 transition-colors font-semibold text-sm">
                {link.label}
              </Link>
            ))}
          </div>
          
          <div className="hidden lg:flex items-center gap-3">
            {socialLinks.map(social => <SocialIcon key={social.label} {...social} />)}
          </div>

          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4"
            >
              <div className="flex flex-col space-y-4 glass-effect p-4 rounded-lg">
                {navLinks.map(link => (
                  <Link key={link.label} to={link.href} className="block text-white hover:text-blue-400 transition-colors font-semibold text-left py-2">
                    {link.label}
                  </Link>
                ))}
                <div className="flex justify-center gap-4 pt-4 border-t border-white/10">
                  {socialLinks.map(social => <SocialIcon key={social.label} {...social} />)}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;