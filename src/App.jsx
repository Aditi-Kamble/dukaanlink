import { Routes, Route } from 'react-router-dom';
import SellerLayout from './layouts/SellerLayout';
import Storefront from './pages/Storefront';
import CartPage from './pages/CartPage';
import SellerSetup from './pages/SellerSetup';
import ProductManager from './pages/ProductManager';

function App() {
  return (
    <Routes>
      <Route element={<SellerLayout />}>
        <Route path="/" element={<Storefront />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/seller/setup" element={<SellerSetup />} />
        <Route path="/seller/products" element={<ProductManager />} />
      </Route>
    </Routes>
  );
}

export default App;