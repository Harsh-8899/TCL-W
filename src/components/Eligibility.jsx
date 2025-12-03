import React from 'react';
import { motion } from 'framer-motion';
import { Users, FileText, IndianRupee, Map } from 'lucide-react';

const Eligibility = () => {
  return (
    <section id="eligibility" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <span className="cricket-text-gradient">WHO CAN</span>
            <br />
            <span className="text-white">REGISTER?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to know about joining the Turbo Cricket League.
          </p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8 cricket-shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Users className="h-8 w-8 text-purple-400 mr-4" />
                <h3 className="text-2xl font-bold text-white">Eligibility</h3>
              </div>
              <p className="text-gray-300">
                Turbo Cricket League is open to anyone aged 12 years or older. Whether you’re a budding cricket enthusiast or an experienced player, this league provides a platform for individuals of all skill levels to showcase their talent and passion for the sport.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <FileText className="h-8 w-8 text-purple-400 mr-4" />
                <h3 className="text-2xl font-bold text-white">Registration Process</h3>
              </div>
              <p className="text-gray-300">
                To kickstart your cricketing journey with Turbo Cricket League, simply use the registration form on our official website. You'll find a straightforward registration process that allows you to sign up quickly and easily.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <IndianRupee className="h-8 w-8 text-purple-400 mr-4" />
                <h3 className="text-2xl font-bold text-white">Fees and Categories</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Upon registration, players are required to pay a nominal fee to participate in the league. The registration fee varies based on the player’s role within the team.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center"><span className="font-bold text-white mr-2">Batsmen & Bowlers:</span> INR 1500</li>
                <li className="flex items-center"><span className="font-bold text-white mr-2">All-rounders & Wicketkeepers:</span> INR 2000</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Map className="h-8 w-8 text-purple-400 mr-4" />
                <h3 className="text-2xl font-bold text-white">Trial Details</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Trials for Turbo Cricket League are conducted nationwide across 23 states. Players are categorized based on their age into different groups to ensure fair competition:
              </p>
              <div className="flex flex-wrap gap-2">
                  <span className="bg-purple-500/30 text-purple-300 text-sm font-semibold px-3 py-1 rounded-full">Under 14</span>
                  <span className="bg-purple-500/30 text-purple-300 text-sm font-semibold px-3 py-1 rounded-full">Under 16</span>
                  <span className="bg-purple-500/30 text-purple-300 text-sm font-semibold px-3 py-1 rounded-full">Under 19</span>
                  <span className="bg-purple-500/30 text-purple-300 text-sm font-semibold px-3 py-1 rounded-full">Under 23</span>
                  <span className="bg-purple-500/30 text-purple-300 text-sm font-semibold px-3 py-1 rounded-full">Above 23</span>
              </div>
            </motion.div>
          </div>
          <motion.div
            className="mt-12 text-center text-gray-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <p>By following these steps, individuals, regardless of their age or experience level, can easily become a part of the Turbo Cricket League and take their first step towards a promising cricketing journey.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Eligibility;