import React, { useState } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import PhoneList from './components/PhoneList';
import Cart from './components/Cart';
import './App.css';

function AppContent() {
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="App">
      <Navbar onSearch={handleSearch} />
      <main>
        <PhoneList onAddToCart={addToCart} searchTerm={searchTerm} />
      </main>
      <Cart />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
