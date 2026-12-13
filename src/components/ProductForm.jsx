import { useState } from 'react';
import { makeId } from '../utils/makeId';
import { resizeImage } from '../utils/resizeImage';
import ProductCard from './ProductCard';
import './ProductForm.css';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const PLACEHOLDER_SVG =
  "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>" +
  "<rect width='100%' height='100%' fill='#e7e5e4'/>" +
  "<text x='50%' y='50%' text-anchor='middle' dominant-baseline='middle' " +
  "font-family='sans-serif' font-size='40' fill='#78716c'>Photo preview</text></svg>";

const PLACEHOLDER_IMAGE = `data:image/svg+xml,${encodeURIComponent(PLACEHOLDER_SVG)}`;

function ProductForm({ initialProduct, categories, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => ({
    name: initialProduct?.name ?? '',
    price: initialProduct ? String(initialProduct.price) : '',
    category: initialProduct?.category ?? '',
    description: initialProduct?.description ?? '',
    image: initialProduct?.image ?? '',
    inStock: initialProduct?.inStock ?? true,
  }));
  const [errors, setErrors] = useState({});
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  const isEditing = initialProduct !== null;

  // Derived: form (draft) pasun preview product
  const previewPrice = Number(form.price);
  const previewProduct = {
    id: 'preview',
    name: form.name.trim() || 'Product name',
    price: previewPrice > 0 ? previewPrice : 0,
    category: form.category.trim() || 'Category',
    description:
      form.description.trim() || 'Your product description appears here.',
    image: form.image || PLACEHOLDER_IMAGE,
    inStock: form.inStock,
  };

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  async function handleImageChange(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, image: 'Please choose an image file.' }));
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setErrors((prev) => ({ ...prev, image: 'Image must be smaller than 5 MB.' }));
      return;
    }

    setIsProcessingImage(true);

    try {
      const dataUrl = await resizeImage(file);
      setForm((prev) => ({ ...prev, image: dataUrl }));
      setErrors((prev) => ({ ...prev, image: '' }));
    } catch (error) {
      setErrors((prev) => ({ ...prev, image: error.message }));
    } finally {
      setIsProcessingImage(false);
    }
  }

  function validate() {
    const newErrors = {};
    const price = Number(form.price);

    if (form.name.trim() === '') {
      newErrors.name = 'Product name is required.';
    } else if (form.name.trim().length > 60) {
      newErrors.name = 'Product name must be 60 characters or fewer.';
    }

    if (form.price === '' || !Number.isInteger(price) || price < 1 || price > 100000) {
      newErrors.price = 'Enter a price in whole rupees between 1 and 1,00,000.';
    }

    if (form.category.trim() === '') {
      newErrors.category = 'Category is required.';
    }

    if (form.description.trim().length > 120) {
      newErrors.description = 'Description must be 120 characters or fewer.';
    }

    if (!form.image) {
      newErrors.image = 'Please add a product photo.';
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

    // "cakes" ani "Cakes" ek ch category manaychi
    const typedCategory = form.category.trim();
    const existingCategory = categories.find(
      (category) => category.toLowerCase() === typedCategory.toLowerCase()
    );

    onSubmit({
      id: isEditing ? initialProduct.id : makeId('p'),
      name: form.name.trim(),
      price: Number(form.price),
      category: existingCategory ?? typedCategory,
      description: form.description.trim(),
      image: form.image,
      inStock: form.inStock,
    });
  }

  return (
    <div className="product-editor">
      <form className="product-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="product-name">Product name</label>
          <input
            id="product-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'product-name-error' : undefined}
          />
          {errors.name && (
            <p id="product-name-error" className="form-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="product-form__row">
          <div className="field">
            <label htmlFor="product-price">Price (₹)</label>
            <input
              id="product-price"
              name="price"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={form.price}
              onChange={handleChange}
              aria-invalid={Boolean(errors.price)}
              aria-describedby={errors.price ? 'product-price-error' : undefined}
            />
            {errors.price && (
              <p id="product-price-error" className="form-error" role="alert">
                {errors.price}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="product-category">Category</label>
            <input
              id="product-category"
              name="category"
              type="text"
              list="category-options"
              value={form.category}
              onChange={handleChange}
              placeholder="Pick or type a new one"
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'product-category-error' : undefined}
            />
            <datalist id="category-options">
              {categories.map((category) => (
                <option key={category} value={category} />
              ))}
            </datalist>
            {errors.category && (
              <p id="product-category-error" className="form-error" role="alert">
                {errors.category}
              </p>
            )}
          </div>
        </div>

        <div className="field">
          <label htmlFor="product-description">Description (optional)</label>
          <textarea
            id="product-description"
            name="description"
            rows="3"
            value={form.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
            aria-describedby="product-description-hint"
          />
          <p id="product-description-hint" className="field__hint">
            {form.description.length}/120 characters
          </p>
          {errors.description && (
            <p className="form-error" role="alert">
              {errors.description}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="product-image">Product photo</label>
          <input
            id="product-image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            aria-describedby="product-image-hint"
          />
          <p id="product-image-hint" className="field__hint">
            JPG or PNG up to 5 MB. We resize it for fast loading.
          </p>
          {isProcessingImage && (
            <p className="field__hint" role="status">
              Processing image...
            </p>
          )}
          {errors.image && (
            <p className="form-error" role="alert">
              {errors.image}
            </p>
          )}
        </div>

        <label className="checkbox">
          <input
            type="checkbox"
            name="inStock"
            checked={form.inStock}
            onChange={handleChange}
          />
          In stock
        </label>

        <div className="product-form__actions">
          <button type="submit" className="btn" disabled={isProcessingImage}>
            {isEditing ? 'Save changes' : 'Add product'}
          </button>
          <button type="button" className="link-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>

      <aside className="product-editor__preview" aria-label="Live preview of the product card">
        <h3>Live preview</h3>
        <p className="field__hint">This is how customers will see your product.</p>
        <div className="preview-frame" inert>
          <ProductCard product={previewProduct} />
        </div>
      </aside>
    </div>
  );
}

export default ProductForm;