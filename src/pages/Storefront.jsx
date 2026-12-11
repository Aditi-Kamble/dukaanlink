import { useState } from 'react';
import { sampleStore, sampleProducts } from '../data/sampleProducts';
import SearchBar from '../components/SearchBar';
import ProductGrid from '../components/ProductGrid';
import './Storefront.css';

function Storefront() {
  const [searchTerm, setSearchTerm] = useState('');

  const query = searchTerm.trim().toLowerCase();

  const filteredProducts = sampleProducts.filter((product) => {
    return (
      query === '' ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });

  function clearSearch() {
    setSearchTerm('');
  }

  return (
    <section>
      <header className="store-header">
        <h2>{sampleStore.name}</h2>
        <p>{sampleStore.tagline}</p>
      </header>

      <div className="store-toolbar">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
      </div>

      <p className="store-count">
        {filteredProducts.length} of {sampleProducts.length} products
      </p>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <div className="empty-state">
          <p>No products found. Try a different search.</p>
          <button className="btn" onClick={clearSearch}>
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}

export default Storefront;