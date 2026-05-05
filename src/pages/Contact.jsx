import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleWhatsAppRedirect = (e) => {
    e.preventDefault();
    const phoneNumber = "923123456789"; // Apna number yahan likhein
    const text = `*NEW INQUIRY - ROOHE SINDH*%0A%0A` +
                 `*Name:* ${formData.name}%0A` +
                 `*Email:* ${formData.email}%0A` +
                 `*Message:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="pt-32 pb-20 px-6 md:px-20 bg-luxuryBlack min-h-screen text-white font-montserrat">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        {/* HEADER SECTION */}
        <header className="mb-20">
          <h1 className="text-5xl md:text-7xl font-playfair mb-6 italic tracking-tight">
            Contact <span className="text-luxuryGreen not-italic">Us</span>
          </h1>
          <div className="h-[1px] w-20 bg-luxuryGreen mb-6"></div>
          <p className="text-gray-500 font-montserrat uppercase text-[10px] tracking-[0.5em]">
            Experience the Heritage of Sindh
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* LEFT: ESSENTIAL INFO */}
          <div className="space-y-16 py-10">
            <div>
              <h3 className="text-luxuryGreen font-playfair text-[11px] uppercase tracking-[0.4em] mb-6">Flagship Address</h3>
              <p className="text-gray-300 text-lg font-light leading-relaxed">
                Main Boulevard, DHA Phase 6,<br />
                Karachi, Pakistan.
              </p>
            </div>

            <div>
              <h3 className="text-luxuryGreen font-playfair text-[11px] uppercase tracking-[0.4em] mb-6">Inquiries</h3>
              <div className="space-y-3">
                 <p className="text-gray-300 text-lg font-light">contact@rooohesindh.pk</p>
                 <p className="text-gray-300 text-lg font-light">+92 312 3456789</p>
              </div>
            </div>

            <div className="flex gap-10">
              {['Instagram', 'Facebook'].map((social) => (
                <span key={social} className="text-[10px] uppercase tracking-[0.4em] text-gray-500 hover:text-luxuryGreen cursor-pointer transition-all duration-500">
                  {social}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT: PROFESSIONAL FORM */}
          <div className="bg-[#0c0c0c] p-10 md:p-14 border border-white/5 relative">
            <form onSubmit={handleWhatsAppRedirect} className="space-y-12">
              
              <div className="group relative">
                <label className="text-[9px] uppercase tracking-[0.3em] text-gray-600 group-focus-within:text-luxuryGreen transition-colors">Full Name</label>
                <input 
                  required type="text" 
                  className="w-full bg-transparent border-b border-white/10 py-3 focus:border-luxuryGreen outline-none transition-all duration-700 text-[12px] uppercase tracking-widest" 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="group relative">
                <label className="text-[9px] uppercase tracking-[0.3em] text-gray-600 group-focus-within:text-luxuryGreen transition-colors">Email Address</label>
                <input 
                  required type="email" 
                  className="w-full bg-transparent border-b border-white/10 py-3 focus:border-luxuryGreen outline-none transition-all duration-700 text-[12px]" 
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="group relative">
                <label className="text-[9px] uppercase tracking-[0.3em] text-gray-600 group-focus-within:text-luxuryGreen transition-colors">Your Message</label>
                <textarea 
                  required rows="2" 
                  className="w-full bg-transparent border-b border-white/10 py-3 focus:border-luxuryGreen outline-none transition-all duration-700 text-[12px] resize-none"
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              {/* LUXURY BUTTON */}
              <button 
                type="submit"
                className="group relative w-full py-5 bg-transparent border border-luxuryGreen text-white text-[10px] font-bold uppercase tracking-[0.5em] overflow-hidden transition-all duration-500"
              >
                {/* Background Fill on Hover */}
                <span className="absolute inset-0 w-0 bg-luxuryGreen transition-all duration-500 ease-out group-hover:w-full"></span>
                
                {/* Text */}
                <span className="relative z-10 group-hover:text-black transition-colors duration-500">
                  Send Message
                </span>
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;