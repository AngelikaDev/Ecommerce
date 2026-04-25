import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import ProductSort from '../components/ProductSort';
import { tvProducts, getUniqueBrands } from '../data/products';

function Home() {
  const brands = getUniqueBrands();

  return (
    <div className="home">
      <Header />
      <div className="home-main">
        <Sidebar brands={brands} />
        <div className="home-content">
          <ProductSort productCount={tvProducts.length} />
          <ProductGrid products={tvProducts} />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Home;