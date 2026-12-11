import './CategoryFilter.css';

function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="category-filter" role="group" aria-label="Filter by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`chip ${category === active ? 'chip--active' : ''}`}
          onClick={() => onSelect(category)}
          aria-pressed={category === active}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;