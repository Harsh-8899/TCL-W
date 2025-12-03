import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

const LoginPage = () => {
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { signIn } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!supabase) {
            toast({
                title: "Login Unavailable",
                description: "The authentication service is not connected. Please try again later.",
                variant: "destructive"
            });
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
        <>
            <Helmet>
                <title>Login - Turbo Cricket League</title>
            </Helmet>
            <div className="min-h-screen flex items-center justify-center bg-gray-900 pt-20">
                <motion.div 
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    <form onSubmit={handleLogin} className="glass-effect rounded-2xl p-8 cricket-shadow">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold cricket-text-gradient">Player Login</h1>
                            <p className="text-gray-300">Access your dashboard</p>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input 
                                    type="email" 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" 
                                    placeholder="Email Address"
                                    required
                                />
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input 
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" 
                                    placeholder="Password"
                                    required
                                />
                            </div>
                        </div>
                        
                        <motion.div className="text-center pt-8" whileHover={{ scale: 1.02 }}>
                            <Button type="submit" size="lg" className="w-full cricket-gradient hover:scale-105 transition-transform text-lg font-bold py-3" disabled={isLoading}>
                                {isLoading ? 'Logging in...' : 'Login'}
                            </Button>
                        </motion.div>

                        <p className="text-center mt-6 text-sm text-gray-400">
                            Don't have an account? <a href="/#register" className="font-semibold text-purple-400 hover:underline">Register here</a>.
                        </p>
                    </form>
                </motion.div>
            </div>
        </>
    );
};

export default LoginPage;