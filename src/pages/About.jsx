import { motion } from 'framer-motion';
import { HiOutlineLightBulb, HiOutlineGlobe, HiOutlineHeart } from 'react-icons/hi';
import Image from '../components/Image';

const About = () => {
  return (
    <div className="flex flex-col w-full relative z-10">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-bg border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-bg z-10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold font-poppins mb-6 text-glow"
          >
            The Future of <span className="text-glow-accent italic">Fashion</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl text-secondary font-light drop-shadow-md"
          >
            Redefining luxury through a digital, cyberpunk lens.
          </motion.p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>
        <h2 className="text-4xl font-poppins font-bold mb-8 text-glow">The Velora Philosophy</h2>
        <div className="glassmorphism-dark p-10 rounded-3xl border border-white/5 relative overflow-hidden floating-card shadow-[0_0_30px_rgba(124,58,237,0.1)]">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 pointer-events-none" />
          <p className="text-xl text-secondary leading-relaxed mb-8 relative z-10">
            Born in the digital era, Velora bridges the gap between high-end luxury and futuristic tech-wear. 
            We strip away the excess to focus on what truly matters—exceptional quality, innovative design, and uncompromising aesthetics.
          </p>
          <p className="text-xl text-secondary leading-relaxed relative z-10">
            Every piece in our collection is thoughtfully engineered to seamlessly integrate into your modern, fast-paced lifestyle, 
            offering an experience that is as immersive as it is elegant.
          </p>
        </div>
      </section>

      {/* Features/Values */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-y border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-surface to-bg -z-10" />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="glassmorphism-dark p-10 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]"
            >
              <HiOutlineLightBulb className="w-16 h-16 mx-auto text-purple-400 mb-6 drop-shadow-[0_0_8px_rgba(124,58,237,0.8)]" />
              <h3 className="text-2xl font-poppins font-bold mb-4 text-white">Quantum Design</h3>
              <p className="text-secondary text-lg">Pushing the boundaries of cyberpunk aesthetics to create pieces that radiate energy.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="glassmorphism-dark p-10 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
            >
              <HiOutlineGlobe className="w-16 h-16 mx-auto text-blue-400 mb-6 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
              <h3 className="text-2xl font-poppins font-bold mb-4 text-white">Synthetic Sourcing</h3>
              <p className="text-secondary text-lg">Committed to ethical, lab-grown, and recycled materials to protect our digital and physical world.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
              className="glassmorphism-dark p-10 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]"
            >
              <HiOutlineHeart className="w-16 h-16 mx-auto text-purple-400 mb-6 drop-shadow-[0_0_8px_rgba(124,58,237,0.8)]" />
              <h3 className="text-2xl font-poppins font-bold mb-4 text-white">Engineered Care</h3>
              <p className="text-secondary text-lg">Every stitch, seam, and silhouette is meticulously crafted using precision laser tech.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-poppins font-bold mb-6 text-glow">Meet the Architects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full neon-glow-purple"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
          {[
            {name: 'Elena Rostova', role: 'Creative Director', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop'},
            {name: 'Marcus Chen', role: 'Lead Architect', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop'},
            {name: 'Sarah Jenkins', role: 'Head of Syntax', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop'}
          ].map(member => (
            <div key={member.name} className="text-center group">
              <div className="aspect-square rounded-full overflow-hidden mb-6 w-56 mx-auto relative p-1 bg-gradient-to-tr from-purple-500 to-blue-500 neon-glow-blue transition-all duration-500 hover:scale-105">
                <div className="w-full h-full rounded-full overflow-hidden bg-bg">
                  <Image src={member.img} alt={member.name} imgClassName="group-hover:scale-110 transition-transform duration-700 object-cover mix-blend-luminosity hover:mix-blend-normal" />
                </div>
              </div>
              <h3 className="text-2xl font-poppins font-bold text-white mb-1 group-hover:text-glow-accent transition-colors">{member.name}</h3>
              <p className="text-secondary font-medium tracking-wider uppercase text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
