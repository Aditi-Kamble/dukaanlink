import { NavLink } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import './Navbar.css';

function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <span className="navbar__brand">DukaanLink</span>

        <nav className="navbar__links">
          <NavLink to="/" end>Store</NavLink>

          <NavLink to="/cart">
            Cart
            {totalItems > 0 && (
              <span
                className="navbar__badge"
                aria-label={`${totalItems} items in cart`}
              >
                {totalItems}
              </span>
            )}
          </NavLink>

          <NavLink to="/seller/setup">Setup</NavLink>
          <NavLink to="/seller/products">Products</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;