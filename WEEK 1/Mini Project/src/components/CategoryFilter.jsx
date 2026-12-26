const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => (
  <div className="category-filter">
    <span className="filter-label">Filter by category</span>
    <div className="category-buttons">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={selectedCategory === category ? "active" : ""}
          aria-pressed={selectedCategory === category}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  </div>
);

export default CategoryFilter;
