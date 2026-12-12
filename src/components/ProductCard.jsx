import { formatPrice } from '../utils/formatPrice';
import { useCart } from '../hooks/useCart';
import './ProductCard.css';

function ProductCard({ product }) {
  const { name, price, description, image, category, inStock } = product;
  const { addItem } = useCart();

  return (
    <article className={`product-card ${inStock ? '' : 'product-card--soldout'}`}>
      <div className="product-card__image-wrap">
        <img src={image} alt={name} loading="lazy" />
        {!inStock && <span className="product-card__badge">Out of stock</span>}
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
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;