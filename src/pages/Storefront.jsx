import { useState } from 'react';
import { useStore } from '../hooks/useStore';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import './Storefront.css';

function Storefront() {
  const { store, products } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const query = searchTerm.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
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
        <h2>{store.name}</h2>
        <p>{store.tagline}</p>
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
        {filteredProducts.length} of {products.length} products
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