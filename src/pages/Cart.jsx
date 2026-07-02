import React, { useState } from 'react';
import { Trash2, ArrowRight, ShieldCheck, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = ({ cartItems, removeFromCart, clearCart }) => {
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);

  const basePrice = cartItems.reduce((acc, item) => acc + item.price, 0);
  
  const applyPromo = () => {
    if (promo.toUpperCase() === 'NEXUSMAX') {
      setDiscount(0.15); // 15% Chegirma
      alert("Muvaffaqiyatli: 15% VIP Chegirma faollashdi!");
    } else {
      alert("Xato kupon kod kiritildi.");
    }
  };

  const finalPrice = basePrice - (basePrice * discount);

  if (cartItems.length === 0) {
    return (
      <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-gradient-to-tr from-cyan-500/20 to-fuchsia-500/20 border border-slate-800 rounded-3xl flex items-center justify-center text-4xl mb-6 shadow-inner">
          🛒
        </div>
        <h2 className="text-3xl font-black mb-2 tracking-tight">Sizning terminal bo'sh</h2>
        <p className="text-slate-400 max-w-sm mb-8 text-sm">Nexus global katalogidan ultra-zamonaviy narsalarni tanlang.</p>
        <Link to="/" className="bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 text-slate-950 font-black px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider shadow-lg">
          Katalogga qaytish
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12 border-b border-slate-900 pb-4">
          <h2 className="text-3xl font-black tracking-tight uppercase">Savat Matritsasi</h2>
          <button onClick={clearCart} className="text-xs font-bold uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors bg-red-500/5 px-3 py-1.5 rounded-lg border border-red-500/20">
            Savatni yo'q qilish
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* List items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, index) => (
              <div key={index} className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover border border-slate-800" />
                  <div>
                    <h4 className="font-bold text-slate-100 text-sm md:text-base">{item.name}</h4>
                    <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-bold px-2 py-0.5 rounded-md mt-1 inline-block uppercase">{item.category}</span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-base font-black text-slate-200">${item.price.toLocaleString()}</span>
                  <button onClick={() => removeFromCart(index)} className="text-slate-500 hover:text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Info Panel */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl h-fit sticky top-28 shadow-2xl">
            <h3 className="font-bold text-lg mb-4 text-slate-200 uppercase tracking-wider">Tranzaksiya Tafsiloti</h3>
            
            {/* Promo block */}
            <div className="flex gap-2 mb-6">
              <input 
                type="text" 
                placeholder="Kupon kodi (NEXUSMAX)" 
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs w-full text-slate-200 focus:outline-none focus:border-cyan-500/50"
              />
              <button onClick={applyPromo} className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-2.5 rounded-xl transition-colors">
                <Ticket className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 border-b border-slate-800 pb-4 mb-4 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Dastlabki narx</span>
                <span className="text-slate-200">${basePrice.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-fuchsia-400">
                  <span>Chegirma (VIP)</span>
                  <span>-15%</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Logistika va Yetkazish</span>
                <span className="text-emerald-400 font-bold uppercase tracking-wider">0$ (Kripto-Tezkor)</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-6">
              <span className="text-xs text-slate-400 uppercase">Yagona Yakuniy Narx:</span>
              <span className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">${finalPrice.toLocaleString()}</span>
            </div>

            <button 
              onClick={() => alert("Kiber-buyurtma muvaffaqiyatli saqlandi! Nexus Secure Gateway to'lovni tasdiqladi.")}
              className="w-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 text-slate-950 font-black py-4 rounded-xl transition-all active:scale-[0.99] flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-xl shadow-cyan-500/10"
            >
              <span>Xaridni Yakunlash</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <div className="flex items-center gap-2 mt-4 justify-center text-[10px] text-slate-500">
              <ShieldCheck className="w-4 h-4 text-cyan-500" />
              <span>Davlat darajasidagi SSL 256-bit Himoya</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;