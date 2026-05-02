import React from 'react';
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-4 top-4 bottom-4 w-full max-w-md glass-nav rounded-[40px] shadow-2xl z-[70] flex flex-col overflow-hidden border border-white/10"
          >
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-2xl font-black text-white tracking-tighter flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-primary-500" /> CART
              </h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-slate-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 bg-white/5 rounded-[32px] flex items-center justify-center mb-6 border border-white/5">
                    <ShoppingBag className="w-10 h-10 text-slate-700" />
                  </div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-widest">Empty Vault</h3>
                  <p className="text-slate-500 mt-2 text-sm">Your elite selection awaits.</p>
                  <button 
                    onClick={onClose}
                    className="mt-8 px-8 py-3 bg-white text-black rounded-full font-black text-[10px] uppercase tracking-[0.2em]"
                  >
                    Start Curating
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-6 group">
                    <div className="w-24 h-24 rounded-3xl overflow-hidden bg-white/5 flex-shrink-0 border border-white/5">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                      <div>
                        <h4 className="font-bold text-white truncate text-lg tracking-tight">{item.name}</h4>
                        <p className="text-primary-500 font-black text-sm uppercase tracking-wider">${item.price}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center bg-white/5 rounded-xl border border-white/10 overflow-hidden">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-white/10 text-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-black text-white">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-white/10 text-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-600 hover:text-red-500 p-2 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-white/5 bg-black/40 backdrop-blur-xl space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span className="text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-widest">
                    <span>Logistics</span>
                    <span className="text-green-500">Comped</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-2xl font-black text-white tracking-tighter">
                  <span>TOTAL</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full py-5 bg-white text-black font-black rounded-3xl flex items-center justify-center gap-3 hover:bg-primary-500 hover:text-white transition-all shadow-2xl shadow-white/5 uppercase text-xs tracking-[0.2em]">
                  Initialize Checkout <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
