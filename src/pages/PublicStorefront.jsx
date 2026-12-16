import { useOutletContext } from 'react-router-dom';
import StorefrontView from '../components/StorefrontView';

function PublicStorefront() {
  const { store, products } = useOutletContext();

  return <StorefrontView store={store} products={products} />;
}

export default PublicStorefront;