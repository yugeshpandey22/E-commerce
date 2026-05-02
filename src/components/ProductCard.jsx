import React from 'react';
import * as Icons from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const isWishlisted = isInWishlist(product.id);
  
  const Plus = Icons.Plus;
  const Eye = Icons.Eye;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] rounded-[32px] overflow-hidden glass-card mb-6 group-hover:shadow-[0_0_40px_rgba(14,165,233,0.1)] transition-all duration-500">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center gap-4">
          <button 
            onClick={() => addToCart(product)}
            className="w-14 h-14 bg-white text-black rounded-2xl shadow-2xl flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all duration-300 scale-90 group-hover:scale-100"
          >
            <Plus className="w-6 h-6" />
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="w-14 h-14 bg-white/10 backdrop-blur-md text-white rounded-2xl border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 scale-90 group-hover:scale-100"
          >
            <Eye className="w-5 h-5" />
          </Link>
        </div>

        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-primary-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-primary-500/50">
            {product.category}
          </span>
          <span className="bg-white/90 backdrop-blur-md text-black text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
            {product.brand}
          </span>
        </div>

        <button 
          onClick={() => toggleWishlist(product)}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 ${
            isWishlisted 
            ? 'bg-red-500 border-red-500 text-white shadow-lg shadow-red-500/30' 
            : 'bg-white/10 border-white/20 text-white hover:bg-white hover:text-black'
          }`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="px-2">
        <Link to={`/product/${product.id}`} className="block group/link">
          <h3 className="text-slate-200 font-bold text-lg leading-tight mb-2 group-hover/link:text-primary-400 transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center justify-between">
          <p className="text-xl font-black text-white tracking-tighter">${product.price}</p>
          <button 
            onClick={() => addToCart(product)}
            className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-500 hover:text-primary-400 transition-colors"
          >
            + Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
