import { useStore } from '../hooks/useStore';
import StorefrontView from '../components/StorefrontView';

function Storefront() {
  const { store, products } = useStore();

  return <StorefrontView store={store} products={products} />;
}

export default Storefront;