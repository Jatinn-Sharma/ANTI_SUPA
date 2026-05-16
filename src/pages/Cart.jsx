import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { HiOutlineTrash } from 'react-icons/hi';
import { motion } from 'framer-motion';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center relative z-10">
        <div className="glassmorphism-dark p-12 rounded-3xl border border-white/10 max-w-2xl mx-auto">
          <h2 className="text-4xl font-poppins font-bold mb-4 text-glow">Your inventory is empty</h2>
          <p className="text-secondary text-lg mb-8">Looks like you haven't added any gear to your loadout yet.</p>
          <Link to="/shop" className="btn-neon px-8 py-4 uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(124,58,237,0.3)]">
            Equip Gear
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
      <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-12 text-glow">Loadout Overview</h1>
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-grow">
          <div className="glassmorphism-dark rounded-3xl p-6 border border-white/10">
            {cartItems.map((item, index) => (
              <motion.div layout key={item.id} className={`flex gap-6 py-6 ${index !== cartItems.length - 1 ? 'border-b border-white/5' : ''}`}>
                <div className="w-24 h-32 bg-surface/50 rounded-xl overflow-hidden flex-shrink-0 border border-white/5 relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-50 z-10 mix-blend-multiply" />
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-poppins font-bold text-lg text-white group-hover:text-glow-accent transition-colors">{item.title}</h3>
                      <span className="inline-block mt-1 text-xs uppercase tracking-wider text-purple-400 bg-purple-500/10 border border-purple-500/30 px-2 py-0.5 rounded-full">{item.category}</span>
                    </div>
                    <p className="font-bold text-white drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="flex items-center bg-bg border border-white/10 rounded-full px-3 py-1">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 text-secondary hover:text-white transition-colors">-</button>
                      <span className="px-3 text-sm font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 text-secondary hover:text-white transition-colors">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-secondary hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all border border-transparent hover:border-red-500/30">
                      <HiOutlineTrash className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="w-full lg:w-96">
          <div className="glassmorphism-dark p-8 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(124,58,237,0.1)] sticky top-28">
            <h3 className="text-2xl font-poppins font-bold mb-6 border-b border-white/5 pb-4 text-glow">Summary</h3>
            <div className="space-y-4 mb-6 text-sm text-secondary">
              <div className="flex justify-between"><span>Subtotal</span><span className="text-white">${cartTotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Cyber-Link Logistics</span><span className="text-purple-400">Included</span></div>
            </div>
            <div className="border-t border-white/5 pt-6 flex justify-between items-center mb-8">
              <span className="text-lg text-secondary">Total</span>
              <span className="text-3xl font-bold text-white drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">${cartTotal.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full btn-neon py-4 font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(124,58,237,0.3)]"
            >
              Initialize Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
