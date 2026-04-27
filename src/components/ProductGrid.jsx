import ProductCard from './ProductCard';
import './ProductGrid.css';

function ProductGrid({ products, cart, setCart }) {
  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product}
          cart={cart}
          setCart={setCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;