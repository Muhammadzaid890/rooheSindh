import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';

// Dummy Data (Inhein hum baad mein alag file mein bhi rakh sakte hain)
const products = [
  {
    id: 1,
    name: "Royal Emerald Velvet",
    price: "18,500",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80", // Placeholder
  },
  {
    id: 2,
    name: "Midnight Sapphire Silk",
    price: "22,000",
    image: "https://images.unsplash.com/photo-1539008835270-2d93e8392f39?auto=format&fit=crop&q=80", // Placeholder
  },
  {
    id: 3,
    name: "Amethyst Grace Gown",
    price: "25,500",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80", // Placeholder
  }
];

const Home = () => {
  const adminWhatsApp = "923XXXXXXXXX"; // Apna WhatsApp number yahan likhein

  const sendWhatsApp = (productName, price) => {
    const message = `Assalam-o-Alaikum! Mujhe ye dress order karna hai:\n\n*Product:* ${productName}\n*Price:* Rs. ${price}\n\nKindly details share kar dein.`;
    const url = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <main className="bg-luxuryBlack min-h-screen">
      {/* 1. Animated Hero Section */}
      <Hero />

      {/* 2. Signature Collection Section */}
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

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -10 }}
              className="group relative bg-black/40 border border-white/5 overflow-hidden"
            >
              {/* Product Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Product Info */}
              <div className="p-6 text-center">
                <h3 className="text-white font-playfair text-xl mb-2">{product.name}</h3>
                <p className="text-luxuryGreen font-montserrat font-semibold mb-6">Rs. {product.price}</p>
                
                {/* Blue + Purple Gradient Button */}
                <button 
                  onClick={() => sendWhatsApp(product.name, product.price)}
                  className="w-full py-4 bg-premium-gradient text-white text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Order on WhatsApp
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;