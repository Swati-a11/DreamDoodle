import React, { useContext, useState } from 'react';
import { plans } from '../assets/assets.js';
import lock from '../assets/lock.png';
import { motion } from 'motion/react';
import { AppContext } from '../context/AppContext.jsx';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    console.log('[RAZORPAY] Checking if script already loaded...');
    
    const existingScript = document.getElementById('razorpay-script');
    if (existingScript && window.Razorpay) {
      console.log('[RAZORPAY] Script already loaded and window.Razorpay exists');
      return resolve(true);
    }

    console.log('[RAZORPAY] Creating and appending script tag...');
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    
    script.onload = () => {
      console.log('[RAZORPAY] ✅ Script loaded successfully');
      console.log('[RAZORPAY] window.Razorpay exists:', typeof window.Razorpay);
      resolve(true);
    };
    
    script.onerror = () => {
      console.error('[RAZORPAY] ❌ Failed to load script from CDN');
      resolve(false);
    };
    
    document.body.appendChild(script);
    console.log('[RAZORPAY] Script appended to document.body');
  });
};

const BuyCredit = () => {
  const { user, setCredit, setShowLogin } = useContext(AppContext);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const purchasePlan = async (plan) => {
    console.log('[PAYMENT] Purchase initiated for plan:', plan);
    
    if (!user) {
      console.log('[PAYMENT] User not logged in');
      toast.info('Please login before purchasing credits');
      setShowLogin(true);
      return;
    }

    setIsLoading(true);

    try {
      console.log('[PAYMENT] Loading Razorpay SDK...');
      const scriptLoaded = await loadRazorpayScript();
      
      if (!scriptLoaded) {
        console.error('[PAYMENT] Razorpay SDK failed to load');
        toast.error('Razorpay checkout could not be loaded. Check internet connection.');
        setIsLoading(false);
        return;
      }

      console.log('[PAYMENT] Creating order with planId:', plan.id);
      const response = await axios.post('/api/payment/create-order', {
        planId: plan.id,
      });

      console.log('[PAYMENT] Order response:', response.data);
      const { order, keyId } = response.data;

      if (!order || !order.id) {
        console.error('[PAYMENT] ❌ Order response missing order.id', response.data);
        toast.error('Failed to create payment order. Please try again.');
        setIsLoading(false);
        return;
      }

      const razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID || keyId;
      console.log('[PAYMENT] Razorpay Key ID:', razorpayKeyId ? '✅ Present' : '❌ Missing');
      console.log('[PAYMENT] window.Razorpay type:', typeof window.Razorpay);

      if (typeof window.Razorpay !== 'function') {
        console.error('[PAYMENT] ❌ window.Razorpay is not a constructor:', typeof window.Razorpay);
        toast.error('Razorpay is not loaded. Please refresh and try again.');
        setIsLoading(false);
        return;
      }

      const options = {
        key: razorpayKeyId,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'DreamDoodle',
        description: `Buy ${plan.credits} credits`,
        order_id: order.id,
        handler: async (paymentResult) => {
          console.log('[PAYMENT] Payment successful, received:', paymentResult);
          try {
            console.log('[PAYMENT] Verifying payment...');
            const verifyResponse = await axios.post('/api/payment/verify', {
              razorpay_order_id: paymentResult.razorpay_order_id,
              razorpay_payment_id: paymentResult.razorpay_payment_id,
              razorpay_signature: paymentResult.razorpay_signature,
            });

            console.log('[PAYMENT] Verification response:', verifyResponse.data);
            if (verifyResponse.data.success) {
              console.log('[PAYMENT] ✅ Payment verified, credits:', verifyResponse.data.creditBalance);
              setCredit(verifyResponse.data.creditBalance);
              toast.success('Payment successful. Credits updated.');
              setTimeout(() => navigate('/'), 1500);
            } else {
              console.error('[PAYMENT] ❌ Verification failed:', verifyResponse.data.message);
              toast.error(verifyResponse.data.message || 'Payment verification failed.');
            }
          } catch (verificationError) {
            console.error('[PAYMENT] ❌ Verification error:', verificationError);
            toast.error('Payment verification failed. Please contact support.');
          }
        },
        prefill: {
          name: user.name || 'Customer',
          email: user.email || '',
        },
        theme: {
          color: '#1d4ed8',
        },
      };

      console.log('[PAYMENT] Razorpay options:', options);
      console.log('[PAYMENT] Opening Razorpay checkout...');
      
      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
      
      console.log('[PAYMENT] ✅ Checkout opened successfully');
    } catch (error) {
      console.error('[PAYMENT] ❌ Order creation error:', error);
      console.error('[PAYMENT] Error response:', error.response?.data);
      console.error('[PAYMENT] Full error object:', error);
      toast.error(error.response?.data?.message || 'Unable to create order. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[80vh] text-center pt-14 mb-10"
    >
      <button className="border border-gray-400 px-10 py-2 rounded-full mb-6">
        Our Plans
      </button>
      <h1 className="text-center text-3xl font-medium mb-6 sm:mb-10">
        Choose the plan
      </h1>

      <div className="flex flex-wrap justify-center gap-6 text-left">
        {plans.map((item, index) => (
          <div
            key={index}
            className="bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all duration-500"
          >
            <img src={lock} alt="Lock" />
            <p className="mt-3 mb-1 font-semibold">{item.id}</p>
            <p className="text-sm">{item.desc}</p>
            <p className="mt-6">
              <span className="text-3xl font-medium">₹{item.price}</span> / {item.credits} credits
            </p>
            <button
              onClick={() => purchasePlan(item)}
              disabled={isLoading}
              className="w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-52 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : user ? 'Purchase' : 'Get Started'}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default BuyCredit;
