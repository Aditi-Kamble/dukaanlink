import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useStore } from '../hooks/useStore';
import { formatPrice } from '../utils/formatPrice';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import CartItem from '../components/CartItem';
import './CartPage.css';

function CartPage() {
  const {
    items,
    totalItems,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const { store } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  function handleOrder() {
    if (customerName.trim() === '') {
      setError('Please enter your name so the seller knows who the order is from.');
      return;
    }

    setError('');

    const message = buildWhatsAppMessage({
      storeName: store.name,
      customerName,
      note,
      items,
      totalPrice,
    });

    const url = buildWhatsAppUrl(store.whatsappNumber, message);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  if (items.length === 0) {
    return (
      <section className="cart-empty">
        <h2 className="page-title">Your cart is empty</h2>
        <p>Add something delicious from the store to get started.</p>
        <Link to="/" className="btn">
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2 className="page-title">Your cart</h2>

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
          <h3>Order summary</h3>

          <div className="cart-summary__row">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="cart-summary__row cart-summary__total">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>

          <div className="field">
            <label htmlFor="customer-name">Your name</label>
            <input
              id="customer-name"
              type="text"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="e.g. Rahul"
              autoComplete="name"
            />
          </div>

          <div className="field">
            <label htmlFor="order-note">Note for the seller (optional)</label>
            <textarea
              id="order-note"
              rows="3"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Delivery time, message on cake, etc."
            />
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="button"
            className="btn btn--whatsapp btn--block"
            onClick={handleOrder}
          >
            Order on WhatsApp
          </button>

          <button type="button" className="link-btn" onClick={clearCart}>
            Clear cart
          </button>
        </aside>
      </div>
    </section>
  );
}

export default CartPage;