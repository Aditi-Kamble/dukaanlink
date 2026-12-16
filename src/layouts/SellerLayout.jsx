import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

function SellerLayout() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}

export default SellerLayout;