import './Header.css';

function Header() {
  const categories = ['TV', 'Phone', 'Laptop'];

  return (
    <header className="header">
      <div className="header-container">
        <a href="/tv" className="logo">TechStore</a>
        <nav className="nav">
          {categories.map(cat => (
            <button key={cat} className="nav-btn">
              {cat}
            </button>
          ))}
        </nav>
        <div className="header-icons">
          <button className="icon-btn">🛒</button>
          <button className="icon-btn">👤</button>
        </div>
      </div>
    </header>
  );
}

export default Header;