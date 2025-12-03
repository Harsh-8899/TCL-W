import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Trophy, Hash, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from "@/components/ui/use-toast";

const LeadRegistrationForm = ({ onSuccess }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    mobile: '',
    email: '',
    role: '',
    district: '',
    state: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    if (!supabase) {
      setError("Registration is currently unavailable. Please try again later.");
      toast({
        title: "Error",
        description: "Registration is currently unavailable.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);

    const { error: insertError } = await supabase.from('player_leads').insert([
      { 
        name: formData.name,
        age: parseInt(formData.age, 10),
        mobile: formData.mobile,
        email: formData.email,
        role: formData.role,
        district: formData.district,
        state: formData.state,
      }
    ]);

    setIsLoading(false);

    if (insertError) {
      setError(`Submission Failed: ${insertError.message}`);
      toast({
        title: "Submission Failed",
        description: insertError.message,
        variant: "destructive",
      });
    } else {
      setFormData({ name: '', age: '', mobile: '', email: '', role: '', district: '', state: '' });
      if (onSuccess) onSuccess();
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="glass-effect rounded-2xl p-8 cricket-shadow">
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-semibold mb-2"><User className="inline h-4 w-4 mr-2" /> Player's Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your full name" required />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2"><Hash className="inline h-4 w-4 mr-2" /> Age *</label>
                  <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your age" required />
                </div>
                 <div>
                  <label className="block text-white font-semibold mb-2"><Phone className="inline h-4 w-4 mr-2" /> Mobile No. *</label>
                  <input type="tel" name="mobile" value={formData.mobile} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your 10-digit mobile number" required />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2"><Mail className="inline h-4 w-4 mr-2" /> Email ID *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your email" required />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2"><MapPin className="inline h-4 w-4 mr-2" /> District *</label>
                  <input type="text" name="district" value={formData.district} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your district" required />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2"><MapPin className="inline h-4 w-4 mr-2" /> State *</label>
                  <input type="text" name="state" value={formData.state} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your state" required />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-white font-semibold mb-2"><Trophy className="inline h-4 w-4 mr-2" /> Role *</label>
                  <select name="role" value={formData.role} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400" required>
                    <option value="">Select your role</option>
                    <option value="Batsman">Batsman</option>
                    <option value="Bowler">Bowler</option>
                    <option value="All-rounder">All-rounder</option>
                    <option value="Wicketkeeper">Wicketkeeper</option>
                  </select>
                </div>
              </div>
              {error && <p className="text-red-400 text-center mt-4">{error}</p>}
              <motion.div className="text-center pt-6" whileHover={{ scale: 1.02 }}>
                <Button type="submit" size="lg" className="cricket-gradient hover:scale-105 transition-transform text-lg font-bold px-12 py-4 pulse-glow" disabled={isLoading}>
                  <Trophy className="mr-2 h-5 w-5" />
                  {isLoading ? 'Submitting...' : 'Submit for Free Trial'}
                </Button>
              </motion.div>
            </form>
        </div>
      </motion.div>
    </>
  );
};

export default LeadRegistrationForm;