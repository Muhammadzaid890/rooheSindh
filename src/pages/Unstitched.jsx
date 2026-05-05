import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { db } from '../firebase'; // Firebase config import
import { collection, onSnapshot, query, where, orderBy } from 'firebase/firestore';

/**
 * UNSTITCHED COLLECTION PAGE
 * Is mein Firestore se sirf "unstitched" category ka data fetch ho raha hai.
 */
const Unstitched = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const adminNumber = "923XXXXXXXXX"; // Apna asli number yahan enter karein

  useEffect(() => {
    // Sirf 'unstitched' category wale ads mangwane ke liye query
    const q = query(
      collection(db, "ads"), 
      where("category", "==", "unstitched"), 
      orderBy("createdAt", "desc")
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const adsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(adsData);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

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
      {loading ? (
        <div className="text-white text-center">LOADING COLLECTION...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.length > 0 ? (
            products.map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -8 }}
                className="group border border-white/5 bg-white/5 overflow-hidden"
              >
                {/* Image Section */}
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={item.imageUrl || item.image} 
                    alt={item.title || item.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  />
                  <div className="absolute bottom-0 left-0 bg-luxury-green/90 text-white text-[8px] uppercase tracking-widest px-4 py-2">
                    {item.description || "PREMIUM FABRIC"}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 text-center bg-black/40">
                  <h3 className="text-lg font-playfair text-white mb-1">{item.title || item.name}</h3>
                  <p className="text-luxury-green font-montserrat font-bold mb-6">Rs. {item.price}</p>
                  
                  <button 
                    onClick={() => sendOrder(item.title || item.name, item.price)}
                    className="w-full py-4 border border-white/10 hover:border-luxury-green text-white text-[9px] font-bold uppercase tracking-[0.3em] transition-all duration-300 hover:bg-luxury-green/10"
                  >
                    Inquire via WhatsApp
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-white text-center col-span-full opacity-50 uppercase tracking-widest text-xs">
              No Unstitched Fabric available at the moment.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Unstitched;