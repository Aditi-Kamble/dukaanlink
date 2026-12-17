import { LANGUAGES } from '../i18n';
import { useLanguage } from '../hooks/useLanguage';
import './LanguageSwitcher.css';

function LanguageSwitcher() {
  const { lang, setLanguage, t } = useLanguage();

  return (
    <div className="language-switcher">
      <label htmlFor="language-select" className="visually-hidden">
        {t('lang.label')}
      </label>
      <select
        id="language-select"
        value={lang}
        onChange={(event) => setLanguage(event.target.value)}
      >
        {LANGUAGES.map((language) => (
          <option key={language.code} value={language.code} lang={language.code}>
            {language.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LanguageSwitcher;