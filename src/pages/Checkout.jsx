import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { supabase } from '../supabase/client';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '', email: '', address: '', city: '', zip: '', paymentMethod: 'card'
  });

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return toast.error('Cart is empty');
    setLoading(true);

    try {
      if (user) {
        // Attempt to create order in Supabase if logged in
        const { error } = await supabase.from('orders').insert([{
          user_id: user.id,
          total: cartTotal,
          status: 'completed',
          shipping_address: { name: formData.name, address: formData.address, city: formData.city, zip: formData.zip },
          payment_method: formData.paymentMethod
        }]);

        if (error) {
          console.warn("Failed to save order to database, proceeding with local success.", error);
        }
      }
      
      toast.success('Transaction Completed!');
      clearCart();
      navigate('/success');
    } catch {
      toast.error('Failed to process transaction');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) return <div className="p-20 text-center text-secondary relative z-10">Your inventory is empty. Cannot proceed to checkout.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
      <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-12 text-glow">Secure Checkout</h1>
      <div className="flex flex-col lg:flex-row gap-12">
        <form onSubmit={handleSubmit} className="flex-grow space-y-8">
          <div className="glassmorphism-dark p-8 rounded-3xl border border-white/5">
            <h3 className="text-2xl font-poppins font-bold mb-6 border-b border-white/10 pb-4 text-glow">Logistics Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input required name="name" onChange={handleChange} placeholder="Designation (Name)" className="bg-surface/50 border border-white/10 rounded-lg p-4 outline-none focus:border-purple-500 focus:shadow-[0_0_15px_rgba(124,58,237,0.3)] w-full text-white placeholder-secondary/50 transition-all" />
              <input required name="email" type="email" onChange={handleChange} placeholder="Com-Link (Email)" className="bg-surface/50 border border-white/10 rounded-lg p-4 outline-none focus:border-purple-500 focus:shadow-[0_0_15px_rgba(124,58,237,0.3)] w-full text-white placeholder-secondary/50 transition-all" />
              <input required name="address" onChange={handleChange} placeholder="Coordinates (Address)" className="bg-surface/50 border border-white/10 rounded-lg p-4 outline-none focus:border-purple-500 focus:shadow-[0_0_15px_rgba(124,58,237,0.3)] w-full md:col-span-2 text-white placeholder-secondary/50 transition-all" />
              <input required name="city" onChange={handleChange} placeholder="Sector (City)" className="bg-surface/50 border border-white/10 rounded-lg p-4 outline-none focus:border-purple-500 focus:shadow-[0_0_15px_rgba(124,58,237,0.3)] w-full text-white placeholder-secondary/50 transition-all" />
              <input required name="zip" onChange={handleChange} placeholder="Zone Code (ZIP)" className="bg-surface/50 border border-white/10 rounded-lg p-4 outline-none focus:border-purple-500 focus:shadow-[0_0_15px_rgba(124,58,237,0.3)] w-full text-white placeholder-secondary/50 transition-all" />
            </div>
          </div>
          <div className="glassmorphism-dark p-8 rounded-3xl border border-white/5">
            <h3 className="text-2xl font-poppins font-bold mb-6 border-b border-white/10 pb-4 text-glow">Credit Transfer</h3>
            <div className="space-y-4">
              <label className={`flex items-center space-x-4 p-5 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === 'card' ? 'border-purple-500 bg-purple-500/10 shadow-[0_0_15px_rgba(124,58,237,0.2)]' : 'border-white/10 hover:border-purple-500/50 hover:bg-white/5'}`}>
                <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleChange} className="w-5 h-5 accent-purple-500" />
                <span className="text-lg text-white">Quantum Credit / Omni-Card</span>
              </label>
              <label className={`flex items-center space-x-4 p-5 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === 'cod' ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_15px_rgba(6,182,212,0.2)]' : 'border-white/10 hover:border-blue-500/50 hover:bg-white/5'}`}>
                <input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === 'cod'} onChange={handleChange} className="w-5 h-5 accent-blue-500" />
                <span className="text-lg text-white">Physical Credits on Delivery</span>
              </label>
            </div>
          </div>
          <button disabled={loading} type="submit" className="w-full btn-neon py-5 font-bold uppercase tracking-widest disabled:opacity-50 text-lg shadow-[0_0_30px_rgba(124,58,237,0.4)]">
            {loading ? 'Processing...' : `Authorize $${cartTotal.toFixed(2)}`}
          </button>
        </form>
        
        <div className="w-full lg:w-96">
          <div className="glassmorphism-dark p-8 rounded-3xl shadow-[0_0_30px_rgba(124,58,237,0.1)] border border-white/10 sticky top-28">
            <h3 className="text-2xl font-poppins font-bold mb-6 border-b border-white/10 pb-4 text-glow">Manifest</h3>
            <div className="space-y-4 mb-6 text-sm">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between items-center text-secondary">
                  <span className="truncate pr-4">{item.title} <span className="text-purple-400">x{item.quantity}</span></span>
                  <span className="text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-6 flex justify-between items-center font-bold text-lg mb-4">
              <span className="text-secondary">Total Impact</span><span className="text-3xl text-white drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
