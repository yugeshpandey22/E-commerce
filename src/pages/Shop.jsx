import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Search, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';
  
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const searchQuery = searchParams.get('q') || '';
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState(2000);
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);

  const categories = useMemo(() => {
    return ['All', ...new Set(data.map(p => p.category))];
  }, [data]);

  const brands = useMemo(() => {
    return ['All', ...new Set(data.map(p => p.brand))];
  }, [data]);

  useEffect(() => {
    // Simulate backend fetch
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Try fetching from real PHP backend
        const response = await fetch('http://localhost/api/get_products.php');
        if (response.ok) {
          const jsonData = await response.json();
          setData(jsonData);
        } else {
          // Fallback to local data if PHP API is not ready
          await new Promise(resolve => setTimeout(resolve, 800));
          setData(products);
        }
      } catch (error) {
        console.warn("Backend not found, using local products fallback.");
        await new Promise(resolve => setTimeout(resolve, 800));
        setData(products);
      }
      setIsLoading(false);
    };
    fetchData();
  }, []);

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    let result = data;
    
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedBrand !== 'All') {
      result = result.filter(p => p.brand === selectedBrand);
    }
    
    if (searchQuery) {
      result = result.filter(p => 
        (p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
        (p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
      );
    }

    result = result.filter(p => p.price <= priceRange);

    if (sortBy === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result = [...result].sort((a, b) => b.price - a.price);
    
    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
          <div className="space-y-4">
            <h1 className="text-7xl font-black text-white tracking-tighter uppercase">Collection<span className="text-primary-500">.</span></h1>
            <p className="text-slate-500 font-medium tracking-widest uppercase text-xs">Curated for the modern lifestyle</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:min-w-[400px]">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="text"
                placeholder="Find your gear..."
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  const newParams = new URLSearchParams(searchParams);
                  if (val) newParams.set('q', val);
                  else newParams.delete('q');
                  setSearchParams(newParams);
                }}
                className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary-500 text-white transition-all backdrop-blur-md"
              />
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4">
              <ArrowUpDown className="w-4 h-4 text-slate-500" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="py-4 bg-transparent focus:outline-none text-white font-bold text-sm uppercase tracking-widest cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price Asc</option>
                <option value="price-high">Price Desc</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar Filters */}
          <div className="lg:w-64 flex-shrink-0 space-y-12">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500 mb-6">Filter By Category</h3>
              <div className="flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSearchParams(cat === 'All' ? {} : { category: cat });
                    }}
                    className={`whitespace-nowrap px-6 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all text-left ${
                      selectedCategory === cat
                        ? 'bg-white text-black'
                        : 'text-slate-500 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500 mb-6">Filter By Brand</h3>
              <select 
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-primary-500"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand} className="bg-slate-900">{brand}</option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500 mb-6">Max Price: ${priceRange}</h3>
              <input 
                type="range" 
                min="0" 
                max="2000" 
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-primary-500 bg-white/5 h-1 rounded-full appearance-none cursor-pointer"
              />
              <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                <span>$0</span>
                <span>$2000</span>
              </div>
            </div>
          </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-12">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-[3/4] rounded-[32px] bg-white/5 animate-pulse border border-white/5" />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-12">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-32 glass-card rounded-[40px]">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <X className="w-10 h-10 text-slate-700" />
                </div>
                <h3 className="text-2xl font-black text-white">No items found</h3>
                <p className="text-slate-500 mt-2">Try clearing your filters.</p>
                <button 
                  onClick={() => {
                    setSearchParams({});
                  }}
                  className="mt-8 px-10 py-4 bg-white text-black font-black rounded-full uppercase text-[10px] tracking-widest hover:bg-primary-500 hover:text-white transition-all"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
