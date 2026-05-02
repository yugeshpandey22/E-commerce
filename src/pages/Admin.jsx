import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit3, Package, Tag, DollarSign, Image as ImageIcon, Layout, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    brand: '',
    image: '',
    description: ''
  });

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost/api/get_products.php');
      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Fetch error:", error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isEditing 
      ? 'http://localhost/api/update_product.php' 
      : 'http://localhost/api/add_product.php';
    
    const payload = isEditing ? { ...formData, id: currentId } : formData;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.success) {
        setIsModalOpen(false);
        resetForm();
        fetchProducts();
      }
    } catch (error) {
      alert("Error processing request. Check your PHP server.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const response = await fetch('http://localhost/api/delete_product.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const result = await response.json();
      if (result.success) fetchProducts();
    } catch (error) {
      alert("Error deleting product.");
    }
  };

  const openEditModal = (product) => {
    setIsEditing(true);
    setCurrentId(product.id);
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      brand: product.brand,
      image: product.image,
      description: product.description
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData({ name: '', price: '', category: '', brand: '', image: '', description: '' });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16">
        <div className="space-y-4">
          <h1 className="text-6xl font-black text-white tracking-tighter uppercase">Inventory<span className="text-primary-500">.</span></h1>
          <p className="text-slate-500 font-black uppercase text-[10px] tracking-[0.3em]">Command Center</p>
        </div>
        <button 
          onClick={() => { resetForm(); setIsModalOpen(true); }}
          className="flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-3xl font-black uppercase text-xs tracking-widest transition-all shadow-2xl shadow-primary-500/20"
        >
          <Plus className="w-5 h-5" /> Add New Item
        </button>
      </div>

      <div className="glass-card rounded-[40px] overflow-hidden border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Product</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Brand/Cat</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Price</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr><td colSpan="4" className="p-20 text-center text-slate-500 font-bold uppercase tracking-widest animate-pulse">Scanning Database...</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan="4" className="p-20 text-center text-slate-500 font-bold uppercase tracking-widest">No products found in database</td></tr>
              ) : products.map((product) => (
                <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <img src={product.image} className="w-12 h-12 rounded-xl object-cover border border-white/10" alt="" />
                      <div>
                        <p className="text-white font-bold">{product.name}</p>
                        <p className="text-slate-500 text-[10px] font-bold uppercase truncate max-w-[200px]">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-white/5 text-[9px] font-black text-primary-500 rounded-full border border-primary-500/20">{product.brand}</span>
                      <span className="px-3 py-1 bg-white/5 text-[9px] font-black text-slate-400 rounded-full border border-white/10">{product.category}</span>
                    </div>
                  </td>
                  <td className="p-6 text-white font-black">${product.price}</td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => openEditModal(product)}
                        className="p-3 text-slate-500 hover:text-primary-500 hover:bg-primary-500/10 rounded-xl transition-all"
                      >
                        <Edit3 className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-3 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-slate-900 rounded-[40px] border border-white/10 p-12 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-3xl font-black text-white tracking-tighter uppercase">
                  {isEditing ? 'Edit Product' : 'New Product'}
                  <span className="text-primary-500">.</span>
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-500 hover:text-white"><X /></button>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Package className="w-3 h-3"/> Name</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-primary-500 outline-none" placeholder="Elite Watch Series 5" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><DollarSign className="w-3 h-3"/> Price</label>
                  <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-primary-500 outline-none" placeholder="199.99" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Tag className="w-3 h-3"/> Category</label>
                  <input required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-primary-500 outline-none" placeholder="Tech / Fashion" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Layout className="w-3 h-3"/> Brand</label>
                  <input required value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-primary-500 outline-none" placeholder="Sony / Nike" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><ImageIcon className="w-3 h-3"/> Image URL</label>
                  <input required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-primary-500 outline-none" placeholder="https://..." />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</label>
                  <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-primary-500 outline-none h-32" placeholder="Tell the story of this product..." />
                </div>
                <button type="submit" className="col-span-2 py-5 bg-white text-black font-black rounded-2xl uppercase text-xs tracking-widest hover:bg-primary-500 hover:text-white transition-all shadow-2xl">
                  {isEditing ? 'Save Changes' : 'Deploy to Store'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Admin;
