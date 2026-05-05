import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { db } from '../firebase'; // Firebase config import
import { collection, onSnapshot, query, where, orderBy } from 'firebase/firestore';

const Stitched = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Yahan apna sahi WhatsApp number likhein (baghair '+' ke)
  const adminWhatsApp = "923XXXXXXXXX"; 

  useEffect(() => {
    // Firestore query: Sirf "stitched" category wale products uthayega
    const q = query(
      collection(db, "ads"), 
      where("category", "==", "stitched"), 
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

  const handleOrder = (name, price) => {
    const message = `Assalam-o-Alaikum! Mujhe ye *Stitched Dress* order karna hai:\n\n*Product:* ${name}\n*Price:* Rs. ${price}\n\nKindly details share kar dein.`;
    const url = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="pt-32 pb-20 px-6 md:px-20 bg-luxury-black min-h-screen">
      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-playfair text-white mb-4 uppercase">
          Stitched <span className="text-luxury-green italic text-4xl md:text-5xl">Collection</span>
        </h1>
        <div className="w-20 h-[1px] bg-luxury-green mx-auto mb-4"></div>
        <p className="text-gray-400 font-montserrat uppercase text-[10px] tracking-[0.4em]">Ready to Wear Luxury</p>
      </motion.div>

      {/* Product Grid */}
      {loading ? (
        <div className="text-white text-center tracking-widest text-xs uppercase">Loading Stitched Collection...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.length > 0 ? (
            products.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -10 }}
                className="group relative bg-white/5 border border-white/5 overflow-hidden rounded-sm"
              >
                {/* Image Section */}
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={product.imageUrl || product.image} 
                    alt={product.title || product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>

                {/* Info Section */}
                <div className="p-8 text-center bg-black/40 backdrop-blur-sm border-t border-white/5">
                  <h3 className="text-white font-playfair text-xl mb-2 tracking-wide">{product.title || product.name}</h3>
                  <p className="text-luxury-green font-montserrat font-bold mb-6 text-sm">Rs. {product.price}</p>
                  
                  <button 
                    onClick={() => handleOrder(product.title || product.name, product.price)}
                    className="w-full py-4 bg-premium-gradient text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300"
                  >
                    Order via WhatsApp
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-white text-center col-span-full opacity-50 uppercase tracking-widest text-[10px]">
              No Stitched dresses found.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Stitched;