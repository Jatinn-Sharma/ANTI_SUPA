import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="relative z-10 bg-surface/50 border-t border-white/10 pt-16 pb-8 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold font-poppins tracking-tighter mb-4 block text-glow flex items-center gap-2">
              VELORA
              <div className="w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(124,58,237,1)]"></div>
            </Link>
            <p className="text-sm text-secondary font-light mt-4 leading-relaxed">
              Premium minimal fashion for the modern visionary. Step into the future of luxury.
            </p>
          </div>
          <div>
            <h4 className="font-poppins font-semibold mb-6 text-white tracking-widest uppercase text-sm">Shop</h4>
            <ul className="space-y-4 text-sm text-secondary">
              <li><Link to="/shop" className="hover:text-purple-400 transition-colors drop-shadow-[0_0_8px_rgba(124,58,237,0)] hover:drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-purple-400 transition-colors drop-shadow-[0_0_8px_rgba(124,58,237,0)] hover:drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]">Best Sellers</Link></li>
              <li><Link to="/categories" className="hover:text-purple-400 transition-colors drop-shadow-[0_0_8px_rgba(124,58,237,0)] hover:drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]">Clothing</Link></li>
              <li><Link to="/categories" className="hover:text-purple-400 transition-colors drop-shadow-[0_0_8px_rgba(124,58,237,0)] hover:drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-poppins font-semibold mb-6 text-white tracking-widest uppercase text-sm">Support</h4>
            <ul className="space-y-4 text-sm text-secondary">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors drop-shadow-[0_0_8px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">FAQ</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors drop-shadow-[0_0_8px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">Shipping & Returns</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors drop-shadow-[0_0_8px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">Contact Us</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors drop-shadow-[0_0_8px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">Size Guide</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-poppins font-semibold mb-6 text-white tracking-widest uppercase text-sm">Newsletter</h4>
            <p className="text-sm text-secondary mb-4 leading-relaxed">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex border-b border-white/20 pb-2 focus-within:border-purple-500 transition-colors">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent border-none outline-none w-full text-sm flex-grow placeholder:text-secondary/50 text-white"
              />
              <button type="submit" className="text-sm font-bold uppercase tracking-wider text-purple-400 hover:text-blue-400 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-secondary/50">&copy; {new Date().getFullYear()} Velora. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-xs text-secondary/50">
            <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
