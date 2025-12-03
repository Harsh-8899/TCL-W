import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Trophy } from 'lucide-react';

const Schedule = () => {
    const [matches] = useState([
        { date: "January 20, 2026", time: "7:30 PM IST", team1: "Kolkata Kings", team2: "Lucknow Leopards", type: "League Match" },
        { date: "January 21, 2026", time: "3:30 PM IST", team1: "Jaipur Stallions", team2: "Bangalore Thunderbolts", type: "League Match" },
        { date: "February 1, 2026", time: "7:30 PM IST", team1: "Chennai Gladiators", team2: "Bangalore Thunderbolts", type: "League Match" },
        { date: "February 3, 2026", time: "3:30 PM IST", team1: "Lucknow Leopards", team2: "Chennai Gladiators", type: "League Match" },
        { date: "February 5, 2026", time: "7:30 PM IST", team1: "Chennai Gladiators", team2: "Chandigarh Lions", type: "League Match" },
        { date: "February 6, 2026", time: "3:30 PM IST", team1: "Jaipur Stallions", team2: "Kolkata Kings", type: "League Match" },
        { date: "February 9, 2026", time: "3:30 PM IST", team1: "Jaipur Stallions", team2: "Chandigarh Lions", type: "League Match" },
        { date: "February 9, 2026", time: "3:30 PM IST", team1: "Delhi Warriors", team2: "Mumbai Mavericks", type: "League Match" },
        { date: "February 12, 2026", time: "3:30 PM IST", team1: "Lucknow Leopards", team2: "Mumbai Mavericks", type: "League Match" },
        { date: "February 17, 2026", time: "3:30 PM IST", team1: "Kolkata Kings", team2: "Bangalore Thunderbolts", type: "League Match" },
        { date: "February 20, 2026", time: "3:30 PM IST", team1: "Jaipur Stallions", team2: "Mumbai Mavericks", type: "League Match" },
        { date: "February 22, 2026", time: "7:30 PM IST", team1: "Kolkata Kings", team2: "Delhi Warriors", type: "League Match" },
        { date: "Late Feb 2026", time: "7:30 PM IST", team1: "TBD", team2: "TBD", type: "Semi Final 1" },
        { date: "Late Feb 2026", time: "7:30 PM IST", team1: "TBD", team2: "TBD", type: "Semi Final 2" },
        { date: "End of Feb 2026", time: "7:30 PM IST", team1: "TBD", team2: "TBD", type: "Grand Final" }
    ]);


  const phases = [
    {
      phase: "Auction",
      duration: "Early Jan 2026",
      description: "Team auctions and squad finalization"
    },
    {
      phase: "League Phase",
      duration: "Jan - Feb 2026",
      description: "Round-robin matches between all teams"
    },
    {
      phase: "Playoffs",
      duration: "Late Feb 2026",
      description: "Semi-finals and Grand Final"
    }
  ];

  return (
    <section id="schedule" className="py-20 relative overflow-hidden">
       <div className="absolute inset-0 bg-gray-900 -z-10">
          <img  class="w-full h-full object-cover opacity-10" alt="Abstract pattern of cricket ball stitches" src="https://images.unsplash.com/photo-1486232694918-a0e86897c19d" />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/80 to-gray-900"></div>
      </div>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <span className="cricket-text-gradient">TOURNAMENT</span>
            <br />
            <span className="text-white">SCHEDULE</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Mark your calendars for January & February 2026! Here's when the cricket action unfolds.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-8">Tournament Phases</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect rounded-xl p-6 text-center cricket-shadow"
              >
                <div className="w-12 h-12 cricket-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{phase.phase}</h4>
                <p className="text-purple-400 font-semibold mb-2">{phase.duration}</p>
                <p className="text-gray-300 text-sm">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-white text-center mb-8">Key Matches</h3>
          <div className="space-y-4">
            {matches.map((match, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect rounded-xl p-4 md:p-6 cricket-shadow hover:scale-[1.02] transition-transform"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1 mb-4 md:mb-0">
                     <div className="flex items-center space-x-2 mb-2">
                      <Trophy className="h-5 w-5 text-purple-400" />
                      <span className="text-purple-400 font-semibold">{match.type}</span>
                    </div>
                    <div className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center flex-wrap">
                      <span>{match.team1}</span>
                      <span className="text-gray-400 mx-2 text-sm vs-text">vs</span> 
                      <span>{match.team2}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-gray-300 text-sm">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{match.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{match.time}</span>
                    </div>
                     <div className="hidden md:block cricket-gradient text-white px-3 py-1 rounded-md font-semibold text-center text-xs">
                      Live on TV
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Schedule;