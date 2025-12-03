import React from 'react';
import { Helmet } from 'react-helmet';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import PlayerJourneyPage from '@/pages/PlayerJourneyPage';
import AuctionPage from '@/pages/AuctionPage';
import NewsPage from '@/pages/NewsPage';
import ContactPage from '@/pages/ContactPage';
import CareersPage from '@/pages/CareersPage';
import { AnimatePresence } from 'framer-motion';

function App() {
  const location = useLocation();

  return (
    <div className="bg-background text-white min-h-screen flex flex-col">
      <Helmet>
        <title>Turbo Cricket League - From Gully to Glory</title>
        <meta name="description" content="Join Turbo Cricket League, India's fastest-growing grassroots cricket platform. Register for trials, get scouted, and earn franchise contracts worth up to ₹5 Lakhs." />
        <meta property="og:title" content="Turbo Cricket League - From Gully to Glory" />
        <meta property="og:description" content="Nationwide player hunt for U16, U19, U21, and U23 cricketers. Your journey to professional cricket starts here." />
        <meta property="og:type" content="website" />
        <meta name="keywords" content="cricket trials, cricket registration, cricket league, Turbo Cricket League, player auction, cricket talent hunt" />
      </Helmet>
      
      <Header />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/journey" element={<PlayerJourneyPage />} />
            <Route path="/auction" element={<AuctionPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/careers" element={<CareersPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;