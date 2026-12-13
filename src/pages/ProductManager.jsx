import { useState } from 'react';
import { useStore } from '../hooks/useStore';
import { formatPrice } from '../utils/formatPrice';
import ProductForm from '../components/ProductForm';
import './ProductManager.css';

function ProductManager() {
  const { products, addProduct, updateProduct, deleteProduct, storageUsedPercent } =
    useStore();

  const [mode, setMode] = useState('list'); // 'list' | 'add' | 'edit'
  const [editingId, setEditingId] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [notice, setNotice] = useState('');

  const categories = [...new Set(products.map((product) => product.category))];
  const editingProduct = products.find((product) => product.id === editingId) ?? null;

  function startAdd() {
    setNotice('');
    setPendingDeleteId(null);
    setEditingId(null);
    setMode('add');
  }

  function startEdit(id) {
    setNotice('');
    setPendingDeleteId(null);
    setEditingId(id);
    setMode('edit');
  }

  function backToList() {
    setEditingId(null);
    setMode('list');
  }

  function handleSave(product) {
    if (mode === 'edit') {
      updateProduct(product);
      setNotice(`"${product.name}" updated.`);
    } else {
      addProduct(product);
      setNotice(`"${product.name}" added.`);
    }
    backToList();
  }

  function handleDelete(product) {
    deleteProduct(product.id);
    setPendingDeleteId(null);
    setNotice(`"${product.name}" deleted.`);
  }

  function toggleStock(product) {
    updateProduct({ id: product.id, inStock: !product.inStock });
    setNotice('');
  }

  if (mode !== 'list') {
    return (
      <section>
        <h2 className="page-title">
          {mode === 'edit' ? 'Edit product' : 'Add product'}
        </h2>
        <ProductForm
          key={editingId ?? 'new'}
          initialProduct={editingProduct}
          categories={categories}
          onSubmit={handleSave}
          onCancel={backToList}
        />
      </section>
    );
  }

  return (
    <section>
      <div className="manager-header">
        <h2 className="page-title">Your products</h2>
        <button type="button" className="btn" onClick={startAdd}>
          + Add product
        </button>
      </div>

      {notice && (
        <p className="form-success" role="status">
          {notice}
        </p>
      )}

      {storageUsedPercent >= 80 && (
        <p className="form-error" role="alert">
          Browser storage is {storageUsedPercent}% full. Remove a few photos or
          products, or your latest changes may not be saved.
        </p>
      )}

      {products.length === 0 ? (
        <div className="empty-state">
          <p>No products yet. Add your first product to start selling.</p>
          <button type="button" className="btn" onClick={startAdd}>
            Add product
          </button>
        </div>
      ) : (
        <ul className="manage-list">
          {products.map((product) => (
            <li key={product.id} className="manage-row">
              <img className="manage-row__image" src={product.image} alt="" />

              <div className="manage-row__info">
                <h3 className="manage-row__name">{product.name}</h3>
                <p className="manage-row__meta">
                  {product.category} · {formatPrice(product.price)}
                </p>
                <span
                  className={`status ${product.inStock ? 'status--in' : 'status--out'}`}
                >
                  {product.inStock ? 'In stock' : 'Out of stock'}
                </span>
              </div>

              <div className="manage-row__actions">
                {pendingDeleteId === product.id ? (
                  <div
                    className="manage-row__confirm"
                    role="group"
                    aria-label={`Confirm deleting ${product.name}`}
                  >
                    <span>Delete this product?</span>
                    <button
                      type="button"
                      className="btn btn--danger"
                      onClick={() => handleDelete(product)}
                    >
                      Yes, delete
                    </button>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => setPendingDeleteId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      className="btn btn--secondary"
                      onClick={() => startEdit(product.id)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => toggleStock(product)}
                    >
                      Mark {product.inStock ? 'out of stock' : 'in stock'}
                    </button>
                    <button
                      type="button"
                      className="link-btn link-btn--danger"
                      onClick={() => setPendingDeleteId(product.id)}
                      aria-label={`Delete ${product.name}`}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ProductManager;