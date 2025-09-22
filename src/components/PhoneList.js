import React, { useMemo } from 'react';
import Phone from './Phone';
import { phones } from '../data/phones';
import './PhoneList.css';

const PhoneList = ({ onAddToCart, searchTerm }) => {
  const filteredPhones = useMemo(() => {
    if (!searchTerm) return phones;
    
    return phones.filter(phone => 
      phone.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      phone.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      phone.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="phone-list-container">
      <div className="phone-list-header">
        <h1>Premium Smartphones</h1>
        <p>Discover the latest collection of flagship phones from top brands</p>
        {searchTerm && (
          <p className="search-results">
            {filteredPhones.length} result{filteredPhones.length !== 1 ? 's' : ''} 
            for "{searchTerm}"
          </p>
        )}
      </div>
      
      <div className="phone-grid">
        {filteredPhones.length > 0 ? (
          filteredPhones.map(phone => (
            <Phone 
              key={phone.id} 
              phone={phone} 
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No phones found matching "{searchTerm}"</p>
            <p>Try searching for a different brand or model</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhoneList;