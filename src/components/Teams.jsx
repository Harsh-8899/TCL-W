import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const Teams = () => {
  const teams = [
    { name: "Mumbai Mavericks", city: "Mumbai", color: "from-blue-600 to-blue-800" },
    { name: "Delhi Warriors", city: "Delhi", color: "from-red-600 to-red-800" },
    { name: "Chennai Gladiators", city: "Chennai", color: "from-yellow-600 to-yellow-800" },
    { name: "Kolkata Kings", city: "Kolkata", color: "from-purple-600 to-purple-800" },
    { name: "Bangalore Thunderbolts", city: "Bangalore", color: "from-green-600 to-green-800" },
    { name: "Lucknow Leopards", city: "Lucknow", color: "from-cyan-600 to-cyan-800" },
    { name: "Chandigarh Lions", city: "Chandigarh", color: "from-pink-600 to-pink-800" },
    { name: "Jaipur Stallions", city: "Jaipur", color: "from-indigo-600 to-indigo-800" },
  ];

  return (
    <section id="teams" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <span className="cricket-text-gradient">ELITE</span>
            <br />
            <span className="text-white">FRANCHISES</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Meet the 8 powerhouse teams competing for cricket supremacy in the Turbo Cricket League
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {teams.map((team, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="glass-effect rounded-xl overflow-hidden cricket-shadow hover:scale-105 transition-transform"
            >
              <div className={`h-32 bg-gradient-to-br ${team.color} relative flex items-center justify-center`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <Trophy className="h-12 w-12 text-white/50" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white">{team.name}</h3>
                  <p className="text-gray-200">{team.city}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="glass-effect rounded-xl p-8 max-w-2xl mx-auto cricket-shadow">
            <h3 className="text-2xl font-bold text-white mb-4">Team Auction: Coming January 2026!</h3>
            <p className="text-gray-300 mb-6">
              The inaugural TCL auction is set for January 2026. Watch as teams bid for the best talent in cricket and build their squads for the first season.
            </p>
            <div className="flex justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold cricket-text-gradient">₹5Cr</div>
                <div className="text-sm text-gray-300">Max Budget</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold cricket-text-gradient">400+</div>
                <div className="text-sm text-gray-300">Players Pool</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Teams;