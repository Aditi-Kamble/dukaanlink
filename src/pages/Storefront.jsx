import { useState } from 'react';
import { sampleStore, sampleProducts } from '../data/sampleProducts';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import './Storefront.css';

function Storefront() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Derived data: state madhun kadhle, navin state nahi
  const categories = ['All', ...new Set(sampleProducts.map((p) => p.category))];

  const query = searchTerm.trim().toLowerCase();

  const filteredProducts = sampleProducts.filter((product) => {
    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory;

    const matchesSearch =
      query === '' ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  function clearFilters() {
    setSearchTerm('');
    setActiveCategory('All');
  }

  return (
    <section>
      <header className="store-header">
        <h2>{sampleStore.name}</h2>
        <p>{sampleStore.tagline}</p>
      </header>

      <div className="store-toolbar">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>

      <p className="store-count">
        {filteredProducts.length} of {sampleProducts.length} products
      </p>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <div className="empty-state">
          <p>No products found. Try a different search or category.</p>
          <button className="btn" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

export default Storefront;