import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import { db } from '../firebase'; 
import { collection, onSnapshot, query, where, orderBy } from 'firebase/firestore';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const adminWhatsApp = "923XXXXXXXXX"; // Apna number check kar lena

  useEffect(() => {
    // Yahan humne 'where' filter lagaya hai jo sirf featured products uthayega
    const q = query(
      collection(db, "ads"), 
      where("showOnHome", "==", true), // Sirf wo dikhao jo home ke liye select hain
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
      console.error("Filter Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const sendWhatsApp = (productName, price) => {
    const message = `Assalam-o-Alaikum! Mujhe ye dress order karna hai:\n\n*Product:* ${productName}\n*Price:* Rs. ${price}\n\nKindly details share kar dein.`;
    const url = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <main className="bg-luxuryBlack min-h-screen">
      <Hero />

      <section className="py-24 px-6 md:px-20 bg-luxuryBlack">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-white text-4xl md:text-5xl font-playfair mb-4">
            Our <span className="text-luxuryGreen italic">Signature</span> Collection
          </h2>
          <div className="w-24 h-[1px] bg-luxuryGreen mx-auto"></div>
        </motion.div>

        {loading ? (
          <div className="text-white text-center">Loading Collection...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {products.length > 0 ? (
              products.map((product) => (
                <motion.div 
                  key={product.id}
                  whileHover={{ y: -10 }}
                  className="group relative bg-black/40 border border-white/5 overflow-hidden"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      src={product.imageUrl || product.image} 
                      alt={product.title || product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6 text-center">
                    <h3 className="text-white font-playfair text-xl mb-2">{product.title || product.name}</h3>
                    <p className="text-luxuryGreen font-montserrat font-semibold mb-6">Rs. {product.price}</p>
                    
                    <button 
                      onClick={() => sendWhatsApp(product.title || product.name, product.price)}
                      className="w-full py-4 bg-premium-gradient text-white text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                    >
                      Order on WhatsApp
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-white text-center col-span-full opacity-50">
                Home page ke liye koi ad select nahi kiya gaya.
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;