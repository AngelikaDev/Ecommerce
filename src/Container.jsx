import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Content from './components/Content';
import './styles/App.css';

// Опционально: для сохранения корзины в sessionStorage
const loadCartFromStorage = () => {
  const saved = sessionStorage.getItem('cart');
  return saved ? JSON.parse(saved) : {};
};

const saveCartToStorage = (cart) => {
  sessionStorage.setItem('cart', JSON.stringify(cart));
};

function Container() {
  const [pageType, setPageType] = useState('tv'); // 'tv', 'phone', 'laptop', 'cart'
  const [cart, setCart] = useState(loadCartFromStorage);

  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  return (
    <div className="app">
      <Header 
        pageType={pageType} 
        setPageType={setPageType} 
        cart={cart}
      />
      <Content 
        pageType={pageType} 
        setPageType={setPageType}
        cart={cart}
        setCart={setCart}
      />
      <Footer />
    </div>
  );
}

export default Container;