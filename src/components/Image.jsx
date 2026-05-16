import { useState } from 'react';
import { motion } from 'framer-motion';

const Image = ({ src, alt, className, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-surface/50 ${className || ''}`} {...props}>
      {!isLoaded && (
        <div className="absolute inset-0 animate-pulse bg-white/5" />
      )}
      <motion.img
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
};

export default Image;