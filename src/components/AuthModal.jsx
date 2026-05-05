import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Firebase functions aur auth import kiya
import { auth } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  // Form ki states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  // Login/Signup handle karne ka function
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Purana error clear karein

    try {
      if (isLogin) {
        // Firebase Login
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        // Firebase Signup
        await createUserWithEmailAndPassword(auth, email, password);
      }
      onClose(); // Kaam hone ke baad modal band ho jaye
    } catch (err) {
      setError("AUTHENTICATION FAILED. CHECK YOUR DETAILS.");
      console.error(err.message);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        {/* Dark Overlay with Blur */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
        />

        {/* Modal Card */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-md bg-[#0a0a0a] border border-white/10 p-10 rounded-sm shadow-2xl overflow-hidden"
        >
          {/* Close SVG Button */}
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          <h2 className="text-3xl font-playfair text-white text-center mb-8 uppercase tracking-widest italic">
            {isLogin ? 'Login' : 'Sign Up'}
          </h2>

          {/* Error Message display */}
          {error && <p className="text-red-500 text-[8px] text-center mb-4 tracking-[0.2em]">{error}</p>}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="border-b border-white/10 focus-within:border-luxury-green transition">
                <input 
                  type="text" 
                  placeholder="FULL NAME"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-transparent py-3 text-white text-[10px] tracking-widest outline-none placeholder:text-gray-600 uppercase" 
                />
              </div>
            )}
            
            <div className="border-b border-white/10 focus-within:border-luxury-green transition">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent py-3 text-white text-[10px] tracking-widest outline-none placeholder:text-gray-600 " 
                required
              />
            </div>

            <div className="border-b border-white/10 focus-within:border-luxury-green transition">
              <input 
                type="password" 
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent py-3 text-white text-[10px] tracking-widest outline-none placeholder:text-gray-600 uppercase" 
                required
              />
            </div>

            <button type="submit" className="w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-luxury-green hover:text-white transition-all duration-500">
              {isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-[10px] tracking-widest uppercase">
              {isLogin ? "New here?" : "Already a member?"}
              <button 
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-white hover:text-luxury-green font-bold transition"
              >
                {isLogin ? 'Sign up' : 'Login'}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AuthModal;