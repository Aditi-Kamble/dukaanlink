import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import ProductGrid from './ProductGrid';
import '../pages/Storefront.css';

function StorefrontView({ store, products }) {
  const { t } = useLanguage();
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
        {t('store.count', {
          shown: filteredProducts.length,
          total: products.length,
        })}
      </p>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <div className="empty-state">
          <p>{t('store.empty')}</p>
          <button className="btn" onClick={clearFilters}>
            {t('store.clearFilters')}
          </button>
        </div>
      )}
    </section>
  );
}

export default StorefrontView;