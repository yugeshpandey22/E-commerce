import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Admin from './pages/Admin';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import ParticlesComponent from './components/ui/particles-bg';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
        <div className="min-h-screen bg-slate-950 selection:bg-primary-500/30 selection:text-white relative">
          {/* Global Particles Background */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <ParticlesComponent />
          </div>

          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar onCartClick={() => setIsCartOpen(true)} />
            
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </main>

            <Footer />
          </div>

          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </div>
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
