import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi';

const OrderSuccess = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 relative z-10">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]"></div>
      </div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        className="max-w-md w-full glassmorphism-dark p-10 rounded-3xl shadow-[0_0_50px_rgba(124,58,237,0.15)] border border-white/10 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 to-transparent pointer-events-none" />
        <HiCheckCircle className="w-24 h-24 text-purple-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(124,58,237,0.8)] relative z-10" />
        <h1 className="text-4xl font-poppins font-bold mb-4 text-glow relative z-10">Transmission Secure</h1>
        <p className="text-secondary mb-8 text-lg relative z-10">
          Your order has been logged into the mainframe. Cyber-Link logistics will dispatch your gear shortly.
        </p>
        <Link to="/shop" className="btn-neon px-8 py-4 w-full font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(124,58,237,0.3)] block relative z-10">
          Return to Hub
        </Link>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
