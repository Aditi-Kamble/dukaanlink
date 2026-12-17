import { useLanguage } from '../hooks/useLanguage';
import './SearchBar.css';

function SearchBar({ value, onChange }) {
  const { t } = useLanguage();

  return (
    <div className="search-bar">
      <label htmlFor="product-search" className="visually-hidden">
        {t('search.label')}
      </label>
      <input
        id="product-search"
        type="search"
        placeholder={t('search.placeholder')}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;