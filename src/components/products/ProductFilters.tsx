import { useId } from "react";
import { Search, X } from "lucide-react";

interface ProductFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function ProductFilters({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
}: ProductFiltersProps) {
  const searchInputId = useId();

  return (
    <div className="filter-bar" role="region" aria-label="Product filtering">
      <div className="search-field">
        <label htmlFor={searchInputId} className="search-field__label">
          Search products
        </label>
        <div className="search-field__control">
          <Search size={16} className="search-field__icon" aria-hidden="true" />
          <input
            id={searchInputId}
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by product name or category..."
            className="search-field__input"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-field__clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear search query"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div
        className="category-pills"
        role="group"
        aria-label="Filter by product category"
      >
        <button
          type="button"
          className="category-pill"
          aria-pressed={selectedCategory === "all"}
          onClick={() => onCategoryChange("all")}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="category-pill"
            aria-pressed={selectedCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
