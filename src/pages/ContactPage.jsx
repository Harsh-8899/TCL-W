import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, Send } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ children, description }) => (
  <motion.div
    initial={{ opacity: 0, y: -50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, type: 'spring' }}
    className="text-center mb-12 md:mb-20"
  >
    <h1 className="text-5xl md:text-7xl font-black mb-4">
      <span className="neon-text-gradient">{children}</span>
    </h1>
    <p className="text-lg text-gray-300 max-w-3xl mx-auto">{description}</p>
  </motion.div>
);

const ContactInfo = ({ icon, title, value, href }) => (
  <motion.div 
    className="flex items-start space-x-4"
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, type: 'spring' }}
    viewport={{ once: true }}
  >
    <div className="w-12 h-12 rounded-full neon-gradient flex items-center justify-center text-white neon-shadow flex-shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-white">{title}</h4>
      <a href={href} className="text-gray-400 hover:text-blue-400 transition-colors">{value}</a>
    </div>
  </motion.div>
);

const ContactPage = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. We'll get back to you soon.",
      });
      e.target.reset();
      setIsLoading(false);
    }, 1500);
  };

  return (
    <PageTransition>
      <Helmet>
        <title>Contact Us - Turbo Cricket League</title>
        <meta name="description" content="Get in touch with the Turbo Cricket League team. Find our contact details and office location." />
      </Helmet>
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <SectionTitle description="Have questions or want to partner with us? We'd love to hear from you. Reach out through the form or contact details below.">
            Get In Touch
          </SectionTitle>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: 'spring' }}
              viewport={{ once: true }}
              className="glass-effect rounded-xl p-8 neon-shadow"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Send us a Message</h2>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-white font-semibold mb-2">Your Name *</label>
                  <input type="text" name="name" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your name" required />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2">Your Email *</label>
                  <input type="email" name="email" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your email" required />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2">Message *</label>
                  <textarea name="message" rows="4" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Your message..." required></textarea>
                </div>
                <Button type="submit" size="lg" className="w-full neon-gradient text-lg font-bold pulse-glow h-14" disabled={isLoading}>
                  {isLoading ? 'Sending...' : <><Send className="mr-2 h-5 w-5" /> Send Message</>}
                </Button>
              </form>
            </motion.div>

            <div className="space-y-8">
              <div className="space-y-6">
                <ContactInfo icon={<Mail size={24} />} title="Email Us" value="info@turbocricketleague.com" href="mailto:info@turbocricketleague.com" />
                <ContactInfo icon={<MapPin size={24} />} title="Our Office" value="A-116, Urbtech Trade centre, Sector 132, Noida" href="#" />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: 'spring' }}
                viewport={{ once: true }}
                className="h-80 rounded-lg overflow-hidden neon-shadow"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.137017513926!2d77.394288!3d28.505556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce65b6aaaaaab%3A0x814463c6145b8f6!2sUrbtech%20Trade%20Centre!5e0!3m2!1sen!2sin!4v1678273858345!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                ></iframe>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ContactPage;