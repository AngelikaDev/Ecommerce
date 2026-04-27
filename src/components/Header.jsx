import './Header.css';

function Header({ pageType, setPageType, cart }) {
  const categories = [
    { id: 'tv', label: 'TV' },
    { id: 'phone', label: 'Phone' },
    { id: 'laptop', label: 'Laptop' }
  ];

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <header className="header">
      <div className="header-container">
        <a 
          href="#" 
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            setPageType('tv');
          }}
        >
          TechStore
        </a>
        <nav className="nav">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`nav-btn ${pageType === cat.id ? 'active' : ''}`}
              onClick={() => setPageType(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </nav>
        <div className="header-icons">
          <button 
            className="icon-btn cart-btn"
            onClick={() => setPageType('cart')}
          >
            🛒
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </button>
          <button className="icon-btn">👤</button>
        </div>
      </div>
    </header>
  );
}

export default Header;