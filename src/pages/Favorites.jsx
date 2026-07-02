import React from 'react';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Favorites = ({ favorites, toggleFavorite, addToCart }) => {
  if (favorites.length === 0) {
    return (
      <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center text-4xl mb-6">
          💖
        </div>
        <h2 className="text-2xl font-black mb-2">Hech narsa tanlanmagan</h2>
        <p className="text-slate-400 max-w-sm mb-6 text-xs">O'zingizga yoqqan gadjetlarni yurakcha tugmasi orqali shu yerda to'plang.</p>
        <Link to="/" className="bg-slate-900 border border-slate-800 text-cyan-400 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider">
          Galereyani ko'rish
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-black tracking-tight uppercase mb-10 border-b border-slate-900 pb-4">Tanlangan Gadjetlar Matrixi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map(product => (
            <div key={product.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between">
              <div className="h-40 overflow-hidden relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-slate-200 line-clamp-1">{product.name}</h4>
                  <span className="text-xl font-black text-cyan-400 mt-2 block">${product.price}</span>
                </div>
                <div className="flex gap-2 mt-4 pt-3 border-t border-slate-800/60">
                  <button 
                    onClick={() => addToCart(product)} 
                    className="w-full bg-cyan-500 text-slate-950 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Savatga
                  </button>
                  <button 
                    onClick={() => toggleFavorite(product)} 
                    className="p-2 bg-slate-950 border border-slate-800 text-red-400 rounded-xl hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorites;