export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB keeps LocalStorage data URLs reliable
export const MIN_TITLE_LENGTH = 3;
export const MAX_TITLE_LENGTH = 120;
export const MIN_DESCRIPTION_LENGTH = 20;
export const MAX_DESCRIPTION_LENGTH = 1000;

export const PLACEHOLDER_HOTEL_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e8f0fa"/>
          <stop offset="100%" stop-color="#d5e3f5"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#g)"/>
      <g fill="none" stroke="#2864b5" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="0.72">
        <rect x="210" y="120" width="220" height="175" rx="10" fill="#ffffff" fill-opacity="0.65"/>
        <path d="M250 165h35M250 205h35M250 245h35M355 165h35M355 205h35M355 245h35"/>
        <path d="M295 295v-48h50v48"/>
      </g>
      <text x="320" y="340" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="600" fill="#2c4e7e">No Hotel Image Available</text>
    </svg>`
  );

export function validateImageFile(file) {
  if (!file) {
    return 'Please select an image file.';
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Unsupported file type. Please upload a JPG, PNG, WEBP, or GIF image.';
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return 'Image size exceeds 2 MB. Please choose a smaller image.';
  }
  return '';
}

export function isValidNumberInput(value) {
  if (value === null || value === undefined) return false;
  const str = String(value).trim();
  if (str === '') return false;
  const num = Number(str);
  return Number.isFinite(num);
}

export function isValidCoordinates(latitude, longitude) {
  if (!isValidNumberInput(latitude) || !isValidNumberInput(longitude)) {
    return false;
  }
  const lat = Number(latitude);
  const lng = Number(longitude);
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

export function validateHotelForm(form) {
  const errors = {};
  const trimmedTitle = (form.title || '').trim();
  const trimmedDescription = (form.description || '').trim();

  if (!trimmedTitle) {
    errors.title = 'Hotel title is required.';
  } else if (trimmedTitle.length < MIN_TITLE_LENGTH) {
    errors.title = `Hotel title must be at least ${MIN_TITLE_LENGTH} characters.`;
  } else if (trimmedTitle.length > MAX_TITLE_LENGTH) {
    errors.title = `Hotel title cannot exceed ${MAX_TITLE_LENGTH} characters.`;
  }

  if (!trimmedDescription) {
    errors.description = 'Description is required.';
  } else if (trimmedDescription.length < MIN_DESCRIPTION_LENGTH) {
    errors.description = `Please enter at least ${MIN_DESCRIPTION_LENGTH} characters.`;
  } else if (trimmedDescription.length > MAX_DESCRIPTION_LENGTH) {
    errors.description = `Description cannot exceed ${MAX_DESCRIPTION_LENGTH} characters.`;
  }

  if (!isValidNumberInput(form.latitude)) {
    errors.latitude = 'Latitude is required and must be a valid number.';
  } else {
    const lat = Number(form.latitude);
    if (lat < -90 || lat > 90) {
      errors.latitude = 'Latitude must be between -90 and 90.';
    }
  }

  if (!isValidNumberInput(form.longitude)) {
    errors.longitude = 'Longitude is required and must be a valid number.';
  } else {
    const lng = Number(form.longitude);
    if (lng < -180 || lng > 180) {
      errors.longitude = 'Longitude must be between -180 and 180.';
    }
  }

  if (!isValidNumberInput(form.price)) {
    errors.price = 'Price is required and must be a valid number.';
  } else {
    const price = Number(form.price);
    if (price <= 0) {
      errors.price = 'Price must be greater than zero.';
    }
  }

  if (!form.image) {
    errors.image = 'Please upload a hotel image.';
  }

  return errors;
}
