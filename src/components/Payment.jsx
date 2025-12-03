import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const PAYPAL_CLIENT_ID = "YOUR_PAYPAL_CLIENT_ID"; // IMPORTANT: Replace with your actual PayPal Client ID

const Payment = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      if (user && supabase) {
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
      }
    };
    fetchProfile();
  }, [user]);

  const createOrder = (data, actions, amount) => {
      if (!user) {
          toast({ title: "Authentication Required", description: "Please log in to proceed with the payment.", variant: "destructive" });
          return Promise.reject(new Error("User not logged in"));
      }
      if (profile?.payment_status === 'paid') {
          toast({ title: "Already Paid", description: "Your registration fee has already been paid.", variant: "default" });
          return Promise.reject(new Error("Already paid"));
      }
      return actions.order.create({
          purchase_units: [
              {
                  description: "Turbo Cricket League Registration",
                  amount: {
                      currency_code: "USD",
                      value: amount,
                  },
              },
          ],
      });
  };

  const onApprove = (data, actions) => {
      return actions.order.capture().then(async (details) => {
          toast({
              title: "Payment Successful!",
              description: `Thank you, ${details.payer.name.given_name}! Your payment is complete.`
          });
          const { error } = await supabase
            .from('profiles')
            .update({ payment_status: 'paid' })
            .eq('id', user.id);
          if (error) {
              toast({ title: "Update Failed", description: "Could not update your payment status. Please contact support.", variant: "destructive" });
          } else {
              setProfile(prev => ({...prev, payment_status: 'paid'}));
          }
      });
  };

  const onError = (err) => {
      toast({
          title: "Payment Error",
          description: "An error occurred during the payment process. Please try again or use another payment method.",
          variant: "destructive"
      });
      console.error("PayPal Error:", err);
  };

  if (!supabase) return null;

  if (!user) {
      return (
          <section id="payment" className="py-20 relative overflow-hidden">
              <div className="container mx-auto px-4 text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="glass-effect rounded-2xl p-8 cricket-shadow max-w-2xl mx-auto"
                  >
                    <h2 className="text-3xl font-bold text-white mb-4">Login to Complete Registration</h2>
                    <p className="text-gray-300 mb-6">You must be logged in to pay the registration fee and secure your spot.</p>
                    <Button onClick={() => navigate('/login')} className="cricket-gradient hover:scale-105 transition-transform font-semibold">
                        Login Now
                    </Button>
                  </motion.div>
              </div>
          </section>
      )
  }

  if (profile?.payment_status === 'paid') {
      return (
        <section id="payment" className="py-20 relative overflow-hidden">
              <div className="container mx-auto px-4 text-center">
                  <h2 className="text-3xl font-bold text-green-400 mb-4">Payment Complete!</h2>
                  <p className="text-gray-300">Thank you for paying the registration fee. Your spot is secured!</p>
              </div>
          </section>
      )
  }

  return (
    <section id="payment" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <span className="cricket-text-gradient">COMPLETE YOUR</span>
            <br />
            <span className="text-white">REGISTRATION</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Pay the registration fee to secure your spot in the trials. (Prices in USD for PayPal)
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8 cricket-shadow">
            {PAYPAL_CLIENT_ID === 'YOUR_PAYPAL_CLIENT_ID' ? (
                 <div className="text-center text-yellow-300 bg-yellow-900/50 p-4 rounded-lg">
                    <p className="font-bold">PayPal Integration Incomplete</p>
                    <p>The PayPal Client ID has not been set up. Please provide your Client ID to enable payments.</p>
                 </div>
            ) : (
                <PayPalScriptProvider options={{ "client-id": PAYPAL_CLIENT_ID }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white/5 p-6 rounded-lg text-center flex flex-col justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">Batsman / Bowler</h3>
                                <p className="text-4xl font-bold text-purple-400 mb-4">$20</p>
                                <p className="text-gray-300 text-sm mb-6">Standard registration for specialized roles.</p>
                            </div>
                            <PayPalButtons style={{ layout: "vertical" }} createOrder={(data, actions) => createOrder(data, actions, "20.00")} onApprove={onApprove} onError={onError} />
                        </div>
                        <div className="bg-white/5 p-6 rounded-lg text-center flex flex-col justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">All-Rounder / Wicketkeeper</h3>
                                <p className="text-4xl font-bold text-pink-400 mb-4">$25</p>
                                <p className="text-gray-300 text-sm mb-6">Registration for versatile key players.</p>
                            </div>
                            <PayPalButtons style={{ layout: "vertical" }} createOrder={(data, actions) => createOrder(data, actions, "25.00")} onApprove={onApprove} onError={onError} />
                        </div>
                    </div>
                </PayPalScriptProvider>
            )}
        </div>
      </div>
    </section>
  );
};

export default Payment;