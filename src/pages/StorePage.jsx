import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ProductsList from '@/components/ProductsList';
import { Store } from 'lucide-react';

const StorePage = () => {
  return (
    <>
      <Helmet>
        <title>Official Store - Turbo Cricket League</title>
        <meta name="description" content="Shop official merchandise from the Turbo Cricket League. Get your team jerseys, accessories, and more!" />
      </Helmet>
      <div className="relative pt-24 pb-20">
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-slate-900 to-transparent -z-10"></div>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <Store className="mx-auto h-16 w-16 text-purple-400 mb-4" />
            <h1 className="text-5xl md:text-7xl font-black mb-4">
              <span className="cricket-text-gradient">Official TCL Store</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Get your official Turbo Cricket League gear and support your favorite teams.
            </p>
          </motion.div>
          <ProductsList />
        </div>
      </div>
    </>
  );
};

export default StorePage;