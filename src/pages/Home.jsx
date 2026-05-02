import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Truck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="space-y-32 pb-32">
      <Hero />

      {/* Marquee Section (The "WOW" factor) */}
      <div className="overflow-hidden bg-white/5 py-10 border-y border-white/5 whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-flex gap-20 items-center text-4xl font-black text-white/20 tracking-tighter italic"
        >
          <span>PREMIUM GEAR</span>
          <span>•</span>
          <span>NEOSTORE EXCLUSIVE</span>
          <span>•</span>
          <span>ELITE COLLECTION 2026</span>
          <span>•</span>
          <span>FUTURE OF SHOPPING</span>
          <span>•</span>
          <span>AUTHENTIC QUALITY</span>
          <span>•</span>
          <span>LIMITED EDITIONS</span>
        </motion.div>
      </div>

      {/* Bento Grid Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[240px]">
          <Link to="/shop?category=Tech" className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-[40px] bg-slate-900 border border-white/10">
            <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" alt="Tech" />
            <div className="absolute inset-0 p-10 flex flex-col justify-end">
              <h3 className="text-4xl font-black text-white tracking-tighter uppercase">Tech Elite</h3>
              <p className="text-slate-400 mt-2 font-medium uppercase text-[10px] tracking-widest">Future is here.</p>
            </div>
          </Link>
          
          <Link to="/shop?category=Fashion" className="md:col-span-2 md:row-span-1 relative group overflow-hidden rounded-[40px] bg-primary-600 border border-white/10">
            <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" alt="Fashion" />
            <div className="absolute inset-0 p-8 flex items-center justify-between">
              <h3 className="text-2xl font-black text-white tracking-tighter uppercase">Streetwear</h3>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black group-hover:bg-primary-400 group-hover:text-white transition-colors">
                <ArrowRight className="w-6 h-6" />
              </div>
            </div>
          </Link>

          <Link to="/shop?category=Accessories" className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-[40px] glass-card">
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700" alt="Accessories" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h3 className="text-xl font-black text-white tracking-tighter uppercase">Essentials</h3>
            </div>
          </Link>

          <Link to="/shop?category=Gear" className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-[40px] glass-card">
            <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700" alt="Gear" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h3 className="text-xl font-black text-white tracking-tighter uppercase">Gear</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-16">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-primary-500 font-black text-xs uppercase tracking-[0.3em]">
              <Sparkles className="w-4 h-4" /> Recommended
            </div>
            <h2 className="text-5xl font-black text-white tracking-tighter">PEAK SELECTIONS</h2>
          </div>
          <Link to="/shop" className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-white text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
            View All Store
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Feature Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[60px] p-12 md:p-20 grid md:grid-cols-3 gap-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px] -z-10"></div>
          <div className="space-y-6">
            <Truck className="w-12 h-12 text-primary-500" />
            <h4 className="text-2xl font-black tracking-tighter">GLOBAL SHIPPING</h4>
            <p className="text-slate-400 text-sm leading-relaxed">No matter where you are, our premium products reach you with the speed of light.</p>
          </div>
          <div className="space-y-6">
            <Shield className="w-12 h-12 text-primary-500" />
            <h4 className="text-2xl font-black tracking-tighter">SECURED VAULT</h4>
            <p className="text-slate-400 text-sm leading-relaxed">Payments are encrypted with military-grade protocols. Your safety is non-negotiable.</p>
          </div>
          <div className="space-y-6">
            <Zap className="w-12 h-12 text-primary-500" />
            <h4 className="text-2xl font-black tracking-tighter">LIFETIME ACCESS</h4>
            <p className="text-slate-400 text-sm leading-relaxed">Once you are a NeoStore member, you get priority access to all future elite drops.</p>
          </div>
        </div>
      </section>

      {/* Promo Banner Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative h-[500px] rounded-[60px] overflow-hidden group border border-white/5">
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&q=80" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            alt="Promo"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent p-12 md:p-20 flex flex-col justify-center">
            <div className="max-w-xl space-y-8">
              <span className="bg-primary-500 text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.3em] shadow-lg shadow-primary-500/50">Season Launch</span>
              <h2 className="text-6xl font-black text-white tracking-tighter leading-none uppercase">Step Into The <br/><span className="text-primary-500">Multiverse.</span></h2>
              <p className="text-slate-300 text-lg font-medium leading-relaxed">Experience the convergence of technology and fashion with our Summer 2026 collection.</p>
              <Link to="/shop" className="inline-flex items-center gap-4 bg-white text-black px-10 py-5 rounded-3xl font-black uppercase text-[11px] tracking-widest hover:bg-primary-500 hover:text-white transition-all group/btn shadow-2xl">
                Explore Collection <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
