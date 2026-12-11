import { Routes, Route, Link } from 'react-router-dom';
import Storefront from './pages/Storefront';
import CartPage from './pages/CartPage';
import SellerSetup from './pages/SellerSetup';
import ProductManager from './pages/ProductManager';

function App() {
  return (
    <div className="container">
      <h1>DukaanLink</h1>

      <nav style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/">Store</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/seller/setup">Setup</Link>
        <Link to="/seller/products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Storefront />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/seller/setup" element={<SellerSetup />} />
        <Route path="/seller/products" element={<ProductManager />} />
      </Routes>
    </div>
  );
}

export default App;