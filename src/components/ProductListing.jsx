import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import ProductGrid from './ProductGrid';
import ProductSort from './ProductSort';

function ProductListing({ 
  products, 
  cart, 
  setCart,
  categoryName 
}) {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortBy, setSortBy] = useState('low-to-high');
  const [filters, setFilters] = useState({
    brand: '',
    minPrice: '',
    maxPrice: 5000
  });
  const [appliedFilters, setAppliedFilters] = useState({
    brand: '',
    minPrice: '',
    maxPrice: 5000
  });

  useEffect(() => {
    setFilters({ brand: '', minPrice: '', maxPrice: 5000 });
    setAppliedFilters({ brand: '', minPrice: '', maxPrice: 5000 });
    setSortBy('low-to-high');
  }, [categoryName]);

  const applyFilters = () => {
    setAppliedFilters({ ...filters });
  };
  useEffect(() => {
    let result = [...products];

    if (appliedFilters.brand) {
      result = result.filter(p => p.brand === appliedFilters.brand);
    }

    if (appliedFilters.minPrice) {
      result = result.filter(p => p.price >= Number(appliedFilters.minPrice));
    }
    if (appliedFilters.maxPrice) {
      result = result.filter(p => p.price <= Number(appliedFilters.maxPrice));
    }

    result.sort((a, b) => {
      if (sortBy === 'low-to-high') {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });

    setFilteredProducts(result);
  }, [products, appliedFilters, sortBy]);

  const brands = [...new Set(products.map(p => p.brand))];

  return (
    <div className="home-main">
      <Sidebar 
        brands={brands}
        filters={filters}
        setFilters={setFilters}
        onApplyFilters={applyFilters}
      />
      <div className="home-content">
        <ProductSort 
          productCount={filteredProducts.length}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
        <ProductGrid 
          products={filteredProducts}
          cart={cart}
          setCart={setCart}
        />
      </div>
    </div>
  );
}

export default ProductListing;