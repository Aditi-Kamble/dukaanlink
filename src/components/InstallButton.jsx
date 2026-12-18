import { useInstallPrompt } from '../hooks/useInstallPrompt';
import { useLanguage } from '../hooks/useLanguage';

function InstallButton() {
  const { canInstall, install } = useInstallPrompt();
  const { t } = useLanguage();

  if (!canInstall) {
    return null;
  }

  return (
    <button type="button" className="btn btn--secondary" onClick={install}>
      {t('pwa.install')}
    </button>
  );
}

export default InstallButton;