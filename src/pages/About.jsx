import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-20 bg-luxury-black min-h-screen text-white">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-playfair mb-6">
          Our <span className="text-luxury-green italic">Heritage</span>
        </h1>
        <p className="text-gray-400 font-montserrat tracking-[0.3em] uppercase text-xs">Defining Luxury Since 2024</p>
      </motion.div>

      {/* Story Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-playfair border-l-4 border-luxury-green pl-6">The Art of Elegance</h2>
          <p className="text-gray-400 leading-relaxed font-montserrat">
            LUXEBRAND was born out of a passion for timeless fashion. Based in the heart of Karachi, 
            we blend traditional artistry with modern silhouettes to create masterpieces for the contemporary woman.
          </p>
          <p className="text-gray-400 leading-relaxed font-montserrat">
            Every thread tells a story of dedication, and every design is a tribute to the craftsmanship 
            that defines Pakistani culture.
          </p>
        </motion.div>

        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          className="relative group"
        >
          <div className="absolute -inset-4 border border-luxury-green/30 group-hover:inset-0 transition-all duration-500"></div>
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80" 
            alt="Craftsmanship" 
            className="w-full grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </motion.div>
      </div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 max-w-6xl mx-auto text-center">
        {[
          { title: "Quality", desc: "Hand-picked fabrics and premium threads." },
          { title: "Design", desc: "Exclusive patterns that set trends." },
          { title: "Service", desc: "Personalized care for every client." }
        ].map((val, i) => (
          <div key={i} className="p-10 border border-white/5 bg-white/5 backdrop-blur-sm">
            <h3 className="text-luxury-green font-playfair text-2xl mb-4 italic">{val.title}</h3>
            <p className="text-gray-400 text-sm font-montserrat">{val.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;