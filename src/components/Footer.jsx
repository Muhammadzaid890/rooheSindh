import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiInstagram, FiFacebook, FiTwitter, FiPhone, FiMail } from 'react-icons/fi';

const Footer = () => {
  const socialIcons = [
    { icon: <FiInstagram size={20} />, link: "#", name: "Instagram" },
    { icon: <FiFacebook size={20} />, link: "#", name: "Facebook" },
    { icon: <FiTwitter size={20} />, link: "#", name: "Twitter" },
  ];

  return (
    <footer className="relative bg-luxuryBlack border-t border-white/5 pt-24 pb-12 px-6 md:px-20 overflow-hidden">
      {/* Background Decor - Subtle Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-luxuryGreen/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-20 relative z-10">
        
        {/* Brand Section - Animated Logo */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-playfair font-bold text-white tracking-[0.3em]">
            ROOHE<span className="text-luxuryGreen italic">SINDH</span>
          </h2>
          <p className="text-gray-500 text-[10px] leading-loose tracking-[0.3em] uppercase">
            Where heritage meets the horizon. Crafted for the modern connoisseur.
          </p>
        </motion.div>

        {/* Navigation - Animated Links */}
        <div className="space-y-8">
          <h3 className="text-white text-[11px] font-bold uppercase tracking-[0.4em] border-b border-luxuryGreen/20 pb-2 w-max">Curation</h3>
          <ul className="space-y-4 text-gray-500 text-[10px] uppercase tracking-[0.2em]">
            {['Stitched', 'Unstitched', 'About', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={`/${item.toLowerCase()}`} className="hover:text-luxuryGreen hover:pl-2 transition-all duration-300 block">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact - Glow Effect */}
        <div className="space-y-8">
          <h3 className="text-white text-[11px] font-bold uppercase tracking-[0.4em] border-b border-luxuryGreen/20 pb-2 w-max">Concierge</h3>
          <ul className="space-y-5 text-gray-400 text-[10px] tracking-[0.2em] uppercase">
            <li className="flex items-center space-x-4 group cursor-pointer">
              <span className="p-2 border border-white/5 group-hover:border-luxuryGreen transition-colors"><FiPhone /></span>
              <span className="group-hover:text-white transition">+92 312 3456789</span>
            </li>
            <li className="flex items-center space-x-4 group cursor-pointer">
              <span className="p-2 border border-white/5 group-hover:border-luxuryGreen transition-colors"><FiMail /></span>
              <span className="group-hover:text-white transition">studio@roohesindh.pk</span>
            </li>
          </ul>
        </div>

        {/* Socials - Premium Floating Icons */}
        <div className="space-y-8">
          <h3 className="text-white text-[11px] font-bold uppercase tracking-[0.4em] border-b border-luxuryGreen/20 pb-2 w-max">Socials</h3>
          <div className="flex space-x-4">
            {socialIcons.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-12 h-12 flex items-center justify-center border border-white/10 rounded-full text-gray-400 hover:text-luxuryGreen hover:border-luxuryGreen hover:shadow-[0_0_15px_rgba(20,184,166,0.2)] transition-all duration-300"
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar - Signature Style */}
      <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-[8px] text-gray-600 uppercase tracking-[0.5em]">
        <p className="mb-4 md:mb-0">© 2026 ROOHESINDH COLLECTIVE</p>
        <div className="flex items-center space-x-2 group cursor-default">
          <span>Architected by</span>
          <span className="text-white font-bold group-hover:text-luxuryGreen transition-colors duration-500">EARTH DEVELOPER'S</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;