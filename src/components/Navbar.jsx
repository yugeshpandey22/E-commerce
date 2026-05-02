import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onCartClick }) => {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const ShoppingCart = Icons.ShoppingCart || Icons.ShoppingBag;
  const User = Icons.User;
  const Menu = Icons.Menu;
  const X = Icons.X;
  const Search = Icons.Search;
  const Heart = Icons.Heart;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Collections', path: '/shop?category=Tech' },
    { name: 'Sale', path: '/shop?category=Fashion' },
  ];

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchVal.trim())}`);
      setIsSearchOpen(false);
      setSearchVal('');
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
          ? 'py-4 bg-black/80 backdrop-blur-2xl border-b border-white/5' 
          : 'py-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="group flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-lg shadow-primary-500/20">
                <span className="text-white font-black text-xl">N</span>
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">NEO<span className="text-primary-500">.</span></span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path}
                  className={`text-[11px] font-black uppercase tracking-[0.25em] transition-all hover:text-primary-400 ${
                    location.pathname === link.path ? 'text-primary-500' : 'text-slate-400'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <div className="relative flex items-center">
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.form 
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 240, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      onSubmit={handleSearch}
                      className="absolute right-0 flex items-center"
                    >
                      <input 
                        autoFocus
                        type="text"
                        placeholder="Search products..."
                        value={searchVal}
                        onChange={(e) => setSearchVal(e.target.value)}
                        onBlur={() => !searchVal && setIsSearchOpen(false)}
                        className="w-full bg-white/10 border border-white/20 rounded-xl py-2 pl-4 pr-10 text-white text-xs focus:outline-none focus:border-primary-500 backdrop-blur-md"
                      />
                    </motion.form>
                  )}
                </AnimatePresence>
                <button 
                  onClick={() => isSearchOpen ? handleSearch() : setIsSearchOpen(true)}
                  className={`relative z-10 p-2 transition-colors ${isSearchOpen ? 'text-primary-500' : 'text-slate-400 hover:text-white'}`}
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
              <button className="hidden sm:flex p-2 text-slate-400 hover:text-white transition-colors relative">
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[8px] font-black w-3.5 h-3.5 flex items-center justify-center rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <Link to="/admin" className="hidden sm:flex p-2 text-slate-400 hover:text-white transition-colors">
                <User className="w-5 h-5" />
              </Link>
              
              <button 
                onClick={onCartClick}
                className="group relative flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2.5 rounded-2xl transition-all"
              >
                <div className="relative">
                  <ShoppingCart className="w-5 h-5 text-white" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary-500 text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full shadow-lg shadow-primary-500/50">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-white">Bag</span>
              </button>

              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-white bg-white/5 rounded-xl border border-white/10"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-32 px-6"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-black text-white tracking-tighter hover:text-primary-500 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 border-t border-white/5 flex gap-6">
                <button className="px-8 py-4 bg-primary-500 text-white font-black rounded-2xl w-full uppercase text-xs tracking-widest">
                  Login / Register
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
