import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Mail, Lock, User } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';

const RegisterLoginPage = () => {
    const [isLoginView, setIsLoginView] = useState(true);

    return (
        <>
            <Helmet>
                <title>{isLoginView ? 'Login' : 'Register'} - Turbo Cricket League</title>
            </Helmet>
            <div className="min-h-screen flex items-center justify-center bg-gray-900 pt-24 pb-12">
                <motion.div 
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    <div className="glass-effect rounded-2xl p-8 cricket-shadow">
                        {isLoginView ? <LoginForm /> : <RegisterForm setIsLoginView={setIsLoginView} />}
                        
                        <p className="text-center mt-6 text-sm text-gray-400">
                            {isLoginView ? "Don't have an account?" : "Already have an account?"}
                            <Button variant="link" className="font-semibold text-purple-400 hover:underline p-1" onClick={() => setIsLoginView(!isLoginView)}>
                                {isLoginView ? 'Register here' : 'Login here'}
                            </Button>
                        </p>
                    </div>
                </motion.div>
            </div>
        </>
    );
};

const LoginForm = () => {
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { signIn } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!supabase) {
            toast({ title: "Login Unavailable", description: "The authentication service is not connected.", variant: "destructive" });
            return;
        }
        setIsLoading(true);
        const { error } = await signIn(email, password);
        if (!error) {
            navigate('/dashboard');
        }
        setIsLoading(false);
    };

    return (
        <form onSubmit={handleLogin}>
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold cricket-text-gradient">Player Login</h1>
                <p className="text-gray-300">Access your dashboard</p>
            </div>
            <div className="space-y-6">
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Email Address" required />
                </div>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Password" required />
                </div>
            </div>
            <motion.div className="text-center pt-8" whileHover={{ scale: 1.02 }}>
                <Button type="submit" size="lg" className="w-full cricket-gradient hover:scale-105 transition-transform text-lg font-bold py-3" disabled={isLoading}>
                    {isLoading ? 'Logging in...' : 'Login'}
                </Button>
            </motion.div>
        </form>
    );
};

const RegisterForm = ({ setIsLoginView }) => {
    const { toast } = useToast();
    const { signUp } = useAuth();
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!supabase) {
            toast({ title: "Registration Unavailable", description: "Please connect a Supabase project to enable registration.", variant: "destructive" });
            return;
        }
        setIsLoading(true);

        const { data, error } = await signUp(formData.email, formData.password, { 
            data: { full_name: formData.fullName } 
        });

        if (error) {
            toast({ 
                title: "Unsuccessful Registration", 
                description: error.message, 
                variant: "destructive" 
            });
        } else if (data.user) {
            toast({ 
                title: "Successful Registration!", 
                description: "Please check your email to verify your account. Then you can log in.", 
                duration: 9000 
            });
            setFormData({ fullName: '', email: '', password: ''});
            setIsLoginView(true);
        } else {
             toast({ 
                title: "Unsuccessful Registration", 
                description: "An unknown error occurred. Please try again.", 
                variant: "destructive" 
            });
        }
        
        setIsLoading(false);
    };

    return (
        <form onSubmit={handleRegister}>
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold cricket-text-gradient">Create Your Player Account</h1>
                <p className="text-gray-300">Start your journey with Turbo Cricket League</p>
            </div>
            <div className="space-y-4">
                <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Full Name" required />
                </div>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Email" required />
                </div>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Password (min. 6 characters)" required />
                </div>
            </div>
            <motion.div className="text-center pt-6" whileHover={{ scale: 1.02 }}>
                <Button type="submit" size="lg" className="w-full cricket-gradient hover:scale-105 transition-transform text-lg font-bold py-3" disabled={isLoading}>
                    {isLoading ? 'Registering...' : 'Create Account'}
                </Button>
            </motion.div>
        </form>
    );
};

export default RegisterLoginPage;