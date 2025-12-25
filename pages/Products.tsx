
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';

const Products: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Active' | 'Passive' | 'System'>('All');

  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  const categories: ('All' | 'Active' | 'Passive' | 'System')[] = ['All', 'Active', 'Passive', 'System'];

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">Our Solutions</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            From basic extinguishers to integrated skyscraper fire management systems.
          </p>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full font-bold transition-all ${
                filter === cat 
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col md:flex-row hover:shadow-xl transition-shadow group">
              <div className="md:w-2/5 relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black uppercase px-2 py-1 rounded">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="md:w-3/5 p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-3">{product.name}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{product.description}</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {product.features.map((f, i) => (
                      <span key={i} className="bg-gray-100 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="flex items-center space-x-2 text-red-600 font-bold hover:text-red-700 transition-colors">
                  <span>View Technical Specs</span>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Services Section */}
        <div className="mt-24 bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-black mb-6">Bespoke Design & Consultancy</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Every building is unique. Our engineering team specializes in custom hydraulic calculations and CAD planning for complex industrial sites.
            </p>
            <ul className="space-y-4 mb-10">
              {['Project Management', 'Hydraulic Modeling', 'Legal Documentation', 'Maintenance Contracts'].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <div className="bg-red-600 p-1 rounded-full">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="font-semibold text-slate-200">{item}</span>
                </li>
              ))}
            </ul>
            <button className="bg-red-600 text-white px-8 py-4 rounded-full font-bold hover:bg-red-700 transition-all">
              Consult with Engineer
            </button>
          </div>
          <div className="md:w-1/2">
             <img src="https://picsum.photos/seed/consult/800/600" className="rounded-2xl shadow-2xl" alt="Consultancy" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
