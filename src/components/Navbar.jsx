import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { HiOutlineShoppingCart, HiOutlineUser, HiMenu, HiX } from 'react-icons/hi';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { user, openModal, signOut } = useAuth();
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/categories' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-bg/80 backdrop-blur-lg border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-poppins font-black tracking-tighter text-glow flex items-center gap-2">
            VELORA
            <div className="w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(124,58,237,1)]"></div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`text-sm font-semibold tracking-wider uppercase transition-colors hover:text-purple-400 hover:drop-shadow-[0_0_8px_rgba(124,58,237,0.5)] ${location.pathname === link.path ? 'text-primary' : 'text-secondary'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <Link to="/cart" className="relative text-secondary hover:text-white transition-colors group">
              <HiOutlineShoppingCart className="w-6 h-6 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.8)] border border-bg">
                  {cartCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <button onClick={signOut} className="text-xs uppercase font-bold tracking-wider text-secondary hover:text-red-400 transition-colors">
                  Sign Out
                </button>
              </div>
            ) : (
              <button 
                onClick={() => openModal('login')} 
                className="text-secondary hover:text-purple-400 transition-colors"
              >
                <HiOutlineUser className="w-6 h-6 hover:drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]" />
              </button>
            )}

            {/* Mobile menu button */}
            <button 
              className="md:hidden text-secondary hover:text-white transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <HiX className="w-7 h-7" /> : <HiMenu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-bg/95 backdrop-blur-xl border-b border-white/10 shadow-2xl">
          <div className="px-4 py-6 space-y-4 flex flex-col">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg font-bold tracking-wider uppercase p-2 border-b border-white/5 ${location.pathname === link.path ? 'text-purple-400' : 'text-secondary'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;