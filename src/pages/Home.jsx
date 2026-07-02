import React, { useState } from 'react';
import { ShoppingBag, Star, Zap, Shield, RotateCcw, Heart } from 'lucide-react';
import { TECH_PRODUCTS } from '../data/products';

const Home = ({ addToCart, toggleFavorite, favorites }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState(''); // Lokal va navbar uchun

  const categories = ['All', 'Laptops', 'Phones', 'Audio', 'Gaming', 'Gadgets', 'Accessories'];

  // Qidiruv va Filtr integratsiyasi
  const filteredProducts = TECH_PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen pb-24 selection:bg-cyan-500/30">
      {/* Premium Hero Section */}
      <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 py-28 px-6 text-center border-b border-slate-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/15 blur-[140px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[300px] bg-fuchsia-500/10 blur-[120px] rounded-full pointer-events-none"></div>

        <span className="inline-block bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
          ✨ KIBER-SANOAT INLOVATSION PLATFORMASI
        </span>
        <h1 className="text-4xl md:text-7xl font-black tracking-tight mb-6 max-w-5xl mx-auto leading-none">
          Kelajak Texnologiyalari <br />
          <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-400 bg-clip-text text-transparent">
            Cheksiz Imkoniyatlar
          </span>
        </h1>
        <p className="text-slate-400 text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          Dunyoning eng ilgʻor muhandislik namunalari endi bitta makonda. 40 dan ortiq eksklyuziv pro max gadjetlar, kafolatlangan premium ekotizim bilan.
        </p>

        {/* Local Search Input on Hero for Mobile */}
        <div className="md:hidden max-w-md mx-auto mb-4 bg-slate-900 border border-slate-800 rounded-2xl px-4 py-3 flex items-center">
          <input 
            type="text" 
            placeholder="Texnika qidirish..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent w-full focus:outline-none text-sm text-slate-200"
          />
        </div>
      </div>

      {/* Info Infographics */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-6 -translate-y-10">
        {[
          { icon: Zap, title: "Hyper Delivery", desc: "Butun respublika bo'ylab 1 kunda" },
          { icon: Shield, title: "Davlat Standarti", desc: "Full 3 yillik xalqaro kafolat" },
          { icon: RotateCcw, title: "Instant Return", desc: "30 kun ichida so'rovsiz almashtirish" },
          { icon: Star, title: "VIP Konsyerj", desc: "Har bir mijozga shaxsiy assistent" }
        ].map((item, idx) => (
          <div key={idx} className="bg-slate-900/80 border border-slate-800 backdrop-blur-md rounded-2xl p-6 shadow-xl hover:border-cyan-500/30 transition-all">
            <item.icon className="w-7 h-7 text-cyan-400 mb-3" />
            <h4 className="font-bold text-slate-200 text-sm md:text-base">{item.title}</h4>
            <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Filters & Grid Section */}
      <div className="max-w-7xl mx-auto px-6 mt-6">
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none border-b border-slate-900 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider border transition-all shrink-0 ${
                activeCategory === cat 
                  ? 'bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 border-transparent text-slate-950 font-black shadow-[0_0_20px_rgba(6,182,212,0.3)]' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Counter */}
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">
          Koʻrsatilyapti: <span className="text-cyan-400">{filteredProducts.length} ta premium texnika</span>
        </p>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => {
            const isFav = favorites.some(f => f.id === product.id);
            return (
              <div 
                key={product.id} 
                className="group bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden hover:border-cyan-500/40 transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5 relative shadow-lg"
              >
                {/* Badges */}
                <div className="absolute top-3 left-3 z-10 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 border border-slate-800">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-[10px] font-bold text-slate-300">{product.rating}</span>
                </div>

                {/* Favorite Trigger */}
                <button 
                  onClick={() => toggleFavorite(product)}
                  className="absolute top-3 right-3 z-10 bg-slate-950/80 backdrop-blur-md p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-fuchsia-400 transition-colors"
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-fuchsia-500 text-fuchsia-500' : ''}`} />
                </button>

                {/* Realistic HD Image Container */}
                <div className="h-48 overflow-hidden bg-slate-950 relative flex items-center justify-center">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                </div>

                {/* Content Box */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">{product.category}</span>
                    <h3 className="text-base font-bold text-slate-100 mt-1 line-clamp-1 group-hover:text-cyan-300 transition-colors">{product.name}</h3>
                    <p className="text-slate-400 text-xs mt-1.5 line-clamp-2 leading-relaxed h-8">{product.desc}</p>
                  </div>

                  {/* Pricing Action */}
                  <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-800/80">
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase tracking-wider">Investitsiya</span>
                      <span className="text-xl font-black text-slate-200">${product.price.toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-slate-950 font-black p-2.5 rounded-xl transition-all active:scale-95 shadow-md shadow-cyan-500/10"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;