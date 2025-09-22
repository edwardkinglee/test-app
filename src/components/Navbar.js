import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { getTotalItems } = useCart();

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-brand">
          <h1 className="brand-logo">
            📱 <span>PhoneStore</span>
          </h1>
        </div>

        {/* Search Bar */}
        <form className="search-form" onSubmit={handleSearchSubmit}>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search for phones..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
            />
            <button type="submit" className="search-button">
              🔍
            </button>
          </div>
        </form>

        {/* Navigation Links */}
        <div className="navbar-nav">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#brands" className="nav-link">Brands</a>
          <a href="#deals" className="nav-link">Deals</a>
          <a href="#support" className="nav-link">Support</a>
        </div>

        {/* Cart Info */}
        <div className="navbar-cart">
          <div className="cart-info">
            <span className="cart-count">{getTotalItems()}</span>
            <span className="cart-text">Items</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;