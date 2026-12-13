import ProductCard from './ProductCard';
import CategoryFilter from './CategoryFilter';
import './StorePreview.css';

function StorePreview({ name, tagline, themeColor, phone, products }) {
  const categories = [...new Set(products.map((product) => product.category))];
  const shownProducts = products.slice(0, 4);

  return (
    <div className="store-preview" style={{ '--color-primary': themeColor }}>
      <div className="store-preview__screen" inert>
        <h2 className="store-preview__title">{name.trim() || 'Your store name'}</h2>
        <p className="store-preview__tagline">
          {tagline.trim() || 'Your tagline appears here'}
        </p>

        <CategoryFilter
          categories={['All', ...categories.slice(0, 3)]}
          active="All"
          onSelect={() => {}}
        />

        {shownProducts.length > 0 ? (
          <div className="store-preview__grid">
            {shownProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="field__hint">Add products to see them here.</p>
        )}
      </div>

      <p className="store-preview__footer">
        Orders arrive on WhatsApp +91 {phone || 'XXXXXXXXXX'}
      </p>
    </div>
  );
}

export default StorePreview;