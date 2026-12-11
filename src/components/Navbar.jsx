import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <span className="navbar__brand">DukaanLink</span>

        <nav className="navbar__links">
          <NavLink to="/" end>Store</NavLink>
          <NavLink to="/cart">Cart</NavLink>
          <NavLink to="/seller/setup">Setup</NavLink>
          <NavLink to="/seller/products">Products</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;