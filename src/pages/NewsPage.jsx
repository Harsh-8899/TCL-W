import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Calendar, ArrowRight } from 'lucide-react';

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

const NewsCard = ({ title, date, excerpt, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, type: 'spring' }}
    viewport={{ once: true }}
    className="glass-effect rounded-xl overflow-hidden neon-shadow"
  >
    <div className="p-6">
      <div className="flex items-center text-sm text-gray-400 mb-2">
        <Calendar className="h-4 w-4 mr-2" />
        <span>{date}</span>
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-300 mb-4">{excerpt}</p>
      <Button variant="link" className="p-0 text-blue-400 hover:text-blue-300">
        Read More <ArrowRight className="h-4 w-4 ml-2" />
      </Button>
    </div>
  </motion.div>
);

const NewsPage = () => {
  const articles = [
    {
      title: "TCL Announces Nationwide Trials for 2025-26 Season",
      date: "October 01, 2025",
      excerpt: "The search for India's next cricket superstar begins! Turbo Cricket League has officially opened registrations for its nationwide trials...",
    },
    {
      title: "Former International Stars Join TCL as Mentors",
      date: "September 25, 2025",
      excerpt: "In a major boost for young talent, several former international cricketers have joined the TCL mentorship panel to guide the next generation.",
    },
    {
      title: "Franchise Auction Sets New Records",
      date: "September 18, 2025",
      excerpt: "The Grand Player Auction was a massive success, with franchises spending big to build their dream teams for the upcoming season.",
    },
  ];

  return (
    <PageTransition>
      <Helmet>
        <title>News & Media - Turbo Cricket League</title>
        <meta name="description" content="Stay updated with the latest news, announcements, and media coverage from the Turbo Cricket League." />
      </Helmet>
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <SectionTitle description="The latest updates, announcements, and stories from the heart of the Turbo Cricket League.">
            News & Media
          </SectionTitle>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <NewsCard key={index} {...article} delay={index * 0.1} />
            ))}
          </div>
          
          <div className="text-center mt-16">
             <Button size="lg" variant="outline" className="text-base font-bold px-8 py-6 border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white h-14">
                Load More Articles
              </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default NewsPage;