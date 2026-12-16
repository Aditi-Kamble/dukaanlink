import { useOutletContext } from 'react-router-dom';
import CartView from '../components/CartView';

function PublicCartPage() {
  const { store, storeId } = useOutletContext();

  return <CartView store={store} shopPath={`/s/${storeId}`} />;
}

export default PublicCartPage;