import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Star } from 'lucide-react';

const SelectionProcess = () => {
    const categories = [
    {
      name: "Under 14",
    },
    {
      name: "Under 16",
    },
    {
      name: "Under 19",
    },
    {
      name: "Under 21",
    }
  ];

  return (
    <section id="selection-process" className="py-20 bg-slate-900/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-900 -z-10">
          <img  class="w-full h-full object-cover opacity-5" alt="Blueprint of a cricket field strategy" src="https://images.unsplash.com/photo-1646282814550-f521d9b57a59" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/90 to-slate-900/50"></div>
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
            <span className="cricket-text-gradient">THE PATH TO GLORY</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A clear pathway to success for every age group. Find your category and start your journey to become a legend.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-xl cricket-shadow h-full flex flex-col justify-center items-center"
            >
              <h3 className="text-3xl font-bold cricket-text-gradient mb-6 text-center">{category.name}</h3>
              <div className="flex flex-col items-center justify-center flex-grow">
                <ShieldCheck className="h-12 w-12 text-green-400 mb-4" />
                <p className="text-white text-lg font-semibold text-center">
                  Equal Opportunity for All
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectionProcess;