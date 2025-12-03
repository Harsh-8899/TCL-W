import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trophy, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-3">
      <motion.a
        href="https://chat.whatsapp.com/FcZDOq05yAt9Otycsxw46n"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Button size="icon" className="rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 shadow-lg">
          <MessageCircle className="h-7 w-7" />
        </Button>
      </motion.a>
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Link to="/register">
          <Button size="icon" className="rounded-full w-14 h-14 neon-gradient pulse-glow shadow-lg">
            <Trophy className="h-7 w-7" />
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default FloatingButtons;