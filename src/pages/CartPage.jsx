import { useStore } from '../hooks/useStore';
import CartView from '../components/CartView';

function CartPage() {
  const { store } = useStore();

  return <CartView store={store} shopPath="/" />;
}

export default CartPage;