import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-luxuryBlack">
      {/* 1. Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-full h-full object-cover"
      >
        {/* Ensure karein ke video 'public' folder mein 'luxury-bg.mp4' ke naam se ho */}
        <source src="/luxury-bg.mp4" type="video/mp4" />
      </video>

      {/* 2. Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-transparent to-luxuryBlack"></div>

      {/* 3. Animated Text & Button */}
      <div className="relative z-20 text-center px-6">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 1.2 }}
          className="block text-luxuryGreen font-montserrat uppercase text-[10px] md:text-xs mb-4 tracking-[0.3em]"
        >
          Premium Couture 2026
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-playfair text-white mb-8 leading-tight"
        >
          Timeless <span className="italic">Elegance</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <button 
            className="bg-premium-gradient text-white px-10 py-4 rounded-full font-bold text-xs uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            Order via WhatsApp
          </button>
        </motion.div>
      </div>

      {/* 4. Bottom Decor (Optional) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-[1px] h-12 bg-gradient-to-b from-luxuryGreen to-transparent"
        ></motion.div>
      </div>
    </section>
  );
};

export default Hero;