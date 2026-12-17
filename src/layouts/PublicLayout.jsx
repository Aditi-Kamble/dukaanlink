import { Link, NavLink, Outlet, useParams } from 'react-router-dom';
import { CartProvider } from '../context/CartProvider';
import { useCart } from '../hooks/useCart';
import { usePublishedStore } from '../hooks/usePublishedStore';
import ThemeToggle from '../components/ThemeToggle';
import '../components/Navbar.css';
import './PublicLayout.css';

const DEFAULT_COLOR = '#0f766e';

function PublicHeader({ storeName, basePath }) {
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to={basePath} className="navbar__brand">
          {storeName}
        </Link>

        <nav className="navbar__links">
          <NavLink to={basePath} end>
            Store
          </NavLink>

          <NavLink to={`${basePath}/cart`}>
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
        </nav>

        <div className="navbar__auth">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function StatusMessage({ title, children }) {
  return (
    <main className="container public-message">
      <h1>{title}</h1>
      <p>{children}</p>
      <Link to="/" className="btn">
        Go to DukaanLink
      </Link>
    </main>
  );
}

function PublicStoreShell({ storeId }) {
  const { status, store, products } = usePublishedStore(storeId);
  const basePath = `/s/${storeId}`;

  if (status === 'loading') {
    return (
      <main className="container public-message">
        <p role="status">Loading store...</p>
      </main>
    );
  }

  if (status === 'not-found') {
    return (
      <StatusMessage title="Store not found">
        This store link is not active. Please check the link with the seller.
      </StatusMessage>
    );
  }

  if (status === 'error') {
    return (
      <StatusMessage title="Could not load the store">
        Check your internet connection and try again.
      </StatusMessage>
    );
  }

  // Data var vishwas nahi: hex nasel tar default colour
  const themeColor = /^#[0-9a-fA-F]{6}$/.test(store.themeColor)
    ? store.themeColor
    : DEFAULT_COLOR;

  return (
    <CartProvider key={storeId} storageKey={`dukaanlink:cart:${storeId}`}>
      <div className="public-site" style={{ '--color-primary': themeColor }}>
        <PublicHeader storeName={store.name} basePath={basePath} />

        <main className="container">
          <Outlet context={{ store, products, storeId }} />
        </main>

        <footer className="public-footer">
          <p>
            Powered by <Link to="/">DukaanLink</Link>
          </p>
        </footer>
      </div>
    </CartProvider>
  );
}

function PublicLayout() {
  const { storeId } = useParams();

  return <PublicStoreShell key={storeId} storeId={storeId} />;
}

export default PublicLayout;