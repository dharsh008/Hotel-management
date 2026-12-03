export const STORAGE_KEY = 'hotel-management-v1';

export function generateHotelId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `hotel-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function loadHotelsFromLocalStorage(fallbackHotels = []) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return fallbackHotels;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return fallbackHotels;
    }
    return parsed;
  } catch {
    return fallbackHotels;
  }
}

export function saveHotelsToLocalStorage(hotels) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(hotels));
    return { ok: true, error: null };
  } catch (err) {
    const isQuotaError =
      err &&
      (err.name === 'QuotaExceededError' ||
        err.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
        err.code === 22);
    return {
      ok: false,
      error: isQuotaError
        ? 'Browser LocalStorage is full (try a smaller image). Changes remain active for this session.'
        : 'Could not persist changes to LocalStorage.'
    };
  }
}
