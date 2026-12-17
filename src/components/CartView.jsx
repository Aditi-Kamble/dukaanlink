import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useLanguage } from '../hooks/useLanguage';
import { formatPrice } from '../utils/formatPrice';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import CartItem from './CartItem';
import '../pages/CartPage.css';

function CartView({ store, shopPath }) {
  const {
    items,
    totalItems,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { t } = useLanguage();

  const [customerName, setCustomerName] = useState('');
  const [note, setNote] = useState('');
  // Translated text nahi, fakt boolean. Render veli t() vaparto
  const [showNameError, setShowNameError] = useState(false);

  function handleOrder() {
    if (customerName.trim() === '') {
      setShowNameError(true);
      return;
    }

    setShowNameError(false);

    const message = buildWhatsAppMessage({
      customerName,
      note,
      items,
      totalPrice,
      labels: {
        title: t('order.title', { store: store.name }),
        customer: t('order.customer'),
        total: t('order.total'),
        note: t('order.note'),
        footer: t('order.footer'),
      },
    });

    const url = buildWhatsAppUrl(store.whatsappNumber, message);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  if (items.length === 0) {
    return (
      <section className="cart-empty">
        <h2 className="page-title">{t('cart.emptyTitle')}</h2>
        <p>{t('cart.emptyText')}</p>
        <Link to={shopPath} className="btn">
          {t('cart.browse')}
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2 className="page-title">{t('cart.title')}</h2>

      <div className="cart-layout">
        <ul className="cart-list">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeItem}
            />
          ))}
        </ul>

        <aside className="cart-summary">
          <h3>{t('cart.summary')}</h3>

          <div className="cart-summary__row">
            <span>{t('cart.items')}</span>
            <span>{totalItems}</span>
          </div>
          <div className="cart-summary__row cart-summary__total">
            <span>{t('cart.total')}</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>

          <div className="field">
            <label htmlFor="customer-name">{t('cart.nameLabel')}</label>
            <input
              id="customer-name"
              type="text"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder={t('cart.namePlaceholder')}
              autoComplete="name"
            />
          </div>

          <div className="field">
            <label htmlFor="order-note">{t('cart.noteLabel')}</label>
            <textarea
              id="order-note"
              rows="3"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder={t('cart.notePlaceholder')}
            />
          </div>

          {showNameError && (
            <p className="form-error" role="alert">
              {t('cart.nameError')}
            </p>
          )}

          <button
            type="button"
            className="btn btn--whatsapp btn--block"
            onClick={handleOrder}
          >
            {t('cart.orderWhatsapp')}
          </button>

          <button type="button" className="link-btn" onClick={clearCart}>
            {t('cart.clear')}
          </button>
        </aside>
      </div>
    </section>
  );
}

export default CartView;