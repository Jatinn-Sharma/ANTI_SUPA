import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabase/client';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const fetchWishlist = async () => {
      const { data, error } = await supabase
        .from('wishlist')
        .select('product_id')
        .eq('user_id', user.id);
        
      if (!error && data) {
        setWishlistItems(data.map(item => item.product_id));
      }
    };

    if (user) {
      fetchWishlist();
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setWishlistItems([]);
    }
  }, [user]);

  const toggleWishlist = async (productId) => {
    if (!user) {
      toast.error('Please sign in to save items');
      return;
    }

    const isWished = wishlistItems.includes(productId);

    if (isWished) {
      setWishlistItems(prev => prev.filter(id => id !== productId));
      await supabase.from('wishlist').delete().match({ user_id: user.id, product_id: productId });
      toast.success('Removed from wishlist');
    } else {
      setWishlistItems(prev => [...prev, productId]);
      await supabase.from('wishlist').insert([{ user_id: user.id, product_id: productId }]);
      toast.success('Added to wishlist');
    }
  };

  const isInWishlist = (productId) => wishlistItems.includes(productId);

  return (
    <WishlistContext.Provider value={{ wishlistItems, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => useContext(WishlistContext);
