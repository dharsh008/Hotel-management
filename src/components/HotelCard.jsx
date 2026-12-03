import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Pencil, Trash2 } from 'lucide-react';
import { PLACEHOLDER_HOTEL_IMAGE } from '../utils/validation';

export default function HotelCard({ hotel, onDelete }) {
  const navigate = useNavigate();
  const detailPath = `/hotels/${hotel.id}`;

  const handleCardClick = () => {
    navigate(detailPath);
  };

  const handleCardKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      navigate(detailPath);
    }
  };

  const stopPropagation = (event) => {
    event.stopPropagation();
  };

  const handleDeleteClick = (event) => {
    event.stopPropagation();
    onDelete(hotel);
  };

  const hasValidLat = Number.isFinite(Number(hotel.latitude));
  const hasValidLng = Number.isFinite(Number(hotel.longitude));

  return (
    <article
      className="hotel-card"
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${hotel.title}`}
    >
      <div className="hotel-image-wrap">
        <img
          src={hotel.image || PLACEHOLDER_HOTEL_IMAGE}
          alt={`${hotel.title} exterior view`}
          className="hotel-image"
          onError={(e) => {
            if (e.currentTarget.src !== PLACEHOLDER_HOTEL_IMAGE) {
              e.currentTarget.src = PLACEHOLDER_HOTEL_IMAGE;
            }
          }}
        />
      </div>

      <div className="hotel-card-content">
        <div className="hotel-card-main">
          <div className="hotel-location">
            <MapPin size={13} aria-hidden="true" />
            <span>
              {hotel.location
                ? hotel.location
                : hasValidLat && hasValidLng
                  ? `${Number(hotel.latitude).toFixed(4)}, ${Number(hotel.longitude).toFixed(4)}`
                  : 'Coordinates not set'}
            </span>
          </div>

          <h3 className="hotel-title">{hotel.title}</h3>
          <p className="hotel-description">{hotel.description}</p>

          <div className="hotel-meta">
            <span>
              Lat: {hasValidLat ? Number(hotel.latitude).toFixed(4) : 'N/A'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Lng: {hasValidLng ? Number(hotel.longitude).toFixed(4) : 'N/A'}
            </span>
          </div>
        </div>

        <div className="hotel-card-side">
          <div className="price-label">PRICE</div>
          <div className="hotel-price">
            ₹{Number(hotel.price).toLocaleString('en-IN')}
          </div>

          <Link
            to={detailPath}
            className="details-link"
            onClick={stopPropagation}
          >
            <span>View Details</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>

          <div className="card-actions">
            <Link
              to={`/hotels/${hotel.id}/edit`}
              className="card-btn card-btn-edit"
              onClick={stopPropagation}
              aria-label={`Edit ${hotel.title}`}
            >
              <Pencil size={13} aria-hidden="true" />
              <span>Edit</span>
            </Link>

            <button
              type="button"
              className="card-btn card-btn-delete"
              onClick={handleDeleteClick}
              aria-label={`Delete ${hotel.title}`}
            >
              <Trash2 size={13} aria-hidden="true" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
