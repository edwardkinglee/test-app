import React from 'react';
import './Phone.css';

const Phone = ({ phone, onAddToCart }) => {
  const handleAddToCart = () => {
    onAddToCart(phone);
  };

  return (
    <div className="phone-card">
      <div className="phone-image-container">
        <img 
          src={phone.image} 
          alt={phone.name}
          className="phone-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x400/cccccc/666666?text=Phone+Image';
          }}
        />
      </div>
      <div className="phone-details">
        <div className="phone-header">
          <h3 className="phone-name">{phone.name}</h3>
          <span className="phone-brand">{phone.brand}</span>
        </div>
        
        <p className="phone-description">{phone.description}</p>
        
        <div className="phone-specs">
          <div className="spec">
            <span className="spec-label">Storage:</span>
            <span className="spec-value">{phone.specs.storage}</span>
          </div>
          <div className="spec">
            <span className="spec-label">Camera:</span>
            <span className="spec-value">{phone.specs.camera}</span>
          </div>
          <div className="spec">
            <span className="spec-label">Display:</span>
            <span className="spec-value">{phone.specs.display}</span>
          </div>
          <div className="spec">
            <span className="spec-label">Processor:</span>
            <span className="spec-value">{phone.specs.processor}</span>
          </div>
        </div>
        
        <div className="phone-footer">
          <div className="phone-price">${phone.price}</div>
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Phone;