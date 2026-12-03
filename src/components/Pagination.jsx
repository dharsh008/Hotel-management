import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, totalPages, totalItems, onPageChange }) {
  if (!totalItems || totalPages < 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className="pagination" aria-label="Hotel listing pagination">
      <button
        type="button"
        className="pagination-nav-btn"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft size={15} aria-hidden="true" />
        <span>Previous</span>
      </button>

      <div className="pagination-numbers">
        {pages.map((number) => (
          <button
            key={number}
            type="button"
            className={page === number ? 'active' : ''}
            onClick={() => onPageChange(number)}
            aria-label={`Page ${number}`}
            aria-current={page === number ? 'page' : undefined}
          >
            {number}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="pagination-nav-btn"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        <span>Next</span>
        <ChevronRight size={15} aria-hidden="true" />
      </button>
    </nav>
  );
}
