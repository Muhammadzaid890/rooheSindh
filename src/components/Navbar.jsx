import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiMenu, FiX, FiPhone } from 'react-icons/fi';

const Navbar = ({ onAuthClick, isAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Stitched', path: '/stitched' },
    { name: 'Unstitched', path: '/unstitched' },
    { name: 'About', path: '/about' },
  ];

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
      
      {/* Navigation Links - Desktop */}
      <div className="hidden md:flex items-center space-x-10 font-montserrat text-[10px] uppercase tracking-[0.25em] text-gray-300">
        {navLinks.map((link) => (
          <Link key={link.name} to={link.path} className="hover:text-luxuryGreen transition-colors duration-300">
            {link.name}
          </Link>
        ))}
        <Link to="/contact" className="hover:text-luxuryGreen transition-colors duration-300">Contact</Link>

        {isAdmin && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center">
            <div className="h-4 w-[1px] bg-white/10 mx-4" />
            <Link to="/admin" className="relative text-luxuryGreen hover:text-white transition-colors duration-300 font-bold group">
              Admin Portal
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-luxuryGreen transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.div>
        )}
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4">
        {/* Admin Status Dot - Desktop Only */}
        {isAdmin && (
          <span className="hidden md:block text-[8px] text-luxuryGreen tracking-tighter font-bold uppercase animate-pulse">
            Admin Mode
          </span>
        )}
        
        {/* User Icon - Desktop Only */}
        <button 
          onClick={onAuthClick} 
          className={`hidden md:flex transition-colors duration-300 items-center justify-center p-2 outline-none rounded-full ${isAdmin ? 'text-luxuryGreen border border-luxuryGreen/20' : 'text-white hover:text-luxuryGreen'}`}
        >
          <FiUser size={20} />
        </button>

        {/* Hamburger Icon - Mobile Only */}
        <button 
          onClick={toggleMenu} 
          className="md:hidden text-white text-2xl focus:outline-none"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-black z-[60] flex flex-col items-center justify-center space-y-8 md:hidden overflow-hidden"
          >
            <button onClick={closeMenu} className="absolute top-6 right-6 text-white text-3xl">
              <FiX />
            </button>

            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={closeMenu}
                className="text-2xl font-playfair text-white hover:text-luxuryGreen transition-colors uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}

            <Link 
              to="/contact" 
              onClick={closeMenu} 
              className="text-2xl font-playfair text-white hover:text-luxuryGreen flex items-center gap-2 uppercase tracking-widest"
            >
              Contact
            </Link>

            <div className="w-12 h-[1px] bg-luxuryGreen opacity-30 my-4"></div>

            {/* Mobile Actions: Admin & Login */}
            {isAdmin && (
              <Link 
                to="/admin" 
                onClick={closeMenu}
                className="text-luxuryGreen font-bold uppercase tracking-[0.2em] text-sm"
              >
                Admin Portal
              </Link>
            )}

            <button 
              onClick={() => { onAuthClick(); closeMenu(); }}
              className="flex items-center gap-3 bg-white/10 px-8 py-4 rounded-full text-white uppercase text-[10px] tracking-widest hover:bg-luxuryGreen hover:text-black transition-all"
            >
              <FiUser /> {isAdmin ? 'Account Settings' : 'Login / Signup'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;