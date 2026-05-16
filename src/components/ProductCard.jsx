import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { HiHeart, HiOutlineHeart, HiShoppingCart } from 'react-icons/hi';
import Image from './Image';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const isWished = isInWishlist(product.id);

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glassmorphism-dark rounded-2xl overflow-hidden group border border-white/5 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.2)] transition-all duration-300"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <Image 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
          />
        </Link>
        
        {/* Wishlist Button */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-4 right-4 z-10 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors"
        >
          {isWished ? (
            <HiHeart className="w-5 h-5 text-purple-500 drop-shadow-[0_0_8px_rgba(124,58,237,0.8)]" />
          ) : (
            <HiOutlineHeart className="w-5 h-5 text-white" />
          )}
        </button>

        {/* Quick Add Button overlay */}
        <div className="absolute bottom-0 inset-x-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button 
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-full btn-neon py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-bold tracking-wider uppercase border border-purple-500/50"
          >
            <HiShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="text-lg font-poppins font-semibold text-white group-hover:text-purple-400 transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>
          <span className="text-lg font-bold text-white drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] ml-4">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs uppercase tracking-wider text-secondary/70">
            {product.category}
          </span>
          <div className="flex items-center text-xs text-yellow-500 drop-shadow-[0_0_4px_rgba(234,179,8,0.5)]">
            ★ <span className="text-secondary ml-1">{product.rating || 5.0}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;