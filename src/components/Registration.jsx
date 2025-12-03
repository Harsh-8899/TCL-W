import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Lock, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';

const Registration = () => {
  const { toast } = useToast();
  const { signUp } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    position: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!supabase) {
      toast({ title: "Registration Unavailable", description: "The database is not connected. Please try again later.", variant: "destructive" });
      return;
    }
    setIsLoading(true);

    const { data: signUpData, error: signUpError } = await signUp(formData.email, formData.password, {
      data: {
        full_name: formData.fullName,
      }
    });

    if (signUpError) {
      setIsLoading(false);
      return;
    }
    
    if (signUpData.user) {
        const registration_id = Math.floor(10000000 + Math.random() * 90000000).toString();
        
        const { error: profileError } = await supabase.from('profiles').insert({
            id: signUpData.user.id,
            full_name: formData.fullName,
            phone: formData.phone,
            playing_position: formData.position,
            registration_id: registration_id
        });

        if (profileError) {
            toast({ title: "Registration Failed", description: `Could not save profile: ${profileError.message}`, variant: "destructive" });
        } else {
            toast({
              title: "Registration Almost Complete!",
              description: `Please check your email to verify your account. Your Registration ID is ${registration_id}.`,
              duration: 9000,
            });
            setFormData({ fullName: '', email: '', phone: '', password: '', position: '' });
        }
    } else {
        toast({ title: "Registration Error", description: "Could not retrieve user details after sign up.", variant: "destructive" });
    }
  
    setIsLoading(false);
  };

  return (
    <section id="register" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <span className="cricket-text-gradient">JOIN THE</span>
            <br />
            <span className="text-white">REVOLUTION</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to showcase your talent? Register now and become part of cricket history!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-effect rounded-2xl p-8 cricket-shadow">
              <form onSubmit={handleRegister} className="space-y-6">
                <h3 className="text-2xl font-bold text-center text-white">Player Registration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold mb-2"><User className="inline h-4 w-4 mr-2" /> Full Name *</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your full name" required />
                  </div>
                   <div>
                    <label className="block text-white font-semibold mb-2"><Phone className="inline h-4 w-4 mr-2" /> Phone Number *</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 rounded-l-lg bg-white/20 border border-r-0 border-white/20 text-white">+91</span>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-3 rounded-r-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your 10-digit phone number" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2"><Mail className="inline h-4 w-4 mr-2" /> Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Enter your email" required />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2"><Lock className="inline h-4 w-4 mr-2" /> Password *</label>
                    <input type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Create a password" required />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-white font-semibold mb-2"><Trophy className="inline h-4 w-4 mr-2" /> Playing Position *</label>
                    <select name="position" value={formData.position} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400" required>
                      <option value="">Select position</option>
                      <option value="batsman">Batsman</option>
                      <option value="bowler">Bowler</option>
                      <option value="all-rounder">All-rounder</option>
                      <option value="wicket-keeper">Wicket Keeper</option>
                    </select>
                  </div>
                </div>
                <motion.div className="text-center pt-6" whileHover={{ scale: 1.02 }}>
                  <Button type="submit" size="lg" className="cricket-gradient hover:scale-105 transition-transform text-lg font-bold px-12 py-4 pulse-glow" disabled={isLoading}>
                    <Trophy className="mr-2 h-5 w-5" />
                    {isLoading ? 'Registering...' : 'Register for TCL'}
                  </Button>
                </motion.div>
              </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Registration;