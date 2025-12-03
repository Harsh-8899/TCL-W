import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LeadRegistrationForm from '@/components/LeadRegistrationForm';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const TrialRegistrationPage = () => {
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);

    const handleSuccess = () => {
      setShowSuccessDialog(true);
    };

  return (
    <>
      <Helmet>
        <title>Free Trial Registration - Turbo Cricket League</title>
        <meta name="description" content="Register for free trials with the Turbo Cricket League and showcase your talent. Your journey to professional cricket starts here." />
      </Helmet>
      
      <div className="pt-24 pb-12">
        <section id="free-trial-registration" className="py-16 relative overflow-hidden">
           <div className="absolute inset-0 bg-gray-900 -z-10">
              <img  class="w-full h-full object-cover opacity-10" alt="A young cricketer practicing in the nets" src="https://images.unsplash.com/photo-1650970046164-2cb533a4aa67" />
              <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/80 to-gray-900"></div>
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-6xl font-black mb-4">
                <span className="cricket-text-gradient">YOUR JOURNEY</span>
                <br />
                <span className="text-white">STARTS HERE</span>
              </h1>
              <p className="text-2xl font-bold text-green-400 mb-4">
                Registration Fee: <span className="line-through text-gray-400">₹700</span> ₹0 (Limited Time)
              </p>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                The Turbo Cricket League is India's biggest talent hunt. This is your shot at the big leagues! Fill out the form below to get a chance to be selected for our upcoming trials, completely free of charge. We provide a fair, transparent platform for every aspiring cricketer.
              </p>
            </motion.div>

            <LeadRegistrationForm onSuccess={handleSuccess} />

             <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-center mt-16"
            >
                <h2 className="text-3xl md:text-5xl font-black mb-4">
                    <span className="cricket-text-gradient">Why Register?</span>
                </h2>
                <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
                    Discover the unparalleled advantages of joining the Turbo Cricket League.
                </p>
                <motion.div whileHover={{ scale: 1.05 }}>
                    <Button asChild size="lg" className="cricket-gradient text-lg font-bold px-12 py-7 pulse-glow">
                        <Link to="/league-advantages">Explore League Advantages</Link>
                    </Button>
                </motion.div>
            </motion.div>
          </div>
        </section>
      </div>

       <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md bg-slate-800 border-green-500 text-white">
          <DialogHeader>
            <div className="flex justify-center mb-4">
                <CheckCircle className="h-16 w-16 text-green-400"/>
            </div>
            <DialogTitle className="text-center text-2xl font-bold">Form Submitted Successfully!</DialogTitle>
          </DialogHeader>
          <DialogDescription className="text-center text-gray-300">
            We've received your trial registration. The next step is to create your player account to track your progress.
          </DialogDescription>
          <div className="flex justify-center mt-4">
              <Button onClick={() => setShowSuccessDialog(false)} variant="outline" className="mr-4">Close</Button>
              <Button asChild className="cricket-gradient">
                  <Link to="/register-login">Create Account</Link>
              </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TrialRegistrationPage;