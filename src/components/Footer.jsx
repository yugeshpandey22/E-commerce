import React from 'react';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const Facebook = Icons.Facebook || Icons.Ghost;
  const Twitter = Icons.Twitter || Icons.Ghost;
  const Instagram = Icons.Instagram || Icons.Ghost;
  const Youtube = Icons.Youtube || Icons.Ghost;

  return (
    <footer className="bg-black text-slate-500 pt-32 pb-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          {/* Brand Column */}
          <div className="space-y-8">
            <div className="text-3xl font-black tracking-tighter text-white">
              NEO<span className="text-primary-500">.</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Defining the future of retail through elite craftsmanship and next-gen technology.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white hover:text-black rounded-xl flex items-center justify-center transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white hover:text-black rounded-xl flex items-center justify-center transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white hover:text-black rounded-xl flex items-center justify-center transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h3 className="text-white text-xs font-black uppercase tracking-[0.3em]">Directory</h3>
            <ul className="space-y-4 text-sm font-bold">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Elite Drops</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Help */}
          <div className="space-y-8">
            <h3 className="text-white text-xs font-black uppercase tracking-[0.3em]">Support</h3>
            <ul className="space-y-4 text-sm font-bold">
              <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refunds</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Secure Checkout</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h3 className="text-white text-xs font-black uppercase tracking-[0.3em]">Join the Elite</h3>
            <p className="text-sm">Get early access to exclusive collection drops.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500 text-white transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary-500 text-white rounded-xl">
                <Icons.ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-white/5 text-[10px] font-black uppercase tracking-[0.4em]">
          <p>&copy; 2026 NEOSTORE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
            <Link to="/admin" className="text-primary-500 hover:text-white flex items-center gap-1 transition-colors">
              <Icons.ShieldCheck className="w-3 h-3" /> Admin Control
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
