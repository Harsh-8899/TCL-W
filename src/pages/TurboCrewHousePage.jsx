import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Calendar, Briefcase, Award, Gift, Star, Users, Rocket, Mic, PartyPopper, Trophy, MessageSquare } from 'lucide-react';

const Section = ({ children, className = '' }) => (
  <motion.section
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: 'easeOut' }}
    viewport={{ once: true }}
    className={`py-20 relative overflow-hidden ${className}`}
  >
    {children}
  </motion.section>
);

const SectionTitle = ({ children }) => (
  <h2 className="text-4xl md:text-6xl font-black mb-12 text-center">
    <span className="cricket-text-gradient">{children}</span>
  </h2>
);

const InfoCard = ({ icon, title, children }) => (
  <motion.div 
    className="glass-effect p-8 rounded-xl cricket-shadow h-full"
    whileHover={{ y: -5, boxShadow: '0 25px 50px -12px rgba(168, 85, 247, 0.4)' }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex items-center text-purple-400 mb-4">
      {icon}
      <h3 className="text-2xl font-bold text-white ml-3">{title}</h3>
    </div>
    <div className="text-gray-300">{children}</div>
  </motion.div>
);

const TurboCrewHousePage = () => {
  const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdi33_JOpQzJbP1noMFwLvBGA-WW-hW5UhByBISjbpKrgqfoQ/viewform?usp=header";
  const whatsappUrl = "https://chat.whatsapp.com/FcZDOq05yAt9Otycsxw46n?mode=ems_wa_t";

  const teams = [
    { name: 'Management & Strategy', icon: <Briefcase className="h-6 w-6" /> },
    { name: 'Match Operations', icon: <Trophy className="h-6 w-6" /> },
    { name: 'Marketing, PR & Media', icon: <Mic className="h-6 w-6" /> },
    { name: 'Sponsorship & Partnerships', icon: <Users className="h-6 w-6" /> },
    { name: 'Broadcasting & Production', icon: <Rocket className="h-6 w-6" /> },
    { name: 'Technology & Data Analytics', icon: <Briefcase className="h-6 w-6" /> },
    { name: 'Medical & Sports Science', icon: <Briefcase className="h-6 w-6" /> },
    { name: 'Volunteer & Support Staff', icon: <Users className="h-6 w-6" /> },
  ];

  const perks = [
    { name: 'Meet Star Players', icon: <Star className="h-6 w-6 text-yellow-400" /> },
    { name: 'Launch Event', icon: <Mic className="h-6 w-6 text-purple-400" /> },
    { name: 'VIP After Party', icon: <PartyPopper className="h-6 w-6 text-pink-400" /> },
    { name: 'Success Party', icon: <Trophy className="h-6 w-6 text-green-400" /> },
    { name: 'Side Event', icon: <Rocket className="h-6 w-6 text-blue-400" /> },
    { name: 'Prize Distribution', icon: <Award className="h-6 w-6 text-yellow-400" /> },
  ];

  return (
    <>
      <Helmet>
        <title>Turbo Crew House 2025 | Turbo Cricket League</title>
        <meta name="description" content="Join the Turbo Crew House 2025! A unique opportunity for college students to gain real-world experience in sports management, media, tech, and more." />
      </Helmet>

      <div className="pt-24">
        <Section className="!pt-0 md:!pt-20">
          <div className="absolute inset-0 h-full w-full overflow-hidden z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-20"
              src="https://cdn.hostinger.com/videos/hs/website-builder/video-background-5.mp4"
              type="video/mp4"
            ></video>
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-8xl font-black mb-4"
            >
              <span className="cricket-text-gradient">Turbo Crew House 2025</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Learn, earn, and enjoy at the same time. A once-in-a-lifetime adventure for college students to gain real-world exposure in the world of professional cricket.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex justify-center items-center gap-4"
            >
              <a href={formUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="cricket-gradient text-lg font-bold pulse-glow">
                  Apply Now & Join The Crew!
                </Button>
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="bg-transparent border-green-500 text-green-500 hover:bg-green-500 hover:text-white">
                  <MessageSquare className="mr-2 h-5 w-5" /> Join WhatsApp
                </Button>
              </a>
            </motion.div>
          </div>
        </Section>

        <Section>
          <div className="container mx-auto px-4">
            <SectionTitle>The Journey & Timeline</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-8">
                <InfoCard icon={<Calendar className="h-8 w-8" />} title="Phase 1 (Hybrid)">
                  <p className="font-bold text-white">1 Oct – 31 Oct</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Work in your domain of interest in hybrid mode.</li>
                    <li>Weekly team meetups to collaborate, learn & share progress.</li>
                  </ul>
                </InfoCard>
                <InfoCard icon={<Users className="h-8 w-8" />} title="Phase 2 (Offline)">
                  <p className="font-bold text-white">1 Nov – 30 Nov</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Live and work together in a Turbo Crew House style setup.</li>
                    <li>Choice to travel Pan-India with the league crew. ✈️</li>
                    <li>Loads of gifts like bats, balls, and exclusive merch. 🎁</li>
                  </ul>
                </InfoCard>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img alt="A small, focused group of diverse young professionals collaborating around a table in a modern, well-lit office" class="rounded-lg shadow-2xl cricket-shadow" src="https://images.unsplash.com/photo-1690191886622-fd8d6cda73bd" />
              </motion.div>
            </div>
             <div className="text-center mt-12">
                <p className="text-yellow-300 font-bold text-xl border-2 border-dashed border-yellow-400 rounded-lg p-4 inline-block glass-effect">
                  Applications Deadline: 25th September 2025
                </p>
            </div>
          </div>
        </Section>

        <Section>
          <div className="container mx-auto px-4">
            <SectionTitle>Teams You Can Apply For</SectionTitle>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {teams.map((team, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-effect p-6 rounded-lg text-center hover:bg-purple-500/20 hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                >
                  <div className="text-purple-400 mb-3 inline-block">{team.icon}</div>
                  <p className="font-semibold text-white">{team.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        <Section>
          <div className="container mx-auto px-4">
            <SectionTitle>Awards & The Dream Team</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img alt="Excited team members celebrating success with a trophy in a dynamic office environment" class="rounded-lg shadow-2xl cricket-shadow" src="https://images.unsplash.com/photo-1671437368609-127461644c28" />
              </motion.div>
              <div className="space-y-8">
                <InfoCard icon={<Award className="h-8 w-8" />} title="Dream Team 2025">
                  <p>The best performer from every department will be awarded and inducted into the official Dream Team 2025.</p>
                </InfoCard>
                <InfoCard icon={<Gift className="h-8 w-8" />} title="Top Performer Rewards">
                  <ul className="list-disc list-inside space-y-1">
                    <li>Directly hired into the Turbo Cricket League team.</li>
                    <li>Receive a salary for the next 2 months.</li>
                    <li>Win from a ₹50,000 prize pool + exclusive goodies.</li>
                  </ul>
                </InfoCard>
              </div>
            </div>
          </div>
        </Section>

        <Section>
          <div className="container mx-auto px-4">
            <SectionTitle>Exclusive VIP Perks</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 text-center">
              {perks.map((perk, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-effect p-6 rounded-lg hover:bg-purple-500/20 hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="mb-3 inline-block">{perk.icon}</div>
                  <p className="font-semibold text-white text-sm">{perk.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>
      </div>
    </>
  );
};

export default TurboCrewHousePage;