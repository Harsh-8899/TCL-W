import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';

export function LoginDialog({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!supabase) {
        setIsOpen(false);
        return;
    }
    setIsLoading(true);
    const { error } = await signIn(email, password);
    if (!error) {
      setIsOpen(false);
      setEmail('');
      setPassword('');
    }
    setIsLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-slate-800 border-purple-500 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl cricket-text-gradient">Player Login</DialogTitle>
          <DialogDescription>
            Enter your credentials to access your player dashboard.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
             <label htmlFor="email-login" className="text-right sr-only">Email</label>
             <div className="col-span-4 relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input id="email-login" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Email Address"/>
             </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="password-login" className="text-right sr-only">Password</label>
             <div className="col-span-4 relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input id="password-login" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" placeholder="Password"/>
             </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={() => setIsOpen(false)} variant="ghost">Cancel</Button>
          <Button onClick={handleLogin} className="cricket-gradient" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}