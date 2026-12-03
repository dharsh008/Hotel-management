import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import markerIconUrl from 'leaflet/dist/images/marker-icon.png';
import markerIcon2xUrl from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadowUrl from 'leaflet/dist/images/marker-shadow.png';
import {
  AlertCircle,
  ArrowLeft,
  Compass,
  MapPin,
  Navigation,
  Pencil,
  Trash2
} from 'lucide-react';
import Header from '../components/Header';
import ConfirmDialog from '../components/ConfirmDialog';
import { selectHotelById } from '../features/hotels/hotelSelectors';
import { useHotels } from '../hooks/useHotels';
import { isValidCoordinates, PLACEHOLDER_HOTEL_IMAGE } from '../utils/validation';

const hotelMarkerIcon = new L.Icon({
  iconUrl: markerIconUrl,
  iconRetinaUrl: markerIcon2xUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function HotelDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const hotel = useSelector(selectHotelById(id));
  const { removeHotel } = useHotels();

  const [geoStatus, setGeoStatus] = useState('');
  const [userCoords, setUserCoords] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  if (!hotel) {
    return (
      <>
        <Helmet>
          <title>Hotel Not Found | Hotel Management</title>
          <meta
            name="description"
            content="The requested hotel could not be found in the directory."
          />
        </Helmet>
        <Header
          breadcrumb="Hotels / Not Found"
          bannerTitle="Hotel Not Found"
          bannerSubtitle="The requested hotel listing could not be found."
        />
        <main className="container not-found">
          <h2>Hotel not found</h2>
          <p>This hotel may have been deleted or the URL is incorrect.</p>
          <Link to="/" className="button button-primary">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Hotels</span>
          </Link>
        </main>
      </>
    );
  }

  const validCoords = isValidCoordinates(hotel.latitude, hotel.longitude);
  const lat = Number(hotel.latitude);
  const lng = Number(hotel.longitude);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation is not supported by your browser.');
      return;
    }

    setGeoStatus('Requesting your current location...');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const currentLat = position.coords.latitude;
        const currentLng = position.coords.longitude;
        setUserCoords([currentLat, currentLng]);
        setGeoStatus(
          `Your current coordinates: ${currentLat.toFixed(5)}, ${currentLng.toFixed(5)}`
        );
      },
      () => {
        setGeoStatus(
          'Location permission denied or unavailable. Displaying hotel using its saved coordinates.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleConfirmDelete = () => {
    const deletedTitle = hotel.title;
    removeHotel(hotel.id);
    setShowDeleteDialog(false);
    navigate('/', {
      state: { notice: `“${deletedTitle}” was deleted successfully.` }
    });
  };

  const metaDescription = (hotel.description || '').slice(0, 155);

  return (
    <>
      <Helmet>
        <title>{hotel.title} | Hotel Management</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={`${hotel.title} | Hotel Management`} />
        <meta property="og:description" content={metaDescription} />
      </Helmet>

      <Header
        breadcrumb={`Hotels / ${hotel.title}`}
        bannerTitle={hotel.title}
        bannerSubtitle={
          hotel.location
            ? `Property details & interactive map · ${hotel.location}`
            : 'Complete hotel record details and geographic location'
        }
      />

      <main className="container detail-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Hotels</span>
        </Link>

        <div className="detail-hero">
          <img
            src={hotel.image || PLACEHOLDER_HOTEL_IMAGE}
            alt={`${hotel.title} featured view`}
            onError={(e) => {
              if (e.currentTarget.src !== PLACEHOLDER_HOTEL_IMAGE) {
                e.currentTarget.src = PLACEHOLDER_HOTEL_IMAGE;
              }
            }}
          />
          <div className="detail-hero-overlay">
            <span className="detail-kicker">
              HOTEL RECORD {hotel.location ? `· ${hotel.location.toUpperCase()}` : ''}
            </span>
            <h1>{hotel.title}</h1>
          </div>
        </div>

        <div className="detail-grid">
          <section className="detail-main">
            <div className="detail-section">
              <span className="eyebrow">DESCRIPTION</span>
              <h2>Property Overview</h2>
              <p className="detail-description">{hotel.description}</p>
            </div>

            <div className="detail-section location-section">
              <div className="location-heading">
                <div>
                  <span className="eyebrow">GEOLOCATION & MAP</span>
                  <h2>Hotel Location</h2>
                  <p>
                    {hotel.location || 'Interactive OpenStreetMap view of saved coordinates'}
                  </p>
                </div>

                <button
                  type="button"
                  className="button button-light geo-button"
                  onClick={handleLocateMe}
                >
                  <Navigation size={14} aria-hidden="true" />
                  <span>My Location</span>
                </button>
              </div>

              {validCoords ? (
                <div className="map-frame">
                  <MapContainer
                    key={`${hotel.id}-${lat}-${lng}`}
                    center={[lat, lng]}
                    zoom={13}
                    scrollWheelZoom={false}
                    zoomControl
                    style={{ height: '360px', width: '100%' }}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={[lat, lng]} icon={hotelMarkerIcon}>
                      <Popup>
                        <strong>{hotel.title}</strong>
                        {hotel.location ? (
                          <>
                            <br />
                            {hotel.location}
                          </>
                        ) : null}
                        <br />
                        Lat: {lat.toFixed(5)}, Lng: {lng.toFixed(5)}
                      </Popup>
                    </Marker>
                    {userCoords && (
                      <Marker position={userCoords} icon={hotelMarkerIcon}>
                        <Popup>Your current browser location</Popup>
                      </Marker>
                    )}
                  </MapContainer>
                </div>
              ) : (
                <div className="map-fallback" role="alert">
                  <AlertCircle size={22} aria-hidden="true" />
                  <div>
                    <strong>Map unavailable: invalid or missing coordinates</strong>
                    <p>
                      Latitude must be between -90 and 90, and longitude must be between
                      -180 and 180.
                    </p>
                    <Link to={`/hotels/${hotel.id}/edit`} className="map-fix-link">
                      Update coordinates
                    </Link>
                  </div>
                </div>
              )}

              <div className="coordinates">
                <span>SAVED COORDINATES</span>
                <strong>
                  {validCoords
                    ? `Lat ${lat.toFixed(5)}, Lng ${lng.toFixed(5)}`
                    : 'Invalid or missing coordinates'}
                </strong>
              </div>

              {geoStatus && (
                <p className="geo-message" role="status">
                  {geoStatus}
                </p>
              )}
            </div>
          </section>

          <aside className="summary-card" aria-label="Hotel summary and actions">
            <span className="eyebrow">RECORD SUMMARY</span>
            <div className="detail-price">
              ₹{Number(hotel.price).toLocaleString('en-IN')}
            </div>
            <p className="price-caption">Listed rate per night</p>

            <div className="summary-divider" />

            {hotel.location && (
              <div className="summary-fact">
                <MapPin size={16} aria-hidden="true" />
                <div>
                  <small>LOCATION</small>
                  <strong>{hotel.location}</strong>
                </div>
              </div>
            )}

            <div className="summary-fact">
              <Compass size={16} aria-hidden="true" />
              <div>
                <small>LATITUDE / LONGITUDE</small>
                <strong>
                  {validCoords
                    ? `${lat.toFixed(4)}, ${lng.toFixed(4)}`
                    : 'Unavailable'}
                </strong>
              </div>
            </div>

            <Link
              to={`/hotels/${hotel.id}/edit`}
              className="button button-primary summary-action-btn"
            >
              <Pencil size={14} aria-hidden="true" />
              <span>Edit Hotel</span>
            </Link>

            <button
              type="button"
              className="button button-danger-outline summary-action-btn"
              onClick={() => setShowDeleteDialog(true)}
            >
              <Trash2 size={14} aria-hidden="true" />
              <span>Delete Hotel</span>
            </button>
          </aside>
        </div>
      </main>

      <footer className="simple-footer">
        © 2026 Hotel Management · Administration Dashboard
      </footer>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Delete Hotel Record"
        message={`Are you sure you want to delete “${hotel.title}”? This action cannot be undone.`}
        confirmLabel="Delete Hotel"
        cancelLabel="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </>
  );
}
