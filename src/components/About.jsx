import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Globe } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Target,
      title: "Elite Competition",
      description: "Face off against India's finest cricket talent in high-stakes matches"
    },
    {
      icon: Zap,
      title: "Fast-Paced Action",
      description: "Experience cricket like never before with our turbo-charged format"
    },
    {
      icon: Globe,
      title: "National Coverage",
      description: "Broadcast across India with millions of viewers cheering you on"
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <span className="cricket-text-gradient">ABOUT THE</span>
            <br />
            <span className="text-white">LEAGUE</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Turbo Cricket League is revolutionizing cricket in India. We're bringing together the best talent, 
            cutting-edge technology, and unmatched entertainment to create the ultimate cricket experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect rounded-xl p-6 text-center cricket-shadow hover:scale-105 transition-transform"
            >
              <feature.icon className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;