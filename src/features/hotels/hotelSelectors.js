export const selectAllHotels = (state) => state.hotels.items;

export const selectHotelById = (id) => (state) =>
  state.hotels.items.find((hotel) => hotel.id === id);

export const selectHotelsStatus = (state) => state.hotels.status;

export const selectStorageWarning = (state) => state.hotels.storageWarning;
