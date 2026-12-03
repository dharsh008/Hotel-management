import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search by hotel title...' }) {
  return (
    <div className="filter-group">
      <label htmlFor="hotel-search-input" className="filter-group-label">
        Search by Title
      </label>
      <div className="search-field">
        <Search size={16} className="search-icon" aria-hidden="true" />
        <input
          id="hotel-search-input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search hotels by title"
        />
        {value && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onChange('')}
            aria-label="Clear search query"
            title="Clear search"
          >
            <X size={14} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
