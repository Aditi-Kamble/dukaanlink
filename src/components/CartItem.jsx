import { formatPrice } from '../utils/formatPrice';
import { useLanguage } from '../hooks/useLanguage';
import './CartItem.css';

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const { id, name, price, image, quantity } = item;
  const { t } = useLanguage();

  return (
    <li className="cart-item">
      <img className="cart-item__image" src={image} alt={name} />

      <div className="cart-item__info">
        <h3 className="cart-item__name">{name}</h3>
        <p className="cart-item__price">
          {t('cartItem.each', { price: formatPrice(price) })}
        </p>

        <div className="cart-item__controls">
          <div className="qty">
            <button
              type="button"
              className="qty__btn"
              onClick={() => onDecrease(id)}
              aria-label={t('cartItem.decrease', { name })}
            >
              −
            </button>
            <span className="qty__value" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className="qty__btn"
              onClick={() => onIncrease(id)}
              aria-label={t('cartItem.increase', { name })}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="link-btn"
            onClick={() => onRemove(id)}
          >
            {t('cartItem.remove')}
          </button>
        </div>
      </div>

      <p className="cart-item__subtotal">{formatPrice(price * quantity)}</p>
    </li>
  );
}

export default CartItem;