import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2, User, Mail, Phone, MapPin, Hash, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from '@/components/ui/use-toast';


const DashboardPage = () => {
    const { user, loading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchProfile = async () => {
       if (user && supabase) {
            setLoading(true);
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (error && error.code !== 'PGRST116') {
                console.error('Error fetching profile:', error);
            } else {
                setProfile(data);
            }
            setLoading(false);
        } else if (!authLoading) {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/register-login');
        }
    }, [user, authLoading, navigate]);

    useEffect(() => {
        fetchProfile();
    }, [user, authLoading]);

    if (loading || authLoading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-900">
                <Loader2 className="h-16 w-16 text-purple-400 animate-spin" />
            </div>
        );
    }
    
    if (!supabase) {
      return (
          <div className="flex flex-col justify-center items-center h-screen bg-gray-900 text-white text-center p-4">
              <h1 className="text-2xl font-bold text-yellow-400 mb-4">Dashboard Unavailable</h1>
              <p>The player dashboard feature requires a database connection. Please contact support.</p>
          </div>
      );
    }

    if (!profile) {
         return (
            <div className="flex flex-col justify-center items-center h-screen bg-gray-900 text-white text-center p-4">
                <h1 className="text-2xl font-bold text-red-500 mb-4">Profile Not Found</h1>
                <p>We couldn't load your player profile. This might be a temporary issue.</p>
                <p className="mt-2">Please try logging out and back in. If the problem persists, contact support.</p>
            </div>
        );
    }

    return (
        <>
            <Helmet>
                <title>Player Dashboard - Turbo Cricket League</title>
            </Helmet>
            <div className="min-h-screen bg-gray-900 text-white pt-24 pb-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gray-900 -z-10">
                    <img  class="w-full h-full object-cover opacity-10" alt="Abstract geometric pattern resembling a cricket field from above" src="https://images.unsplash.com/photo-1623792537293-ad06a367a5ac" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-gray-900"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="glass-effect p-6 sm:p-8 rounded-xl mb-8 cricket-shadow"
                    >
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-3xl font-bold cricket-text-gradient">Welcome, {profile.full_name || 'Player'}</h1>
                                <p className="text-gray-300">Registration ID: <span className="font-bold text-purple-400">{profile.registration_id}</span></p>
                            </div>
                            <EditProfileDialog profile={profile} onProfileUpdate={fetchProfile} />
                        </div>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="glass-effect p-6 sm:p-8 rounded-xl cricket-shadow"
                    >
                        <h2 className="text-2xl font-bold mb-6">Your Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                            <InfoItem icon={<User/>} label="Full Name" value={profile.full_name} />
                            <InfoItem icon={<Mail/>} label="Email" value={user.email} />
                            <InfoItem icon={<Phone/>} label="Phone" value={profile.phone} />
                            <InfoItem icon={<Hash/>} label="Age" value={profile.age} />
                            <InfoItem icon={<MapPin/>} label="District" value={profile.district} />
                            <InfoItem icon={<MapPin/>} label="State" value={profile.state} />
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
};

const InfoItem = ({ icon, label, value }) => (
    <div className="flex items-center">
        <div className="text-purple-400 mr-3">{icon}</div>
        <div>
            <p className="text-sm text-gray-400">{label}</p>
            <p className="font-semibold text-lg">{value || 'Not set'}</p>
        </div>
    </div>
);

const EditProfileDialog = ({ profile, onProfileUpdate }) => {
    const { toast } = useToast();
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        age: profile.age || '',
        district: profile.district || '',
        state: profile.state || '',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleUpdate = async () => {
        if (!user || !supabase) return;
        setIsLoading(true);

        const { error } = await supabase
            .from('profiles')
            .update(formData)
            .eq('id', user.id);

        setIsLoading(false);
        if (error) {
            toast({ title: "Update Failed", description: error.message, variant: "destructive" });
        } else {
            toast({ title: "Profile Updated!", description: "Your information has been saved." });
            onProfileUpdate();
            setIsOpen(false);
        }
    };
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button className="cricket-gradient hover:scale-105 transition-transform font-semibold"><Edit className="h-4 w-4 mr-2" /> Edit Profile</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-slate-800 border-purple-500 text-white">
                <DialogHeader>
                    <DialogTitle>Edit Your Profile</DialogTitle>
                    <DialogDescription>Update your player information here. Click save when you're done.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                     <div className="space-y-2">
                        <label>Full Name</label>
                        <input name="full_name" value={formData.full_name} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    </div>
                     <div className="space-y-2">
                        <label>Phone</label>
                        <input name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    </div>
                     <div className="space-y-2">
                        <label>Age</label>
                        <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    </div>
                     <div className="space-y-2">
                        <label>District</label>
                        <input name="district" value={formData.district} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    </div>
                     <div className="space-y-2">
                        <label>State</label>
                        <input name="state" value={formData.state} onChange={handleInputChange} className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                    <Button onClick={handleUpdate} className="cricket-gradient" disabled={isLoading}>{isLoading ? 'Saving...' : 'Save Changes'}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default DashboardPage;