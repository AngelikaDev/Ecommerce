import { useState } from 'react';
import './ProductCard.css';

function ProductCard({ product, cart, setCart }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const hasMultipleImages = product.images.length > 1;
  const cartQuantity = cart[product.id] || 0;

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const addToCart = () => {
    setCart(prev => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1
    }));
  };

  const removeFromCart = () => {
    if (cartQuantity === 1) {
      const newCart = { ...cart };
      delete newCart[product.id];
      setCart(newCart);
    } else {
      setCart(prev => ({
        ...prev,
        [product.id]: prev[product.id] - 1
      }));
    }
  };

  const formatPrice = (price) => {
    return `$${price.toLocaleString()}`;
  };

  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image-container">
        <img src={product.images[currentImageIndex]} alt={product.model} />
        
        {product.isSpecialOffer && (
          <span className="special-offer-badge">Special Offer</span>
        )}
        
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          ♥
        </button>

        {hasMultipleImages && isHovered && (
          <>
            <button className="carousel-btn prev" onClick={prevImage}>‹</button>
            <button className="carousel-btn next" onClick={nextImage}>›</button>
          </>
        )}
        
        {hasMultipleImages && (
          <div className="image-indicator">
            {currentImageIndex + 1} / {product.images.length}
          </div>
        )}
      </div>

      <div className="product-info">
        <p className="product-brand">{product.make}</p>
        <h3 className="product-model">{product.model}</h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        
        <div className="product-actions">
          {cartQuantity === 0 ? (
            <button className="add-to-cart-btn" onClick={addToCart}>
              Add to Cart
            </button>
          ) : (
            <div className="cart-controls">
              <button onClick={removeFromCart}>−</button>
              <span>{cartQuantity} in cart</span>
              <button onClick={addToCart}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;