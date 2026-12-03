import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ImagePlus, Trash2, Upload } from 'lucide-react';
import {
  MAX_DESCRIPTION_LENGTH,
  MAX_TITLE_LENGTH,
  PLACEHOLDER_HOTEL_IMAGE,
  validateHotelForm,
  validateImageFile
} from '../utils/validation';

const emptyForm = {
  title: '',
  description: '',
  latitude: '',
  longitude: '',
  price: '',
  image: '',
  location: ''
};

export default function HotelForm({
  initialHotel,
  onSubmit,
  onCancel,
  submitLabel = 'Save Hotel'
}) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [imageName, setImageName] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (initialHotel) {
      setForm({
        title: initialHotel.title || '',
        description: initialHotel.description || '',
        latitude:
          initialHotel.latitude !== undefined && initialHotel.latitude !== null
            ? String(initialHotel.latitude)
            : '',
        longitude:
          initialHotel.longitude !== undefined && initialHotel.longitude !== null
            ? String(initialHotel.longitude)
            : '',
        price:
          initialHotel.price !== undefined && initialHotel.price !== null
            ? String(initialHotel.price)
            : '',
        image: initialHotel.image || '',
        location: initialHotel.location || ''
      });
      setImageName('');
      setErrors({});
    } else {
      setForm(emptyForm);
      setImageName('');
      setErrors({});
    }
  }, [initialHotel]);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: '' }));
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileError = validateImageFile(file);
    if (fileError) {
      setErrors((current) => ({ ...current, image: fileError }));
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((current) => ({ ...current, image: reader.result }));
      setImageName(file.name);
      setErrors((current) => ({ ...current, image: '' }));
    };
    reader.onerror = () => {
      setErrors((current) => ({
        ...current,
        image: 'Unable to read the selected image file. Please try another file.'
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setForm((current) => ({ ...current, image: '' }));
    setImageName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateHotelForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      price: Number(form.price),
      image: form.image
    });
  };

  const descriptionLength = form.description.length;

  return (
    <form className="hotel-form" onSubmit={handleSubmit} noValidate>
      <div className="form-section-heading">
        <span className="section-number" aria-hidden="true">
          01
        </span>
        <div>
          <h2>Hotel Information</h2>
          <p>Provide accurate property details, pricing, coordinates, and photo.</p>
        </div>
      </div>

      <div className="form-grid">
        <div className="field full-field">
          <label htmlFor="title">
            Hotel Title <span aria-hidden="true">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            maxLength={MAX_TITLE_LENGTH}
            value={form.title}
            onChange={handleFieldChange}
            placeholder="e.g. Ocean Pearl Resort"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'title-error' : undefined}
          />
          {errors.title && (
            <small id="title-error" className="field-error" role="alert">
              {errors.title}
            </small>
          )}
        </div>

        <div className="field full-field">
          <div className="label-row">
            <label htmlFor="description">
              Description <span aria-hidden="true">*</span>
            </label>
            <span className="char-counter">
              {descriptionLength} / {MAX_DESCRIPTION_LENGTH}
            </span>
          </div>
          <textarea
            id="description"
            name="description"
            rows="5"
            maxLength={MAX_DESCRIPTION_LENGTH}
            value={form.description}
            onChange={handleFieldChange}
            placeholder="Describe rooms, facilities, nearby landmarks, and property highlights (minimum 20 characters)..."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'description-error' : undefined}
          />
          {errors.description && (
            <small id="description-error" className="field-error" role="alert">
              {errors.description}
            </small>
          )}
        </div>

        <div className="field">
          <label htmlFor="price">
            Price (₹) <span aria-hidden="true">*</span>
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min="1"
            step="any"
            value={form.price}
            onChange={handleFieldChange}
            placeholder="e.g. 4500"
            aria-invalid={Boolean(errors.price)}
            aria-describedby={errors.price ? 'price-error' : undefined}
          />
          {errors.price && (
            <small id="price-error" className="field-error" role="alert">
              {errors.price}
            </small>
          )}
        </div>

        <div className="field">
          <label htmlFor="location">City / Location (Optional)</label>
          <input
            id="location"
            name="location"
            type="text"
            value={form.location}
            onChange={handleFieldChange}
            placeholder="e.g. Coimbatore, Tamil Nadu"
          />
        </div>

        <div className="field">
          <label htmlFor="latitude">
            Latitude (-90 to 90) <span aria-hidden="true">*</span>
          </label>
          <input
            id="latitude"
            name="latitude"
            type="number"
            min="-90"
            max="90"
            step="any"
            value={form.latitude}
            onChange={handleFieldChange}
            placeholder="e.g. 11.0168"
            aria-invalid={Boolean(errors.latitude)}
            aria-describedby={errors.latitude ? 'latitude-error' : undefined}
          />
          {errors.latitude && (
            <small id="latitude-error" className="field-error" role="alert">
              {errors.latitude}
            </small>
          )}
        </div>

        <div className="field">
          <label htmlFor="longitude">
            Longitude (-180 to 180) <span aria-hidden="true">*</span>
          </label>
          <input
            id="longitude"
            name="longitude"
            type="number"
            min="-180"
            max="180"
            step="any"
            value={form.longitude}
            onChange={handleFieldChange}
            placeholder="e.g. 76.9558"
            aria-invalid={Boolean(errors.longitude)}
            aria-describedby={errors.longitude ? 'longitude-error' : undefined}
          />
          {errors.longitude && (
            <small id="longitude-error" className="field-error" role="alert">
              {errors.longitude}
            </small>
          )}
        </div>

        <div className="field full-field">
          <label htmlFor="image-upload">
            Hotel Image <span aria-hidden="true">*</span>
          </label>

          <label className="upload-box" htmlFor="image-upload">
            <span className="upload-icon" aria-hidden="true">
              <Upload size={18} />
            </span>
            <span className="upload-copy">
              <strong>
                {form.image ? 'Replace hotel image' : 'Choose a hotel image to upload'}
              </strong>
              <small>PNG, JPG, WEBP or GIF · Maximum 2 MB</small>
            </span>
            <span className="upload-button">
              <ImagePlus size={14} aria-hidden="true" />
              <span>Browse Files</span>
            </span>
          </label>

          <input
            ref={fileInputRef}
            id="image-upload"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="visually-hidden"
            onChange={handleImageUpload}
            aria-invalid={Boolean(errors.image)}
            aria-describedby={errors.image ? 'image-error' : undefined}
          />

          {errors.image && (
            <small id="image-error" className="field-error" role="alert">
              {errors.image}
            </small>
          )}

          {imageName && (
            <small className="upload-filename">Selected file: {imageName}</small>
          )}

          <div className="image-preview-panel">
            <div className="image-preview-thumb">
              <img
                src={form.image || PLACEHOLDER_HOTEL_IMAGE}
                alt={
                  form.image
                    ? `${form.title.trim() || 'Hotel'} upload preview`
                    : 'Default hotel placeholder preview'
                }
                onError={(e) => {
                  if (e.currentTarget.src !== PLACEHOLDER_HOTEL_IMAGE) {
                    e.currentTarget.src = PLACEHOLDER_HOTEL_IMAGE;
                  }
                }}
              />
            </div>

            <div className="image-preview-meta">
              <strong>
                {form.image ? 'Image Preview Ready' : 'No Image Selected'}
              </strong>
              <p>
                {form.image
                  ? 'You can upload a different image above to replace this preview.'
                  : 'Placeholder shown. Please upload an image before saving.'}
              </p>
              {form.image && (
                <button
                  type="button"
                  className="remove-image-btn"
                  onClick={handleRemoveImage}
                >
                  <Trash2 size={13} aria-hidden="true" />
                  <span>Remove image</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="form-footer">
        <p>
          <span aria-hidden="true">*</span> Required fields
        </p>
        <div className="form-footer-actions">
          <button
            type="button"
            className="button button-light"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button type="submit" className="button button-primary">
            <span>{submitLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
