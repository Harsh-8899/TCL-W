import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, TrendingUp, Award, UserCheck } from 'lucide-react';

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

const SectionTitle = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, type: 'spring' }}
    viewport={{ once: true }}
    className="text-center mb-12 md:mb-16"
  >
    <h1 className="text-5xl md:text-7xl font-black mb-4">
      <span className="neon-text-gradient">{children}</span>
    </h1>
  </motion.div>
);

const InfoCard = ({ icon, title, description, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay, type: 'spring' }}
    viewport={{ once: true }}
    className="glass-effect rounded-xl p-8 text-center neon-shadow h-full"
  >
    <div className="text-blue-400 w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-black/20">{icon}</div>
    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const TimelineItem = ({ year, title, description, delay }) => (
  <motion.div 
    className="relative pl-8"
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay, type: 'spring' }}
    viewport={{ once: true }}
  >
    <div className="absolute left-0 top-1 h-full w-0.5 bg-purple-500"></div>
    <div className="absolute left-[-9px] top-1 w-5 h-5 rounded-full bg-purple-500 border-4 border-background"></div>
    <p className="text-purple-400 font-semibold mb-1">{year}</p>
    <h4 className="text-xl font-bold text-white mb-2">{title}</h4>
    <p className="text-gray-400">{description}</p>
  </motion.div>
);

const AboutPage = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>About Us - Turbo Cricket League</title>
        <meta name="description" content="Learn about the vision, mission, and story of Turbo Cricket League, India's premier grassroots cricket platform." />
      </Helmet>
      <div className="pt-32 pb-20">
        <SectionTitle>About The League</SectionTitle>
        
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 mb-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, type: 'spring' }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-4 text-white">Our Story</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Turbo Cricket League was born from a simple yet powerful idea: to create a transparent, merit-based platform for India's hidden cricket talent. We saw countless gifted players in gullies and local grounds who lacked the right opportunities. TCL is our answer—a professional ecosystem to discover, nurture, and launch the next generation of cricket superstars.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              viewport={{ once: true }}
            >
              <img className="rounded-lg shadow-2xl neon-shadow" alt="Group of diverse young cricketers standing together" src="https://images.unsplash.com/flagged/photo-1568407371446-a239664fb4f4" loading="lazy" />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <InfoCard icon={<Eye size={40} />} title="Our Vision" description="To be India’s most trusted and exciting pathway for young cricketers to achieve their professional dreams." />
            <InfoCard icon={<Target size={40} />} title="Our Mission" description="To unearth talent from every corner of the country through fair selections, provide elite mentorship, and create a world-class competitive tournament." delay={0.2} />
          </div>

          <h2 className="text-4xl font-bold text-center mb-16 text-white">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            <InfoCard icon={<ShieldCheck size={40} />} title="Fairness" description="A level playing field where only performance matters." />
            <InfoCard icon={<Award size={40} />} title="Transparency" description="An open and clear selection process for all." delay={0.1} />
            <InfoCard icon={<UserCheck size={40} />} title="Opportunity" description="Providing a real chance for every deserving player." delay={0.2} />
            <InfoCard icon={<TrendingUp size={40} />} title="Growth" description="Nurturing talent into professional athletes." delay={0.3} />
          </div>

          <h2 className="text-4xl font-bold text-center mb-16 text-white">Our Journey</h2>
          <div className="max-w-2xl mx-auto space-y-12">
            <TimelineItem year="2023" title="The Idea" description="Conceptualized a nationwide talent hunt to bridge the gap between gully cricket and professional leagues." delay={0.1} />
            <TimelineItem year="2024" title="Foundation" description="Turbo Cricket League was officially formed, and partnerships with top coaches were established." delay={0.2} />
            <TimelineItem year="2025" title="Nationwide Launch" description="Launched the first-ever All-India trials, receiving an overwhelming response from aspiring cricketers." delay={0.3} />
            <TimelineItem year="2026" title="Inaugural Season" description="The first Grand Player Auction and Tournament are set to take place, marking a new era in grassroots cricket." delay={0.4} />
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default AboutPage;