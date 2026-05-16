import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../supabase/client';
import ProductCard from '../components/ProductCard';
import ParticleBackground from '../components/ParticleBackground';

const Home = () => {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      const { data } = await supabase.from('products').select('*').limit(4);
      if (data && data.length > 0) {
        setTrending(data);
      } else {
        // Fallback realistic products if DB is empty
        setTrending([
          {
            id: '1',
            title: 'Neon Flux Sneakers',
            price: 240.00,
            category: 'shoes',
            rating: 4.9,
            reviews: 142,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop'
          },
          {
            id: '2',
            title: 'Cyberpunk Vision Specs',
            price: 180.00,
            category: 'sunglasses',
            rating: 4.7,
            reviews: 89,
            image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop'
          },
          {
            id: '3',
            title: 'Quantum Tech Hoodie',
            price: 120.00,
            category: 'hoodies',
            rating: 4.8,
            reviews: 256,
            image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop'
          },
          {
            id: '4',
            title: 'Holographic Chrono Watch',
            price: 550.00,
            category: 'watches',
            rating: 5.0,
            reviews: 64,
            image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1000&auto=format&fit=crop'
          }
        ]);
      }
      setLoading(false);
    };
    fetchTrending();
  }, []);

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-bg border-b border-white/5">
        <ParticleBackground />
        
        {/* Gradients to blend particles */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-transparent to-bg z-10" />

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-bold font-poppins text-primary mb-6 tracking-tight text-glow"
          >
            Discover Style.<br/>
            <span className="text-glow-accent italic">Defined by You.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-2xl text-secondary mb-10 max-w-2xl font-light leading-relaxed"
          >
            Premium quality. Timeless design. Made for the modern visionary. Step into the future of luxury.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link to="/shop" className="btn-neon px-10 py-4 text-sm font-bold tracking-widest uppercase shadow-lg border border-purple-500/50">
              Shop Now
            </Link>
            <Link to="/categories" className="glassmorphism-dark text-primary px-10 py-4 text-sm font-bold tracking-widest uppercase hover:bg-white/10 transition-all duration-300 rounded-full border border-white/10 hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              Explore Categories
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative z-20">
        <div className="text-center mb-20 relative">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4 text-glow">Trending Now</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full neon-glow-purple"></div>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="animate-pulse glassmorphism-dark p-4 rounded-2xl">
                <div className="aspect-[3/4] bg-surface/80 rounded-xl mb-4 border border-white/5"></div>
                <div className="h-5 bg-surface rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-surface rounded w-1/4"></div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {trending.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default Home;