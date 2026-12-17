import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import './StoreQrCode.css';

function toFileName(storeName) {
  const slug = storeName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return `${slug || 'store'}-qr.png`;
}

function StoreQrCode({ url, storeName }) {
  const canvasRef = useRef(null);

  function handleDownload() {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = toFileName(storeName);
    link.click();
  }

  return (
    <div className="store-qr">
      <div
        className="store-qr__code"
        role="img"
        aria-label={`QR code that opens ${storeName}`}
      >
        <QRCodeCanvas
          ref={canvasRef}
          value={url}
          size={512}
          marginSize={4}
          level="M"
          bgColor="#ffffff"
          fgColor="#000000"
          style={{ width: '100%', height: 'auto' }}
        />
      </div>

      <div className="store-qr__info">
        <h4>Share with a QR code</h4>
        <p className="field__hint">
          Print it and stick it in your shop, or share the image on your
          WhatsApp status. Customers scan it to open your store.
        </p>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={handleDownload}
        >
          Download QR image
        </button>
      </div>
    </div>
  );
}

export default StoreQrCode;