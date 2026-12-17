import { useLanguage } from '../hooks/useLanguage';
import './CategoryFilter.css';

function CategoryFilter({ categories, active, onSelect }) {
  const { t } = useLanguage();

  return (
    <div
      className="category-filter"
      role="group"
      aria-label={t('filter.label')}
    >
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`chip ${category === active ? 'chip--active' : ''}`}
          onClick={() => onSelect(category)}
          aria-pressed={category === active}
        >
          {category === 'All' ? t('filter.all') : category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;