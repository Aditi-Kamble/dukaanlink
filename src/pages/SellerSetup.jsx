import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import StorePreview from '../components/StorePreview';
import PublishPanel from '../components/PublishPanel';
import './SellerSetup.css';

const CATEGORIES = [
  'Bakery',
  'Tiffin / Food',
  'Tailoring',
  'Flowers',
  'Handmade',
  'Other',
];

// Fakt dark shades: white text var contrast 4.5:1 peksha jast
const THEME_COLORS = [
  { name: 'Teal', value: '#0f766e' },
  { name: 'Blue', value: '#1d4ed8' },
  { name: 'Violet', value: '#7c3aed' },
  { name: 'Pink', value: '#be185d' },
  { name: 'Red', value: '#b91c1c' },
  { name: 'Amber', value: '#b45309' },
  { name: 'Green', value: '#15803d' },
];

function SellerSetup() {
  const { store, products, updateStore } = useStore();

  const [form, setForm] = useState({
    name: store.name,
    tagline: store.tagline,
    category: store.category,
    phone: store.whatsappNumber.replace(/^91/, ''),
    themeColor: store.themeColor,
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  // Derived: draft ani saved compare kele, state nahi
  const hasUnsavedChanges =
    form.name.trim() !== store.name ||
    form.tagline.trim() !== store.tagline ||
    form.category !== store.category ||
    `91${form.phone}` !== store.whatsappNumber ||
    form.themeColor !== store.themeColor;

  function handleChange(event) {
    const { name, value } = event.target;
    const cleaned = name === 'phone' ? value.replace(/\D/g, '') : value;

    setForm((prev) => ({ ...prev, [name]: cleaned }));
    setSaved(false);
  }

  function validate() {
    const newErrors = {};

    if (form.name.trim() === '') {
      newErrors.name = 'Store name is required.';
    } else if (form.name.trim().length > 40) {
      newErrors.name = 'Store name must be 40 characters or fewer.';
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    updateStore({
      name: form.name.trim(),
      tagline: form.tagline.trim(),
      category: form.category,
      whatsappNumber: `91${form.phone}`,
      themeColor: form.themeColor,
    });

    setSaved(true);
  }

  return (
    <section>
      <h2 className="page-title">Store setup</h2>
      <p className="setup-intro">
        Tell customers who you are. The preview updates as you type, and your
        storefront changes when you save.
      </p>

      <div className="setup-layout">
        <form className="setup-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="store-name">Store name</label>
            <input
              id="store-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'store-name-error' : undefined}
            />
            {errors.name && (
              <p id="store-name-error" className="form-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="store-tagline">Tagline</label>
            <input
              id="store-tagline"
              name="tagline"
              type="text"
              value={form.tagline}
              onChange={handleChange}
              placeholder="e.g. Fresh eggless bakes, made to order"
            />
          </div>

          <div className="field">
            <label htmlFor="store-category">Category</label>
            <select
              id="store-category"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="store-phone">WhatsApp number</label>
            <div className="phone-input">
              <span className="phone-input__prefix">+91</span>
              <input
                id="store-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby="store-phone-hint"
              />
            </div>
            <p id="store-phone-hint" className="field__hint">
              Customer orders will arrive on this number.
            </p>
            {errors.phone && (
              <p className="form-error" role="alert">
                {errors.phone}
              </p>
            )}
          </div>

          <fieldset className="field">
            <legend>Theme colour</legend>
            <div className="swatches">
              {THEME_COLORS.map((color) => (
                <label key={color.value} className="swatch">
                  <input
                    type="radio"
                    name="themeColor"
                    value={color.value}
                    checked={form.themeColor === color.value}
                    onChange={handleChange}
                  />
                  <span
                    className="swatch__dot"
                    style={{ background: color.value }}
                  />
                  <span className="visually-hidden">{color.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button type="submit" className="btn btn--block">
            Save store
          </button>

          {saved && (
            <p className="form-success" role="status">
              Store saved. <Link to="/">View your storefront</Link>
            </p>
          )}
        </form>

        <aside
          className="setup-preview"
          aria-label="Live preview of your storefront"
        >
          <div className="setup-preview__header">
            <h3>Live preview</h3>
            <span
              className={`status ${hasUnsavedChanges ? 'status--draft' : 'status--in'}`}
            >
              {hasUnsavedChanges ? 'Not saved yet' : 'Saved'}
            </span>
          </div>

          <StorePreview
            name={form.name}
            tagline={form.tagline}
            themeColor={form.themeColor}
            phone={form.phone}
            products={products}
          />
        </aside>
      </div>

      <PublishPanel />
    </section>
  );
}

export default SellerSetup;