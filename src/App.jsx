import { Routes, Route } from 'react-router-dom';
import SellerLayout from './layouts/SellerLayout';
import PublicLayout from './layouts/PublicLayout';
import Storefront from './pages/Storefront';
import CartPage from './pages/CartPage';
import SellerSetup from './pages/SellerSetup';
import ProductManager from './pages/ProductManager';
import PublicStorefront from './pages/PublicStorefront';
import PublicCartPage from './pages/PublicCartPage';
import NotFound from './pages/NotFound';
import UpdatePrompt from './components/UpdatePrompt';

function App() {
  return (
    <>
      <Routes>
        <Route path="/s/:storeId" element={<PublicLayout />}>
          <Route index element={<PublicStorefront />} />
          <Route path="cart" element={<PublicCartPage />} />
        </Route>

        <Route element={<SellerLayout />}>
          <Route path="/" element={<Storefront />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/seller/setup" element={<SellerSetup />} />
          <Route path="/seller/products" element={<ProductManager />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>

      <UpdatePrompt />
    </>
  );
}

export default App;