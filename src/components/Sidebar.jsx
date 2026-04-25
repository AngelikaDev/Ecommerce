import './Sidebar.css';

function Sidebar({ brands }) {
  return (
    <aside className="sidebar">
      <div className="filter-section">
        <h3>Filters</h3>
        
        <div className="filter-group">
          <label>Brand</label>
          <select>
            <option>All Brands</option>
            {brands.map(brand => (
              <option key={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Price</label>
          <div className="price-inputs">
            <input type="number" placeholder="Min" />
            <input type="number" placeholder="Max" />
          </div>
        </div>

        <button className="apply-btn">Apply Filters</button>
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