import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileText, Map, Dumbbell, ClipboardList, Trophy, DollarSign, Users, GitBranch, Star } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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
    initial={{ opacity: 0, y: -50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, type: 'spring' }}
    className="text-center mb-12 md:mb-20"
  >
    <h1 className="text-5xl md:text-7xl font-black mb-4">
      <span className="neon-text-gradient">{children}</span>
    </h1>
    <p className="text-lg text-gray-300 max-w-3xl mx-auto">Your step-by-step guide from registration to lifting the trophy. This is where your professional journey begins.</p>
  </motion.div>
);

const JourneyStep = ({ icon, title, description, delay, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, type: 'spring' }}
    viewport={{ once: true }}
    className="relative flex items-start"
  >
    <div className="flex flex-col items-center mr-6">
      <div className="w-20 h-20 rounded-full neon-gradient flex items-center justify-center text-white neon-shadow z-10 flex-shrink-0">
        {icon}
      </div>
      <div className="w-1 h-full bg-purple-500/30 mt-2"></div>
    </div>
    <div className="glass-effect rounded-xl p-6 flex-1">
      <h3 className="text-3xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-300 mb-4">{description}</p>
      {children}
    </div>
  </motion.div>
);

const PlayerJourneyPage = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>Player Journey - Turbo Cricket League</title>
        <meta name="description" content="Follow the step-by-step journey from registration to the grand tournament in the Turbo Cricket League." />
      </Helmet>
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <SectionTitle>The Path to Glory</SectionTitle>
          
          <div className="space-y-12 max-w-4xl mx-auto">
            <JourneyStep icon={<FileText size={40} />} title="Step 1: Registration" description="Your journey starts with a simple online registration. Secure your spot for the trials." delay={0.1}>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Details</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-3 text-gray-400">
                      <li className="flex items-center"><DollarSign className="h-5 w-5 text-green-400 mr-3" /> <strong>Fee:</strong> ₹300 (Payable at trial ground)</li>
                      <li className="flex items-center"><Users className="h-5 w-5 text-blue-400 mr-3" /> <strong>Gender:</strong> Male Only</li>
                      <li className="flex items-center"><GitBranch className="h-5 w-5 text-purple-400 mr-3" /> <strong>Age Categories:</strong> U16 | U19 | U21 | U23</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </JourneyStep>

            <JourneyStep icon={<Map size={40} />} title="Step 2: All India Trials" description="Showcase your skills in front of expert selectors at our nationwide trials." delay={0.2}>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Selection Criteria</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 text-gray-400">
                      <p><strong>Batsman:</strong> Score 10 runs.</p>
                      <p><strong>Bowler:</strong> Defend 8 runs.</p>
                      <p><strong>All-Rounder:</strong> Achieve any two: 10 runs / 1 wicket / Defend 8 runs.</p>
                      <p className="mt-4 font-semibold text-white">Top 400 players qualify for the next stage!</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </JourneyStep>

            <JourneyStep icon={<Dumbbell size={40} />} title="Step 3: High-Performance Camp" description="The top 400 players attend a fully-organized, 1-week camp with elite coaching." delay={0.3}>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Camp Highlights</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-3 text-gray-400 list-disc list-inside">
                      <li>Stay & meals included.</li>
                      <li>Professional fitness & skills sessions.</li>
                      <li>Mentorship by renowned coaches.</li>
                      <li>2 official matches per player to prove your mettle.</li>
                      <li className="mt-4 font-semibold text-white">Top 200 performers advance to the auction!</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </JourneyStep>

            <JourneyStep icon={<ClipboardList size={40} />} title="Step 4: The Player Auction" description="The top 200 players enter the Grand Player Auction, where 8 franchises will bid for you." delay={0.4}>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Auction Details</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-3 text-gray-400">
                      <li className="flex items-center"><DollarSign className="h-5 w-5 text-yellow-400 mr-3" /> <strong>Base Price:</strong> ₹15,000</li>
                      <li className="flex items-center"><Star className="h-5 w-5 text-pink-400 mr-3" /> <strong>Max Bid:</strong> Up to ₹5,00,000</li>
                      <li className="flex items-center"><Trophy className="h-5 w-5 text-blue-400 mr-3" /> <strong>Outcome:</strong> Professional contracts & media exposure.</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </JourneyStep>

            <JourneyStep icon={<Trophy size={40} />} title="Step 5: The Grand Tournament" description="Live your dream. Compete in a national-level tournament with full media coverage." delay={0.5}>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Tournament Format</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-400">8 Franchises compete in league + knockout stages. The final match will be held in a prestigious International Stadium. We provide your kit, accommodation, and medical support. Your only job is to PLAY & PERFORM.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </JourneyStep>
          </div>

          <motion.div 
            className="text-center mt-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 text-white">Ready to Start?</h2>
            <p className="text-lg text-gray-300 mb-8">Your journey from gully to glory is just one click away.</p>
            <Link to="/#register" onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}>
              <Button size="lg" className="neon-gradient text-lg font-bold px-10 py-8 pulse-glow h-16">
                Register For Trials Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default PlayerJourneyPage;