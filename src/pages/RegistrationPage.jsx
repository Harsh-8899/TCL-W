import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Hash, MapPin, Trophy, ShieldCheck, DollarSign, Tv, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from 'react-router-dom';

const RAZORPAY_KEY_ID = 'YOUR_RAZORPAY_KEY_ID'; // IMPORTANT: Replace with your actual Razorpay Key ID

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

const RegistrationPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    mobile: '',
    email: '',
    role: '',
    district: '',
    state: '',
    referral_code: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (RAZORPAY_KEY_ID === 'YOUR_RAZORPAY_KEY_ID') {
        toast({
            title: "Payment Gateway Not Configured",
            description: "Please ask the admin to provide their Razorpay Key ID to enable payments.",
            variant: "destructive",
        });
        setIsLoading(false);
        return;
    }

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: 3500 * 100, // Amount in paise
      currency: "INR",
      name: "Turbo Cricket League",
      description: "Registration Fee",
      image: "https://horizons-cdn.hostinger.com/6572ccdf-9210-49a9-bd4d-3ced5c3b9150/7ebfd12edbfb9190c64bb8fcc9d3c77b.png",
      handler: async (response) => {
        const { error: dbError } = await supabase.from('player_leads').insert([
          { 
            name: formData.name,
            age: parseInt(formData.age, 10),
            mobile: formData.mobile,
            email: formData.email,
            role: formData.role,
            district: formData.district,
            state: formData.state,
            referral_code: formData.referral_code,
            payment_status: 'paid',
            payment_id: response.razorpay_payment_id,
          }
        ]);

        if (dbError) {
          toast({ title: "Database Error", description: `Payment was successful, but we couldn't save your data. Please contact support. Payment ID: ${response.razorpay_payment_id}`, variant: "destructive" });
          setIsLoading(false);
        } else {
          toast({
            title: "Registration Submitted!",
            description: "Payment successful! We've received your details.",
          });
          navigate('/success');
        }
      },
      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.mobile,
      },
      theme: {
        color: "#8b5cf6",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (response){
        toast({
            title: "Payment Failed",
            description: response.error.description,
            variant: "destructive",
        });
        setIsLoading(false);
    });
    rzp.open();
    // If Razorpay window is closed manually
    rzp.on('payment.cancel', function() {
        setIsLoading(false);
    });
  };

  return (
    <PageTransition>
      <Helmet>
        <title>Register Now - Turbo Cricket League</title>
        <meta name="description" content="Register for the Turbo Cricket League trials. Fee: ₹3,500. Age categories: U16, U19, U21, U23." />
      </Helmet>
      
      <div className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
            <img class="w-full h-full object-cover opacity-10" alt="A cricket stadium filled with cheering crowds under bright floodlights" src="https://images.unsplash.com/photo-1698823104125-2f924a37d3c0" />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-black mb-4 neon-text-gradient">Secure Your Spot</h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">Fill out the form to register for the All India trials and take the first step in your professional cricket journey.</p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12">
            <motion.div 
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
            >
              <div className="glass-effect rounded-2xl p-8 neon-shadow">
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-semibold mb-2"><User className="inline h-4 w-4 mr-2" /> Player's Name *</label>
                      <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your full name" required />
                    </div>
                    <div>
                      <label className="block text-white font-semibold mb-2"><Hash className="inline h-4 w-4 mr-2" /> Age *</label>
                      <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your age" required />
                    </div>
                    <div>
                      <label className="block text-white font-semibold mb-2"><Phone className="inline h-4 w-4 mr-2" /> Mobile No. *</label>
                      <input type="tel" name="mobile" value={formData.mobile} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your 10-digit mobile number" required />
                    </div>
                    <div>
                      <label className="block text-white font-semibold mb-2"><Mail className="inline h-4 w-4 mr-2" /> Email ID *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your email" required />
                    </div>
                    <div>
                      <label className="block text-white font-semibold mb-2"><MapPin className="inline h-4 w-4 mr-2" /> District *</label>
                      <input type="text" name="district" value={formData.district} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your district" required />
                    </div>
                    <div>
                      <label className="block text-white font-semibold mb-2"><MapPin className="inline h-4 w-4 mr-2" /> State *</label>
                      <input type="text" name="state" value={formData.state} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your state" required />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-white font-semibold mb-2"><Trophy className="inline h-4 w-4 mr-2" /> Role *</label>
                      <select name="role" value={formData.role} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-500" required>
                        <option value="">Select your role</option>
                        <option value="Batsman">Batsman</option>
                        <option value="Bowler">Bowler</option>
                        <option value="All-rounder">All-rounder</option>
                        <option value="Wicketkeeper">Wicketkeeper</option>
                      </select>
                    </div>
                     <div className="md:col-span-2">
                      <label className="block text-white font-semibold mb-2"><Gift className="inline h-4 w-4 mr-2" /> Referral Code (Optional)</label>
                      <input type="text" name="referral_code" value={formData.referral_code} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter referral code if you have one" />
                    </div>
                  </div>
                  <motion.div className="text-center pt-6" whileHover={{ scale: 1.02 }}>
                    <Button type="submit" size="lg" className="neon-gradient hover:scale-105 transition-transform text-lg font-bold px-12 py-4 pulse-glow w-full" disabled={isLoading}>
                      {isLoading ? 'Processing...' : 'Pay ₹3,500 & Register'}
                    </Button>
                  </motion.div>
                </form>
              </div>
            </motion.div>
            <motion.div 
              className="lg:col-span-2 space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, type: 'spring' }}
            >
              <h3 className="text-3xl font-bold text-white">What You Get</h3>
              <ul className="space-y-4">
                <li className="flex items-start"><ShieldCheck className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" /><span className="text-gray-300">Entry to All India selection trials</span></li>
                <li className="flex items-start"><User className="h-6 w-6 text-blue-400 mr-3 mt-1 flex-shrink-0" /><span className="text-gray-300">Official TCL Digital Player ID & stats tracking</span></li>
                <li className="flex items-start"><Tv className="h-6 w-6 text-purple-400 mr-3 mt-1 flex-shrink-0" /><span className="text-gray-300">Performance review by certified selectors & coaches</span></li>
                <li className="flex items-start"><DollarSign className="h-6 w-6 text-yellow-400 mr-3 mt-1 flex-shrink-0" /><span className="text-gray-300">Chance to advance to High-Performance Camp & Player Auction</span></li>
              </ul>
              <div className="glass-effect p-6 rounded-lg">
                <h4 className="text-xl font-bold text-white mb-2">Age Categories</h4>
                <p className="text-gray-300">U16 | U19 | U21 | U23 (Male Only)</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default RegistrationPage;