import { NavLink } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

function Navbar() {
  const { totalItems } = useCart();
  const { user, isLoading, isConfigured, signInWithGoogle, logOut } = useAuth();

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

        <div className="navbar__auth">
          <ThemeToggle />

          {isConfigured && !isLoading && (
            user ? (
              <>
                <span className="navbar__user">
                  {user.displayName ?? user.email}
                </span>
                <button type="button" className="link-btn" onClick={logOut}>
                  Sign out
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={signInWithGoogle}
              >
                Sign in with Google
              </button>
            )
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;