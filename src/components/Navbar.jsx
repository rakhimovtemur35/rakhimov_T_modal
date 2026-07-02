import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Cpu, Heart, Search } from 'lucide-react';

const Navbar = ({ cartCount, favoritesCount, searchQuery, setSearchQuery }) => {
  return (
    <nav className="bg-slate-950/90 backdrop-blur-xl border-b border-cyan-500/30 sticky top-0 z-50 px-6 py-4 flex items-center justify-between shadow-[0_0_30px_rgba(6,182,212,0.15)]">
      <Link to="/" className="flex items-center gap-2 group">
        <Cpu className="w-9 h-9 text-cyan-400 group-hover:rotate-180 transition-transform duration-700 filter drop-shadow-[0_0_8px_#22d3ee]" />
        <span className="text-2xl md:text-3xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
          NEXUS.GLOBAL
        </span>
      </Link>

      <div className="hidden md:flex items-center bg-slate-900/90 border border-slate-800 rounded-full px-5 py-2 w-[450px] focus-within:border-cyan-500/50 transition-all">
        <Search className="w-5 h-5 text-cyan-400 mr-3" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Kelajak texnologiyasini qidiring (40+ premium gadjetlar)..." 
          className="bg-transparent text-sm text-slate-200 focus:outline-none w-full placeholder-slate-500"
        />
      </div>

      <div className="flex items-center gap-6 text-slate-300">
        <Link to="/" className="hover:text-cyan-400 transition-colors font-semibold tracking-wide text-sm uppercase hidden sm:block">
          Asosiy Galereya
        </Link>
        <Link to="/favorites" className="hover:text-fuchsia-400 transition-colors relative bg-slate-900 p-2.5 rounded-full border border-slate-800">
          <Heart className="w-5 h-5" />
          {favoritesCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-fuchsia-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-[0_0_10px_#d946ef]">
              {favoritesCount}
            </span>
          )}
        </Link>
        <Link to="/cart" className="hover:text-cyan-400 transition-colors relative bg-slate-900 p-2.5 rounded-full border border-slate-800">
          <ShoppingCart className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-cyan-400 text-slate-950 text-xs font-black rounded-full w-5 h-5 flex items-center justify-center shadow-[0_0_10px_#22d3ee] animate-pulse">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;