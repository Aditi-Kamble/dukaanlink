import { sampleStore, sampleProducts } from '../data/sampleProducts';
import ProductGrid from '../components/ProductGrid';
import './Storefront.css';

function Storefront() {
  return (
    <section>
      <header className="store-header">
        <h2>{sampleStore.name}</h2>
        <p>{sampleStore.tagline}</p>
      </header>

      <ProductGrid products={sampleProducts} />
    </section>
  );
}

export default Storefront;