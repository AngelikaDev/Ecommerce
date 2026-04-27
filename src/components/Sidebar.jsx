import './Sidebar.css';

function Sidebar({ brands, filters, setFilters, onApplyFilters }) {
  return (
    <aside className="sidebar">
      <div className="filter-section">
        <h3>Filters</h3>
        
        <div className="filter-group">
          <label>Brand</label>
          <select 
            value={filters.brand}
            onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
          >
            <option value="">All Brands</option>
            {brands.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Price</label>
          <div className="price-inputs">
            <input 
              type="number" 
              placeholder="Min" 
              value={filters.minPrice}
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            />
            <input 
              type="number" 
              placeholder="Max" 
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
            />
          </div>
        </div>

        <button className="apply-btn" onClick={onApplyFilters}>
          Apply Filters
        </button>
      </div>

      <div className="special-deal">
        <h3>🔥 Special Deal</h3>
        <div className="timer">0:59:59</div>
        <p>Limited time offer!</p>
      </div>
    </aside>
  );
}

export default Sidebar;