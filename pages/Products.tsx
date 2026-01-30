
import React, { useState } from 'react';
import { PRODUCT_CATEGORIES } from '../constants';
import { Search, Filter, Box } from 'lucide-react';

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', ...Array.from(new Set(PRODUCT_CATEGORIES.map(p => p.category)))];
  
  const filteredProducts = PRODUCT_CATEGORIES.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen pb-24">
      {/* Header Section */}
      <section className="bg-navy py-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-8 gap-4 transform -rotate-12 scale-150">
             {Array.from({length: 32}).map((_, i) => (
               <div key={i} className="w-24 h-24 border border-white rounded-xl"></div>
             ))}
          </div>
        </div>
        <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products & Categories</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Comprehensive global procurement across diverse industrial and corporate sectors.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-8 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 sticky top-20 z-30 shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                    activeCategory === cat 
                    ? 'bg-navy dark:bg-white border-navy dark:border-white text-white dark:text-navy shadow-md' 
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-navy dark:hover:border-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 w-4 h-4" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Find a product category..." 
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Simplified Product Grid */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((item) => (
              <div 
                key={item.id} 
                className="group flex items-start space-x-5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-6 hover:shadow-xl hover:border-amber-200 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-slate-50 dark:bg-slate-700 text-navy dark:text-white rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-600 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500 transition-all duration-300">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 28, strokeWidth: 1.5 })}
                </div>
                
                <div className="flex-grow pt-1">
                  <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {item.category}
                  </div>
                  <h3 className="text-base font-bold text-navy dark:text-white leading-tight group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                    {item.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-24 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
              <div className="text-slate-300 dark:text-slate-600 mb-4 flex justify-center">
                <Box size={60} strokeWidth={1} />
              </div>
              <h3 className="text-xl font-bold text-navy dark:text-white mb-1">No matches found</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">We couldn't find any products matching your search criteria.</p>
              <button 
                onClick={() => {setSearchTerm(''); setActiveCategory('All');}}
                className="mt-4 text-amber-600 dark:text-amber-400 text-sm font-bold border-b border-amber-600 dark:border-amber-400 hover:text-navy dark:hover:text-white hover:border-navy dark:hover:border-white transition-all"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Simple Note Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 text-center">
          <p className="text-slate-600 dark:text-slate-300 font-medium">
            Capstone Corporation Limited provides strategic procurement for all the above categories. 
            Our global vendor network ensures quality and reliability across every sector.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Products;
