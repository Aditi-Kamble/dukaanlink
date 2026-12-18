import { useLanguage } from '../hooks/useLanguage';
import './PageLoader.css';

function PageLoader() {
  const { t } = useLanguage();

  return (
    <p className="page-loader" role="status">
      {t('app.loading')}
    </p>
  );
}

export default PageLoader;