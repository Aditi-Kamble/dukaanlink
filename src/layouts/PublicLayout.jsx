import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import { CartProvider } from '../context/CartProvider';
import { useCart } from '../hooks/useCart';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { usePublishedStore } from '../hooks/usePublishedStore';
import LanguageSwitcher from '../components/LanguageSwitcher';
import ThemeToggle from '../components/ThemeToggle';
import '../components/Navbar.css';
import './PublicLayout.css';

const DEFAULT_COLOR = '#0f766e';

function PublicHeader({ storeName, basePath }) {
  const { totalItems } = useCart();
  const { t } = useLanguage();

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to={basePath} className="navbar__brand">
          {storeName}
        </Link>

        <nav className="navbar__links">
          <NavLink to={basePath} end>
            {t('nav.store')}
          </NavLink>

          <NavLink to={`${basePath}/cart`}>
            {t('nav.cart')}
            {totalItems > 0 && (
              <span
                className="navbar__badge"
                aria-label={t('cart.badge', { count: totalItems })}
              >
                {totalItems}
              </span>
            )}
          </NavLink>
        </nav>

        <div className="navbar__auth">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function StatusMessage({ title, children }) {
  const { t } = useLanguage();

  return (
    <main className="container public-message">
      <h1>{title}</h1>
      <p>{children}</p>
      <Link to="/" className="btn">
        {t('public.goHome')}
      </Link>
    </main>
  );
}

function PublicStoreShell({ storeId }) {
  const { status, store, products } = usePublishedStore(storeId);
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const basePath = `/s/${storeId}`;

  const isCartPage = pathname.endsWith('/cart');
  const pageTitle =
    status === 'ready'
      ? `${isCartPage ? `${t('nav.cart')} · ` : ''}${store.name} · DukaanLink`
      : 'DukaanLink';
  useDocumentTitle(pageTitle);

  if (status === 'loading') {
    return (
      <main className="container public-message">
        <p role="status">{t('public.loading')}</p>
      </main>
    );
  }

  if (status === 'not-found') {
    return (
      <StatusMessage title={t('public.notFoundTitle')}>
        {t('public.notFoundText')}
      </StatusMessage>
    );
  }

  if (status === 'error') {
    return (
      <StatusMessage title={t('public.errorTitle')}>
        {t('public.errorText')}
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

        <main id="main-content" tabIndex={-1} className="container">
          <Outlet context={{ store, products, storeId }} />
        </main>

        <footer className="public-footer">
          <p>
            {t('public.poweredBy')} <Link to="/">DukaanLink</Link>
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