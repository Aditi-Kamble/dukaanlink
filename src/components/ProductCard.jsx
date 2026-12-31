import { formatPrice } from '../utils/formatPrice';
import { useCart } from '../hooks/useCart';
import { useLanguage } from '../hooks/useLanguage';
import './ProductCard.css';

function ProductCard({ product, priority = false }) {
  const { name, price, description, image, category, inStock } = product;
  const { addItem } = useCart();
  const { t } = useLanguage();

  return (
    <article className={`product-card ${inStock ? '' : 'product-card--soldout'}`}>
      <div className="product-card__image-wrap">
        <img
          src={image}
          alt={name}
          width="800"
          height="600"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
        />
        {!inStock && (
          <span className="product-card__badge">{t('product.outOfStock')}</span>
        )}
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{category}</span>
        <h3 className="product-card__name">{name}</h3>
        <p className="product-card__desc">{description}</p>

        <div className="product-card__footer">
          <span className="product-card__price">{formatPrice(price)}</span>
          <button
            className="btn"
            disabled={!inStock}
            onClick={() => addItem(product)}
          >
            {t('product.addToCart')}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;