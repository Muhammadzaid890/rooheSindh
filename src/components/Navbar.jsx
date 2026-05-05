import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser } from 'react-icons/fi';

const Navbar = ({ onAuthClick, isAdmin }) => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full z-50 px-6 md:px-16 py-5 flex justify-between items-center bg-luxuryBlack/90 backdrop-blur-lg border-b border-luxuryGreen/20"
    >
      {/* Brand Logo */}
      <div className="text-2xl font-playfair font-bold text-white tracking-[0.2em]">
        ROOHE<span className="text-luxuryGreen">SINDH</span>
      </div>
      
      {/* Navigation Links */}
      <div className="hidden md:flex items-center space-x-10 font-montserrat text-[10px] uppercase tracking-[0.25em] text-gray-300">
        <Link to="/" className="hover:text-luxuryGreen transition-colors duration-300">Home</Link>
        <Link to="/stitched" className="hover:text-luxuryGreen transition-colors duration-300">Stitched</Link>
        <Link to="/unstitched" className="hover:text-luxuryGreen transition-colors duration-300">Unstitched</Link>
        <Link to="/about" className="hover:text-luxuryGreen transition-colors duration-300">About</Link>
        <Link to="/contact" className="hover:text-luxuryGreen transition-colors duration-300">Contact</Link>

        {/* ADMIN PORTAL - Conditionally Rendered with Premium Styling */}
        {isAdmin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center"
          >
            <div className="h-4 w-[1px] bg-white/10 mx-4" /> {/* Subtle Separator */}
            <Link 
              to="/admin" 
              className="relative text-luxuryGreen hover:text-white transition-colors duration-300 font-bold group"
            >
              Admin Portal
              {/* Animated underline for Admin link */}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-luxuryGreen transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.div>
        )}
      </div>

      {/* Right Side Action - Account Indicator */}
      <div className="flex items-center gap-4">
        {/* Status Dot for Admin */}
        {isAdmin && (
          <span className="hidden md:block text-[8px] text-luxuryGreen tracking-tighter font-bold uppercase animate-pulse">
            Admin Mode
          </span>
        )}
        
        <button 
          onClick={onAuthClick} 
          className={`transition-colors duration-300 flex items-center justify-center p-2 outline-none rounded-full ${isAdmin ? 'text-luxuryGreen border border-luxuryGreen/20' : 'text-white hover:text-luxuryGreen'}`}
          aria-label="Login or Signup"
        >
          <FiUser size={20} />
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;