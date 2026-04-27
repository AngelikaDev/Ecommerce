import ProductListing from '../components/ProductListing';
import products from '../data/products';

function TvListing({ cart, setCart, setPageType }) {
  const tvProducts = products.filter(p => p.category === 'tv');
  
  return (
    <ProductListing 
      products={tvProducts}
      cart={cart}
      setCart={setCart}
      categoryName="tv"
    />
  );
}

export default TvListing;