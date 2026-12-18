import { NavLink } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import InstallButton from './InstallButton';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

function Navbar() {
  const { totalItems } = useCart();
  const { user, isLoading, isConfigured, signInWithGoogle, logOut } = useAuth();
  const { t } = useLanguage();

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <span className="navbar__brand">DukaanLink</span>

        <nav className="navbar__links">
          <NavLink to="/" end>{t('nav.store')}</NavLink>

          <NavLink to="/cart">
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

          <NavLink to="/seller/setup">{t('nav.setup')}</NavLink>
          <NavLink to="/seller/products">{t('nav.products')}</NavLink>
        </nav>

        <div className="navbar__auth">
          <InstallButton />
          <LanguageSwitcher />
          <ThemeToggle />

          {isConfigured && !isLoading && (
            user ? (
              <>
                <span className="navbar__user">
                  {user.displayName ?? user.email}
                </span>
                <button type="button" className="link-btn" onClick={logOut}>
                  {t('auth.signOut')}
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={signInWithGoogle}
              >
                {t('auth.signIn')}
              </button>
            )
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;