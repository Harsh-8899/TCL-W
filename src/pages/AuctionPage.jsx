import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Hammer, DollarSign, Star, Tv } from 'lucide-react';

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

const CountdownUnit = ({ value, label }) => (
  <div className="text-center">
    <p className="text-5xl md:text-7xl font-black text-white">{String(value).padStart(2, '0')}</p>
    <p className="text-sm text-gray-400">{label}</p>
  </div>
);

const AuctionPage = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date('2026-01-15T00:00:00') - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  return (
    <PageTransition>
      <Helmet>
        <title>Player Auction - Turbo Cricket League</title>
        <meta name="description" content="Details about the Grand Player Auction where franchises bid for the top 200 players." />
      </Helmet>
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <SectionTitle description="This is where futures are made. 200 shortlisted players, 8 professional franchises, one life-changing night.">
            The Grand Player Auction
          </SectionTitle>

          <motion.div 
            className="max-w-3xl mx-auto mb-24"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Auction Starts In</h2>
            <div className="grid grid-cols-4 gap-4">
              <CountdownUnit value={timeLeft.days || 0} label="Days" />
              <CountdownUnit value={timeLeft.hours || 0} label="Hours" />
              <CountdownUnit value={timeLeft.minutes || 0} label="Minutes" />
              <CountdownUnit value={timeLeft.seconds || 0} label="Seconds" />
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-24">
            <InfoCard icon={<DollarSign size={40} />} title="Base Price" description="Bidding for every player starts at a base price of ₹15,000." />
            <InfoCard icon={<Hammer size={40} />} title="Max Bid" description="Franchises can bid up to ₹5 Lakhs to secure the best talent for their team." delay={0.1} />
            <InfoCard icon={<Star size={40} />} title="Top 200 Players" description="Only the top 200 performers from the High-Performance Camp make it to the auction." delay={0.2} />
          </div>

          <div className="text-center mb-24">
            <h2 className="text-4xl font-bold mb-12 text-white">What You Win</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <InfoCard icon={<Star size={40} />} title="Professional Contracts" description="Secure a professional contract with a franchise and get paid to play." />
              <InfoCard icon={<Tv size={40} />} title="Sponsorships & Exposure" description="Gain visibility with media coverage, brand endorsements, and sponsorship deals." delay={0.2} />
            </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
};

export default AuctionPage;