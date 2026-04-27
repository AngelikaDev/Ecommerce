import ProductListing from '../components/ProductListing';
import products from '../data/products';

function PhoneListing({ cart, setCart, setPageType }) {
  const phoneProducts = products.filter(p => p.category === 'phone');
  
  return (
    <ProductListing 
      products={phoneProducts}
      cart={cart}
      setCart={setCart}
      categoryName="phone"
    />
  );
}

export default PhoneListing;