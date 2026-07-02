import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Favorites from './pages/Favorites';

const App = () => {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState(''); // Global qidiruv seli

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleFavorite = (product) => {
    const exists = favorites.some(f => f.id === product.id);
    if (exists) {
      setFavorites(favorites.filter(f => f.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-950 font-sans antialiased text-slate-200">
        <Navbar 
          cartCount={cart.length} 
          favoritesCount={favorites.length} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                addToCart={addToCart} 
                toggleFavorite={toggleFavorite} 
                favorites={favorites} 
              />
            } 
          />
          <Route 
            path="/cart" 
            element={
              <Cart 
                cartItems={cart} 
                removeFromCart={removeFromCart} 
                clearCart={clearCart} 
              />
            } 
          />
          <Route 
            path="/favorites" 
            element={
              <Favorites 
                favorites={favorites} 
                toggleFavorite={toggleFavorite} 
                addToCart={addToCart} 
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;