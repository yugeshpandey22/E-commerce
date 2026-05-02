import React from 'react';
import { ArrowRight, Play, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
      {/* Abstract Background Shapes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
              <Star className="w-3 h-3 fill-current" /> New Collection Live
            </div>
            <h1 className="text-6xl sm:text-8xl font-black text-white leading-tight tracking-tighter mb-8">
              CRAFTED <br /> FOR THE <br /> <span className="bg-gradient-to-r from-primary-400 to-blue-600 bg-clip-text text-transparent">ELITE.</span>
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-md leading-relaxed">
              Experience the pinnacle of luxury and performance. Our latest collection is now available for those who never settle.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="px-10 py-5 bg-white text-black font-black rounded-full hover:bg-primary-400 hover:text-white transition-all shadow-2xl shadow-white/10 flex items-center gap-3 uppercase text-xs tracking-widest">
                Start Exploring <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="px-10 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-all backdrop-blur-md flex items-center gap-3 uppercase text-xs tracking-widest">
                Watch Film <Play className="w-4 h-4 fill-current" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 animate-float">
              <img 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80" 
                alt="Product" 
                className="rounded-[40px] shadow-2xl shadow-primary-500/20 rotate-6 hover:rotate-0 transition-transform duration-700"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl">
                <p className="text-black font-black text-2xl tracking-tighter">$299.00</p>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Limited Edition</p>
              </div>
            </div>
            {/* Decorative dots/lines */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border border-white/5 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 -right-20 w-60 h-[1px] bg-gradient-to-r from-white/20 to-transparent"></div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
