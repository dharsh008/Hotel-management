import { Link } from 'react-router-dom';
import { Building2, Plus, SearchX } from 'lucide-react';

export default function EmptyState({
  hasActiveFilters,
  onClearFilters
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">
        {hasActiveFilters ? <SearchX size={34} /> : <Building2 size={34} />}
      </div>
      <h3>
        {hasActiveFilters
          ? 'No matching hotels found'
          : 'No hotels available yet'}
      </h3>
      <p>
        {hasActiveFilters
          ? 'Try adjusting your hotel title search or price range filters.'
          : 'Add your first hotel record to start managing the directory.'}
      </p>
      {hasActiveFilters ? (
        <button
          type="button"
          className="button button-primary"
          onClick={onClearFilters}
        >
          Clear Filters
        </button>
      ) : (
        <Link to="/hotels/new" className="button button-primary">
          <Plus size={15} aria-hidden="true" />
          <span>Add New Hotel</span>
        </Link>
      )}
    </div>
  );
}
