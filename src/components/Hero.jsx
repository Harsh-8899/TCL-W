import React from 'react';
import { motion } from 'framer-motion';
import { Play, Star, Users, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
const Hero = () => {
  const scrollToRegister = () => {
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 cricket-gradient rounded-full blur-xl floating-animation"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 cricket-gradient rounded-full blur-xl floating-animation" style={{
        animationDelay: '2s'
      }}></div>
        <div className="absolute top-1/2 left-1/2 w-60 h-60 cricket-gradient rounded-full blur-2xl floating-animation" style={{
        animationDelay: '4s'
      }}></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div initial={{
        opacity: 0,
        y: 50
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1
      }} className="max-w-4xl mx-auto">
          <motion.h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight" initial={{
          scale: 0.8
        }} animate={{
          scale: 1
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }}>
            <span className="cricket-text-gradient">TURBO</span>
            <br />
            <span className="text-white">CRICKET LEAGUE</span>
          </motion.h1>

          <motion.p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.5
        }}>
            India's Most Electrifying Cricket Championship is Here! Join the Revolution and Play with the Best!
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12" initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.7
        }}>
            <Button onClick={scrollToRegister} size="lg" className="cricket-gradient hover:scale-105 transition-transform text-lg font-bold px-8 py-4 pulse-glow">
              <Trophy className="mr-2 h-5 w-5" />
              Register Now
            </Button>
            <Button variant="outline" size="lg" className="border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black transition-all text-lg font-bold px-8 py-4">
              <Play className="mr-2 h-5 w-5" />
              Watch Highlights
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 1
        }}>
            <div className="glass-effect rounded-xl p-6 cricket-shadow">
              <Users className="h-8 w-8 text-purple-400 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-white">50,000+</h3>
              <p className="text-gray-300">Registered Players</p>
            </div>
            <div className="glass-effect rounded-xl p-6 cricket-shadow">
              <Star className="h-8 w-8 text-purple-400 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-white">16 Teams</h3>
              <p className="text-gray-300">Elite Franchises</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Hero Image */}
        <motion.div className="mt-16" initial={{
        opacity: 0,
        scale: 0.8
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        delay: 1.2,
        duration: 0.8
      }}>
          <img className="mx-auto rounded-2xl cricket-shadow max-w-4xl w-full floating-animation" alt="Cricket players in action during Turbo Cricket League match" src="https://horizons-cdn.hostinger.com/6572ccdf-9210-49a9-bd4d-3ced5c3b9150/unnamed-l9nUF.png" />
        </motion.div>
      </div>
    </section>;
};
export default Hero;