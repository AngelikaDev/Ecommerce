import ProductListing from '../components/ProductListing';
import products from '../data/products';

function LaptopListing({ cart, setCart, setPageType }) {
  const laptopProducts = products.filter(p => p.category === 'laptop');
  
  return (
    <ProductListing 
      products={laptopProducts}
      cart={cart}
      setCart={setCart}
      categoryName="laptop"
    />
  );
}

export default LaptopListing;