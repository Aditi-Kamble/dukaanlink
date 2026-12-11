import { sampleStore, sampleProducts } from '../data/sampleProducts';

function Storefront() {
  return (
    <div>
      <h2>{sampleStore.name}</h2>
      <p>{sampleProducts.length} products</p>
    </div>
  );
}

export default Storefront;