import React from 'react';
import { motion } from 'framer-motion';

/**
 * Unstitched Collection Page
 * Is mein fabric-focused designs aur direct WhatsApp ordering logic hai.
 */
const Unstitched = () => {
  // 1. Unstitched Products Data
  const products = [
    {
      id: 1,
      name: "Ivory Lawn - 3 Piece",
      price: "8,500",
      fabric: "Premium Swiss Lawn",
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      name: "Crimson Chiffon - 3 Piece",
      price: "10,500",
      fabric: "Embroidered Chiffon",
      image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      name: "Ebony Jacquard - Luxury",
      price: "11,000",
      fabric: "Self-Jacquard",
      image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80"
    }
  ];

  const adminNumber = "923XXXXXXXXX"; // Apna asli number yahan enter karein

  const sendOrder = (pName, pPrice) => {
    const text = `Assalam-o-Alaikum! Mujhe ye *Unstitched Fabric* order karna hai:\n\n*Product:* ${pName}\n*Price:* Rs. ${pPrice}`;
    window.open(`https://wa.me/${adminNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-20 px-6 md:px-20 bg-luxury-black min-h-screen">
      {/* Header Section */}
      <motion.header 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-playfair text-white mb-4 uppercase tracking-tighter">
          Unstitched <span className="text-luxury-green italic">Fabric</span>
        </h1>
        <p className="text-gray-400 font-montserrat uppercase text-[10px] tracking-[0.5em]">Craft Your Own Masterpiece</p>
        <div className="w-16 h-[2px] bg-luxury-green mx-auto mt-6"></div>
      </motion.header>

      {/* Fabric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {products.map((item) => (
          <motion.div 
            key={item.id}
            whileHover={{ y: -8 }}
            className="group border border-white/5 bg-white/5 overflow-hidden"
          >
            {/* Image Section */}
            <div className="relative aspect-square overflow-hidden">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              />
              <div className="absolute bottom-0 left-0 bg-luxury-green/90 text-white text-[8px] uppercase tracking-widest px-4 py-2">
                {item.fabric}
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8 text-center bg-black/40">
              <h3 className="text-lg font-playfair text-white mb-1">{item.name}</h3>
              <p className="text-luxury-green font-montserrat font-bold mb-6">Rs. {item.price}</p>
              
              <button 
                onClick={() => sendOrder(item.name, item.price)}
                className="w-full py-4 border border-white/10 hover:border-luxury-green text-white text-[9px] font-bold uppercase tracking-[0.3em] transition-all duration-300 hover:bg-luxury-green/10"
              >
                Inquire via WhatsApp
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Unstitched;