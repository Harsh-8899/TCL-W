import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle, Home } from 'lucide-react';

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

const SuccessPage = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>Registration Successful - Turbo Cricket League</title>
        <meta name="description" content="Your registration for the Turbo Cricket League trials is successful." />
      </Helmet>
      
      <div className="min-h-screen flex items-center justify-center text-center px-4 pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
            <img class="w-full h-full object-cover opacity-10" alt="Confetti falling in a brightly lit celebration environment" src="https://images.unsplash.com/photo-1432042927273-e1e0a9261da2" />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background"></div>
        </div>
        <motion.div 
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          <CheckCircle className="h-24 w-24 text-green-400 mx-auto mb-6" />
          <h1 className="text-5xl md:text-7xl font-black mb-4 neon-text-gradient">Registration Successful!</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Thank you for registering with Turbo Cricket League! We've received your details. Our team will review your application and get in touch with you shortly with the next steps for the trials.
          </p>
          <p className="text-lg text-white mb-10">Welcome to the first step of your journey from <span className="font-bold">Gully to Glory!</span></p>
          <Link to="/">
            <Button size="lg" className="neon-gradient text-lg font-bold px-8 py-4">
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default SuccessPage;