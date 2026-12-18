import { useRegisterSW } from 'virtual:pwa-register/react';
import { useLanguage } from '../hooks/useLanguage';
import './UpdatePrompt.css';

function UpdatePrompt() {
  const { t } = useLanguage();
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  function close() {
    setOfflineReady(false);
    setNeedRefresh(false);
  }

  if (!offlineReady && !needRefresh) {
    return null;
  }

  return (
    <div className="update-prompt" role="status">
      <p>{needRefresh ? t('pwa.updateAvailable') : t('pwa.offlineReady')}</p>

      <div className="update-prompt__actions">
        {needRefresh && (
          <button
            type="button"
            className="btn"
            onClick={() => updateServiceWorker(true)}
          >
            {t('pwa.reload')}
          </button>
        )}
        <button type="button" className="link-btn" onClick={close}>
          {t('pwa.close')}
        </button>
      </div>
    </div>
  );
}

export default UpdatePrompt;