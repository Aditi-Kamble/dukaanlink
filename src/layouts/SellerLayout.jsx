import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageLoader from '../components/PageLoader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';

const TITLE_KEYS = {
  '/': 'nav.store',
  '/cart': 'nav.cart',
  '/seller/setup': 'nav.setup',
  '/seller/products': 'nav.products',
};

function SellerLayout() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  const titleKey = TITLE_KEYS[pathname];
  useDocumentTitle(titleKey ? `${t(titleKey)} · DukaanLink` : 'DukaanLink');

  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="container">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}

export default SellerLayout;