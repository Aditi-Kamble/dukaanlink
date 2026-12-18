import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageLoader from '../components/PageLoader';

function SellerLayout() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}

export default SellerLayout;