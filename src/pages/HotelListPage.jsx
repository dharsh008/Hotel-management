import { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, useNavigate } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useHotels } from '../hooks/useHotels';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import PriceFilter from '../components/PriceFilter';
import HotelCard from '../components/HotelCard';
import Pagination from '../components/Pagination';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';
import EmptyState from '../components/EmptyState';

const PAGE_SIZE = 4;

export default function HotelListPage() {
  const { hotels, removeHotel, storageWarning, dismissStorageWarning } = useHotels();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [appliedMinPrice, setAppliedMinPrice] = useState('');
  const [appliedMaxPrice, setAppliedMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);

  const [hotelToDelete, setHotelToDelete] = useState(null);
  const [toast, setToast] = useState({ message: '', variant: 'success' });

  useEffect(() => {
    if (location.state?.notice) {
      setToast({ message: location.state.notice, variant: 'success' });
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  useEffect(() => {
    if (storageWarning) {
      setToast({ message: storageWarning, variant: 'warning' });
    }
  }, [storageWarning]);

  useEffect(() => {
    if (!toast.message) return undefined;
    const timer = window.setTimeout(() => {
      setToast({ message: '', variant: 'success' });
      if (storageWarning) {
        dismissStorageWarning();
      }
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [toast.message, storageWarning, dismissStorageWarning]);

  const filteredHotels = useMemo(() => {
    const normalizedSearch = searchQuery.toLowerCase().trim();
    const min = appliedMinPrice !== '' ? Number(appliedMinPrice) : null;
    const max = appliedMaxPrice !== '' ? Number(appliedMaxPrice) : null;

    const list = hotels.filter((hotel) => {
      const matchesTitle = (hotel.title || '')
        .toLowerCase()
        .includes(normalizedSearch);
      const hotelPrice = Number(hotel.price);
      const matchesMin = min === null || hotelPrice >= min;
      const matchesMax = max === null || hotelPrice <= max;
      return matchesTitle && matchesMin && matchesMax;
    });

    if (sortBy === 'price-low') {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortBy === 'price-high') {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    }
    return list;
  }, [hotels, searchQuery, appliedMinPrice, appliedMaxPrice, sortBy]);

  const maxSliderLimit = useMemo(() => {
    const prices = hotels
      .map((hotel) => Number(hotel.price))
      .filter((price) => Number.isFinite(price) && price > 0);
    return prices.length ? Math.max(15000, ...prices) : 15000;
  }, [hotels]);

  const totalPages = Math.max(1, Math.ceil(filteredHotels.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedHotels = filteredHotels.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    appliedMinPrice !== '' ||
    appliedMaxPrice !== '';

  const handleSearchChange = (nextValue) => {
    setSearchQuery(nextValue);
    setPage(1);
  };

  const handleApplyPriceFilter = ({ min, max }) => {
    setAppliedMinPrice(min);
    setAppliedMaxPrice(max);
    setPage(1);
  };

  const handleClearPriceFilter = () => {
    setAppliedMinPrice('');
    setAppliedMaxPrice('');
    setPage(1);
  };

  const handleResetAllFilters = () => {
    setSearchQuery('');
    setAppliedMinPrice('');
    setAppliedMaxPrice('');
    setSortBy('default');
    setPage(1);
  };

  const handleConfirmDelete = () => {
    if (!hotelToDelete) return;
    const deletedTitle = hotelToDelete.title;
    removeHotel(hotelToDelete.id);
    setHotelToDelete(null);
    setToast({
      message: `“${deletedTitle}” was deleted successfully.`,
      variant: 'success'
    });
  };

  const startIndex = filteredHotels.length
    ? (currentPage - 1) * PAGE_SIZE + 1
    : 0;
  const endIndex = Math.min(currentPage * PAGE_SIZE, filteredHotels.length);

  return (
    <>
      <Helmet>
        <title>Hotel Management</title>
        <meta
          name="description"
          content="Manage hotel listings, search by title, filter by price range, edit properties, and inspect map coordinates."
        />
      </Helmet>

      <Header
        breadcrumb="Hotels / Directory"
        bannerTitle="Hotel Management Dashboard"
        bannerSubtitle="Search, filter, create, update, and manage hotel property records."
      />

      <main className="container listing-layout">
        <aside className="filter-panel" aria-label="Hotel search and filters">
          <div className="filter-heading">
            <div>
              <span className="eyebrow">FILTER RECORDS</span>
              <h2>
                <SlidersHorizontal size={16} aria-hidden="true" />
                <span>Filters</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={handleResetAllFilters}
              className="clear-button"
            >
              Clear All
            </button>
          </div>

          <SearchBar value={searchQuery} onChange={handleSearchChange} />

          <div className="filter-divider" />

          <PriceFilter
            minPrice={appliedMinPrice}
            maxPrice={appliedMaxPrice}
            maxSliderLimit={maxSliderLimit}
            onApply={handleApplyPriceFilter}
            onClear={handleClearPriceFilter}
          />
        </aside>

        <section className="results-section" aria-label="Hotel listings">
          <div className="results-top">
            <div>
              <span className="eyebrow">HOTEL DIRECTORY</span>
              <h2>
                Managed Hotels{' '}
                <span className="count-pill">{filteredHotels.length}</span>
              </h2>
              <p className="results-subtitle">
                {filteredHotels.length}{' '}
                {filteredHotels.length === 1 ? 'hotel' : 'hotels'} available
                {hasActiveFilters ? ' (filtered)' : ''} · Click any card for
                details and map.
              </p>
            </div>

            <label className="sort-control" htmlFor="hotel-sort-select">
              <span>Sort by</span>
              <select
                id="hotel-sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
              >
                <option value="default">Default Order</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Title: A to Z</option>
              </select>
            </label>
          </div>

          {paginatedHotels.length > 0 ? (
            <div className="hotel-list">
              {paginatedHotels.map((hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                  onDelete={setHotelToDelete}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleResetAllFilters}
            />
          )}

          {filteredHotels.length > 0 && (
            <div className="results-bottom">
              <span className="results-range">
                Showing <strong>{startIndex}–{endIndex}</strong> of{' '}
                <strong>{filteredHotels.length}</strong>{' '}
                {filteredHotels.length === 1 ? 'hotel' : 'hotels'}
              </span>

              <Pagination
                page={currentPage}
                totalPages={totalPages}
                totalItems={filteredHotels.length}
                onPageChange={setPage}
              />
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner-simple">
          <span>
            <strong>Hotel Management</strong> · Administration Dashboard
          </span>
          <span>© 2026 Hotel Management</span>
        </div>
      </footer>

      <ConfirmDialog
        isOpen={Boolean(hotelToDelete)}
        title="Delete Hotel Record"
        message={
          hotelToDelete
            ? `Are you sure you want to delete “${hotelToDelete.title}”? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Hotel"
        cancelLabel="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => setHotelToDelete(null)}
      />

      <Toast
        message={toast.message}
        variant={toast.variant}
        onClose={() => {
          setToast({ message: '', variant: 'success' });
          if (storageWarning) dismissStorageWarning();
        }}
      />
    </>
  );
}
