import './ProductSort.css';

function ProductSort({ productCount, sortBy, setSortBy }) {
  return (
    <div className="product-sort">
      <span className="product-count">{productCount} products</span>
      <div className="sort-controls">
        <label>Sort by:</label>
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}

export default ProductSort;