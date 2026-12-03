import { configureStore } from '@reduxjs/toolkit';
import hotelsReducer, { persistHotels } from '../features/hotels/hotelsSlice';

export const store = configureStore({
  reducer: {
    hotels: hotelsReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(persistHotels)
});
