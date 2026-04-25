import './ProductSort.css';

function ProductSort({ productCount }) {
  return (
    <div className="product-sort">
      <span className="product-count">{productCount} products</span>
      <div className="sort-controls">
        <label>Sort by:</label>
        <select>
          <option>Price: High to Low</option>
          <option>Price: Low to High</option>
        </select>
      </div>
    </div>
  );
}

export default ProductSort;