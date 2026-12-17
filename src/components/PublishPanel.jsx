import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useStore } from '../hooks/useStore';
import {
  isStorePublished,
  publishStore,
  unpublishStore,
  MAX_PUBLISH_PRODUCTS,
} from '../services/storePublisher';
import { getStoreUrl } from '../utils/storeUrl';
import StoreQrCode from './StoreQrCode';
import './PublishPanel.css';

function describeError(error) {
  if (error.code === 'permission-denied') {
    return 'Firebase rejected this change. Check your Security Rules and that your store details are valid.';
  }
  if (error.code === 'unavailable') {
    return 'You seem to be offline. Please try again when you have a connection.';
  }
  return 'Something went wrong. Please try again.';
}

function PublishPanel() {
  const { user, isConfigured, signInWithGoogle } = useAuth();
  const { store, products } = useStore();

  const [isPublished, setIsPublished] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirmUnpublish, setConfirmUnpublish] = useState(false);

  const uid = user?.uid ?? null;
  const showPublished = Boolean(uid) && isPublished;
  const storeUrl = uid ? getStoreUrl(uid) : '';

  useEffect(() => {
    if (!uid) {
      return undefined;
    }

    let cancelled = false;

    isStorePublished(uid)
      .then((published) => {
        if (!cancelled) {
          setIsPublished(published);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [uid]);

  async function handlePublish() {
    setError('');
    setMessage('');

    if (products.length === 0) {
      setError('Add at least one product before publishing.');
      return;
    }

    if (products.length > MAX_PUBLISH_PRODUCTS) {
      setError(
        `You can publish up to ${MAX_PUBLISH_PRODUCTS} products. Remove a few and try again.`
      );
      return;
    }

    setIsBusy(true);

    try {
      await publishStore(uid, store, products);
      setIsPublished(true);
      setMessage('Published. Your store is live.');
    } catch (err) {
      setError(describeError(err));
    } finally {
      setIsBusy(false);
    }
  }

  async function handleUnpublish() {
    setError('');
    setMessage('');
    setIsBusy(true);

    try {
      await unpublishStore(uid);
      setIsPublished(false);
      setConfirmUnpublish(false);
      setMessage('Store unpublished. Customers can no longer see it.');
    } catch (err) {
      setError(describeError(err));
    } finally {
      setIsBusy(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(storeUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not copy. Select the link and copy it manually.');
    }
  }

  if (!isConfigured) {
    return (
      <section className="publish-panel">
        <h3>Publish your store</h3>
        <p className="field__hint">
          Publishing needs Firebase. Add your keys to <code>.env.local</code>{' '}
          (see the README).
        </p>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="publish-panel">
        <h3>Publish your store</h3>
        <p className="field__hint">
          Sign in with Google to publish your store and get a link you can share
          with customers.
        </p>
        <button type="button" className="btn" onClick={signInWithGoogle}>
          Sign in with Google
        </button>
      </section>
    );
  }

  return (
    <section className="publish-panel" aria-labelledby="publish-heading">
      <div className="publish-panel__header">
        <h3 id="publish-heading">Publish your store</h3>
        <span
          className={`status ${showPublished ? 'status--in' : 'status--draft'}`}
        >
          {showPublished ? 'Live' : 'Not published'}
        </span>
      </div>

      <p className="field__hint">
        Customers see the last published version. Save your store details first.
        When you publish, your WhatsApp number and product photos become visible
        to anyone with the link.
      </p>

      <div className="publish-panel__actions">
        <button
          type="button"
          className="btn"
          onClick={handlePublish}
          disabled={isBusy}
        >
          {isBusy
            ? 'Working...'
            : showPublished
              ? 'Update published store'
              : 'Publish store'}
        </button>

        {showPublished && !confirmUnpublish && (
          <button
            type="button"
            className="link-btn link-btn--danger"
            onClick={() => setConfirmUnpublish(true)}
            disabled={isBusy}
          >
            Unpublish
          </button>
        )}

        {showPublished && confirmUnpublish && (
          <span className="publish-panel__confirm">
            Hide your store from customers?
            <button
              type="button"
              className="btn btn--danger"
              onClick={handleUnpublish}
              disabled={isBusy}
            >
              Yes, unpublish
            </button>
            <button
              type="button"
              className="link-btn"
              onClick={() => setConfirmUnpublish(false)}
            >
              Cancel
            </button>
          </span>
        )}
      </div>

      {message && (
        <p className="form-success" role="status">
          {message}
        </p>
      )}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {showPublished && (
        <>
          <div className="field">
            <label htmlFor="store-url">Your store link</label>
            <div className="publish-panel__link">
              <input id="store-url" type="text" readOnly value={storeUrl} />
              <button
                type="button"
                className="btn btn--secondary"
                onClick={handleCopy}
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <StoreQrCode url={storeUrl} storeName={store.name} />
        </>
      )}
    </section>
  );
}

export default PublishPanel;