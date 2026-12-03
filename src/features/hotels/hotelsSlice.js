import { createSlice } from '@reduxjs/toolkit';
import { dummyHotels } from '../../data/dummyHotels';
import {
  generateHotelId,
  loadHotelsFromLocalStorage,
  saveHotelsToLocalStorage
} from '../../utils/storage';

const initialState = {
  items: loadHotelsFromLocalStorage(dummyHotels),
  status: 'idle',
  storageWarning: ''
};

const hotelsSlice = createSlice({
  name: 'hotels',
  initialState,
  reducers: {
    addHotel(state, action) {
      const payload = action.payload || {};
      const newHotel = {
        ...payload,
        id: payload.id || generateHotelId()
      };
      state.items.unshift(newHotel);
    },
    updateHotel(state, action) {
      const payload = action.payload || {};
      const index = state.items.findIndex((hotel) => hotel.id === payload.id);
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...payload
        };
      }
    },
    deleteHotel(state, action) {
      state.items = state.items.filter((hotel) => hotel.id !== action.payload);
    },
    setHotels(state, action) {
      if (Array.isArray(action.payload)) {
        state.items = action.payload;
      }
    },
    loadHotelsFromStorage(state) {
      state.items = loadHotelsFromLocalStorage(dummyHotels);
    },
    setStorageWarning(state, action) {
      state.storageWarning = action.payload || '';
    },
    clearStorageWarning(state) {
      state.storageWarning = '';
    }
  }
});

export const {
  addHotel,
  updateHotel,
  deleteHotel,
  setHotels,
  loadHotelsFromStorage,
  setStorageWarning,
  clearStorageWarning
} = hotelsSlice.actions;

const PERSISTED_ACTIONS = new Set([
  'hotels/addHotel',
  'hotels/updateHotel',
  'hotels/deleteHotel',
  'hotels/setHotels'
]);

export const persistHotels = (store) => (next) => (action) => {
  const result = next(action);
  if (PERSISTED_ACTIONS.has(action.type)) {
    const saveResult = saveHotelsToLocalStorage(store.getState().hotels.items);
    if (!saveResult.ok) {
      store.dispatch(setStorageWarning(saveResult.error));
    } else if (store.getState().hotels.storageWarning) {
      store.dispatch(clearStorageWarning());
    }
  }
  return result;
};

export default hotelsSlice.reducer;
