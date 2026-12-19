import { useLanguage } from '../hooks/useLanguage';
import './SkipLink.css';

function SkipLink() {
  const { t } = useLanguage();

  function handleClick(event) {
    const main = document.getElementById('main-content');

    if (main) {
      event.preventDefault();
      main.focus();
      main.scrollIntoView();
    }
  }

  return (
    <a href="#main-content" className="skip-link" onClick={handleClick}>
      {t('a11y.skip')}
    </a>
  );
}

export default SkipLink;