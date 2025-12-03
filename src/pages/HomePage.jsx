import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, UserCheck, BrainCircuit, Bot, Map, Award, MessageCircle } from 'lucide-react';
import CountUp from 'react-countup';
import { useToast } from "@/components/ui/use-toast";
import { supabase } from '@/lib/customSupabaseClient';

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

const Section = ({ children, id, className = '' }) => (
  <section id={id} className={`py-16 md:py-24 relative overflow-hidden ${className}`}>
    <div className="container mx-auto px-4">
      {children}
    </div>
  </section>
);

const SectionTitle = ({ children, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, type: 'spring' }}
    viewport={{ once: true }}
    className={`text-center mb-12 md:mb-16 ${className}`}
  >
    <h2 className="text-4xl md:text-6xl font-black mb-4">
      <span className="neon-text-gradient">{children}</span>
    </h2>
  </motion.div>
);

const InfoCard = ({ icon, title, description, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay, type: 'spring' }}
    viewport={{ once: true }}
    className="glass-effect rounded-xl p-6 text-center neon-shadow h-full"
  >
    <div className="text-blue-400 w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-black/20">{icon}</div>
    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-300 text-sm">{description}</p>
  </motion.div>
);

const Counter = ({ end, suffix, prefix, title }) => (
  <motion.div 
    className="text-center"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, type: 'spring' }}
    viewport={{ once: true }}
  >
    <p className="text-4xl md:text-6xl font-black neon-text-gradient">
      <CountUp end={end} duration={3} enableScrollSpy scrollSpyOnce />
      {suffix}
    </p>
    <p className="text-sm md:text-base text-gray-400 font-semibold mt-1">{title}</p>
  </motion.div>
);

const RegistrationForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '', age: '', mobile: '', email: '', district: '', state: '', role: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const requiredFields = ['name', 'age', 'mobile', 'email', 'district', 'state', 'role'];
    for (const field of requiredFields) {
      if (!formData[field]) {
        toast({ title: "Incomplete Form", description: "Please fill all required fields before proceeding.", variant: "destructive" });
        return;
      }
    }
    
    setIsLoading(true);
    const { error } = await supabase.from('player_leads').insert([
      { 
        name: formData.name, 
        age: parseInt(formData.age, 10), 
        mobile: formData.mobile, 
        email: formData.email, 
        role: formData.role, 
        district: formData.district, 
        state: formData.state
      }
    ]);

    if (error) {
      toast({ title: "Submission Error", description: `Could not save your registration: ${error.message}`, variant: "destructive" });
    } else {
      setIsSubmitted(true);
    }
    setIsLoading(false);
  };

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center glass-effect rounded-2xl p-8 neon-shadow"
      >
        <h3 className="text-3xl font-bold text-white mb-4">Registration Successful!</h3>
        <p className="text-gray-300 mb-2">You’re successfully registered for Turbo Cricket League Trials!</p>
        <p className="text-gray-300 mb-6">Our team will contact you soon with the trial dates and venue details.</p>
        <p className="text-gray-300 mb-6">Please join the whatsapp community for the updates.</p>
        <a href="https://chat.whatsapp.com/FcZDOq05yAt9Otycsxw46n" target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white text-base font-bold w-full md:w-auto px-6 py-3">
            <MessageCircle className="mr-2 h-5 w-5" />
            Whatsapp Community
          </Button>
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, type: 'spring' }}
      viewport={{ once: true }}
      className="glass-effect rounded-2xl p-6 md:p-8 neon-shadow"
    >
      <form onSubmit={handleFormSubmit} className="space-y-4">
        <h3 className="text-2xl font-bold text-center mb-4 neon-text-gradient">Player Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Player's Name *" required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <input type="number" name="age" value={formData.age} onChange={handleInputChange} placeholder="Age *" required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <input type="tel" name="mobile" value={formData.mobile} onChange={handleInputChange} placeholder="Mobile & WhatsApp *" required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email ID *" required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <input type="text" name="district" value={formData.district} onChange={handleInputChange} placeholder="District *" required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <input type="text" name="state" value={formData.state} onChange={handleInputChange} placeholder="State *" required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <div className="md:col-span-2">
            <select name="role" value={formData.role} onChange={handleInputChange} required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option value="" className="text-gray-500">Select Role *</option>
              <option value="Batsman">Batsman</option>
              <option value="Bowler">Bowler</option>
              <option value="All-rounder">All-rounder</option>
              <option value="Wicketkeeper">Wicketkeeper</option>
            </select>
          </div>
        </div>
        <Button type="submit" size="lg" className="w-full neon-gradient text-lg font-bold py-4 mt-4 pulse-glow" disabled={isLoading}>
          {isLoading ? 'Submitting...' : 'Register Now'}
        </Button>
      </form>
    </motion.div>
  );
};

const HomePage = () => {
  const scrollToRegister = () => {
    document.getElementById('register').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageTransition>
      <Helmet>
        <title>Turbo Cricket League | India's First AI Cricket Performance Platform</title>
        <meta name="description" content="India's first AI-based platform for performance enhancement training for young cricketers. Join our offline league to get scouted, win sponsorships, and play in an international stadium." />
      </Helmet>
      
      <main>
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24">
          <div className="absolute inset-0 z-0">
            <img class="w-full h-full object-cover opacity-20" alt="Futuristic AI data streams overlaid on a cricket pitch" src="https://images.unsplash.com/photo-1678995635432-d9e89c7a8fc5" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.h1 className="text-5xl md:text-8xl font-black mb-4" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, type: 'spring' }}>
              <span className="neon-text-gradient">India's First AI Platform for Cricket Excellence</span>
            </motion.h1>
            <motion.p className="text-xl md:text-3xl text-white font-semibold mb-6 max-w-4xl mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}>
              Pioneering AI at a massive scale to enhance performance and produce the best cricketers in India.
            </motion.p>
            <motion.div className="flex flex-wrap gap-4 justify-center" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>
              <Button size="lg" onClick={scrollToRegister} className="neon-gradient text-base font-bold px-8 py-6 pulse-glow h-14">
                REGISTER FOR TRIALS
              </Button>
              <Link to="/journey">
                <Button size="lg" variant="outline" className="text-base font-bold px-8 py-6 border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white h-14">
                  Learn About AI Training
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* AI Platform Section */}
        <Section id="ai-platform" className="bg-background/50">
          <SectionTitle>The Future of Cricket Training</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <InfoCard icon={<BrainCircuit size={40} />} title="AI Performance Analysis" description="Our system monitors every move during matches, providing data-driven insights to elevate your game." delay={0} />
            <InfoCard icon={<Bot size={40} />} title="Personalized Training" description="Receive training programs tailored to your unique strengths and weaknesses, identified by our AI." delay={0.1} />
            <InfoCard icon={<Map size={40} />} title="Nationwide Training Centers" description="We're building 12 state-of-the-art offline facilities equipped with our AI technology for hands-on training." delay={0.2} />
          </div>
        </Section>
        
        {/* Offline League Section */}
        <Section id="league">
          <SectionTitle>The Ultimate Offline League</SectionTitle>
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-gray-300 mb-12">We're recruiting the best talent from across the country for our high-stakes offline cricket league. This is your chance to get scouted, win sponsorships, and compete for incredible prizes. The grand final will be held in a prestigious International stadium!</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="glass-effect rounded-lg p-6 neon-shadow lg:col-span-1"><p className="text-lg text-purple-400 font-bold">WINNING TEAM</p><p className="text-3xl font-black text-white">₹31 LAKH</p></div>
              <div className="glass-effect rounded-lg p-6 neon-shadow lg:col-span-1"><p className="text-lg text-blue-400 font-bold">RUNNER-UP TEAM</p><p className="text-3xl font-black text-white">₹21 LAKH</p></div>
              <div className="glass-effect rounded-lg p-6 neon-shadow lg:col-span-1"><p className="text-lg text-pink-400 font-bold">MAN OF THE SERIES</p><p className="text-3xl font-black text-white">MAHINDRA THAR</p></div>
              <div className="glass-effect rounded-lg p-6 neon-shadow lg:col-span-1"><p className="text-lg text-green-400 font-bold">BEST BATTER</p><p className="text-3xl font-black text-white">ROYAL ENFIELD BULLET</p></div>
              <div className="glass-effect rounded-lg p-6 neon-shadow lg:col-span-1"><p className="text-lg text-yellow-400 font-bold">BEST BOWLER</p><p className="text-3xl font-black text-white">ROYAL ENFIELD BULLET</p></div>
            </div>
          </div>
        </Section>
        
        {/* Video Highlights Section */}
        <Section id="highlights" className="bg-background/50">
          <SectionTitle>See It In Action</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: 'spring' }}
              viewport={{ once: true }}
              className="glass-effect rounded-xl p-4 neon-shadow aspect-w-16 aspect-h-9"
            >
              <iframe 
                className="rounded-lg w-full h-full"
                src="https://www.youtube.com/embed/MenIsQ1byXM" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
              viewport={{ once: true }}
              className="glass-effect rounded-xl p-4 neon-shadow aspect-w-16 aspect-h-9"
            >
              <iframe 
                className="rounded-lg w-full h-full"
                src="https://www.youtube.com/embed/4HJ94i7K4MY" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </motion.div>
          </div>
        </Section>
        
        <Section id="stats">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <Counter end={12} title="AI Facilities Planned" />
            <Counter end={1} suffix="st" title="AI Platform in India" />
            <Counter end={400} suffix="+" title="Players to be Scouted" />
            <Counter end={1} title="International Final" />
          </div>
        </Section>

        <Section id="why-join" className="bg-background/50">
          <SectionTitle>Why Join TCL?</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <InfoCard icon={<Zap size={40} />} title="Nationwide Scouting" description="Transparent trials across India to find the best talent." delay={0} />
            <InfoCard icon={<UserCheck size={40} />} title="Elite Mentorship" description="Train with top coaches & ex-international players." delay={0.1} />
            <InfoCard icon={<Award size={40} />} title="Life-Changing Rewards" description="Win massive cash prizes, vehicles, and sponsorships." delay={0.2} />
            <InfoCard icon={<ShieldCheck size={40} />} title="Fair & Transparent" description="100% merit-based selection, powered by AI analytics." delay={0.3} />
          </div>
        </Section>

        <Section id="register">
          <SectionTitle>Register for Trials</SectionTitle>
          <div className="max-w-3xl mx-auto">
            <RegistrationForm />
          </div>
        </Section>

        <Section id="final-cta" className="text-center bg-background/50">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1, type: 'spring' }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-black mb-4 neon-text-gradient">Your Journey to Professional Cricket Begins Here.</h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8">Don’t wait for the opportunity. Create it with the power of AI.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" onClick={scrollToRegister} className="neon-gradient text-lg font-bold px-10 py-8 pulse-glow h-16">
                Claim Your Spot
              </Button>
              <Link to="/journey">
                <Button size="lg" variant="outline" className="text-lg font-bold px-10 py-8 border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white h-16">
                  Know More
                </Button>
              </Link>
            </div>
          </motion.div>
        </Section>
      </main>
    </PageTransition>
  );
};

export default HomePage;