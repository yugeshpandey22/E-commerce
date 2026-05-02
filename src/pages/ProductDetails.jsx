import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-white">Product not found</h2>
        <button onClick={() => navigate('/shop')} className="mt-4 text-primary-500">Back to Shop</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-primary-500 transition-colors mb-12 uppercase text-[10px] font-black tracking-widest"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-square rounded-[40px] overflow-hidden glass-card border border-white/5"
        >
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-8 left-8">
            <span className="bg-primary-500 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary-500/50">
              {product.category}
            </span>
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex text-primary-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">(128 Reviews)</span>
            </div>
            <h1 className="text-6xl font-black text-white tracking-tighter uppercase leading-none">
              {product.name}
            </h1>
            <p className="text-4xl font-black text-primary-500 tracking-tighter">${product.price}</p>
          </div>

          <p className="text-lg text-slate-400 leading-relaxed font-medium">
            {product.description} Experience the ultimate blend of style and performance with this NeoStore exclusive. Crafted for those who demand excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-white text-black font-black py-5 rounded-3xl flex items-center justify-center gap-3 hover:bg-primary-500 hover:text-white transition-all shadow-2xl uppercase text-xs tracking-widest"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
            <button className="flex-1 bg-white/5 border border-white/10 text-white font-black py-5 rounded-3xl transition-all hover:bg-white/10 uppercase text-xs tracking-widest">
              Check Inventory
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10 border-t border-white/5">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 text-primary-500 rounded-2xl border border-white/10">
                <Truck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-white text-xs font-black uppercase tracking-widest">Free Express</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">3-5 Day Delivery</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 text-primary-500 rounded-2xl border border-white/10">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-white text-xs font-black uppercase tracking-widest">Secure Warranty</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">2 Year Coverage</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Reviews Section */}
      <div className="mt-40 pt-20 border-t border-white/5">
        <div className="flex items-center justify-between mb-20">
          <div className="space-y-3">
            <h2 className="text-5xl font-black text-white tracking-tighter uppercase">Reviews<span className="text-primary-500">.</span></h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">Voices of the community</p>
          </div>
          <button className="px-10 py-4 bg-white/5 border border-white/10 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
            Write Review
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {[
            { name: "Arjun S.", rating: 5, comment: "Absolutely stunning quality. The fit is perfect and the materials feel incredibly premium. Worth every penny." },
            { name: "Priya K.", rating: 4, comment: "Very impressed with the design. Shipping was fast and the packaging was elite. Highly recommended." }
          ].map((review, i) => (
            <div key={i} className="glass-card p-12 rounded-[48px] border border-white/5 space-y-8 hover:shadow-[0_0_40px_rgba(14,165,233,0.05)] transition-all">
              <div className="flex justify-between items-center">
                <div className="flex gap-1 text-primary-500">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] px-3 py-1 bg-white/5 rounded-full border border-white/5">Verified Buyer</span>
              </div>
              <p className="text-slate-300 text-lg font-medium leading-relaxed italic">"{review.comment}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-500 font-black text-sm">
                  {review.name[0]}
                </div>
                <span className="text-sm font-black text-white uppercase tracking-widest">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Similar Products */}
      <div className="mt-40">
        <div className="space-y-3 mb-20">
          <h2 className="text-5xl font-black text-white tracking-tighter uppercase">Related Gear<span className="text-primary-500">.</span></h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">You might also like these</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {products
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 4)
            .map(p => (
              <ProductCard key={p.id} product={p} />
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
