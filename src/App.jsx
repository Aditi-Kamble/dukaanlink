import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Storefront from './pages/Storefront';
import CartPage from './pages/CartPage';
import SellerSetup from './pages/SellerSetup';
import ProductManager from './pages/ProductManager';

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Storefront />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/seller/setup" element={<SellerSetup />} />
          <Route path="/seller/products" element={<ProductManager />} />
        </Routes>
      </main>
    </>
  );
}

export default App;