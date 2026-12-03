import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectAllHotels,
  selectHotelsStatus,
  selectStorageWarning
} from '../features/hotels/hotelSelectors';
import {
  addHotel,
  clearStorageWarning,
  deleteHotel,
  loadHotelsFromStorage,
  setHotels,
  updateHotel
} from '../features/hotels/hotelsSlice';

export function useHotels() {
  const dispatch = useDispatch();
  const hotels = useSelector(selectAllHotels);
  const status = useSelector(selectHotelsStatus);
  const storageWarning = useSelector(selectStorageWarning);

  const createHotel = useCallback(
    (hotelData) => dispatch(addHotel(hotelData)),
    [dispatch]
  );

  const editHotel = useCallback(
    (hotelData) => dispatch(updateHotel(hotelData)),
    [dispatch]
  );

  const removeHotel = useCallback(
    (hotelId) => dispatch(deleteHotel(hotelId)),
    [dispatch]
  );

  const replaceHotels = useCallback(
    (nextHotels) => dispatch(setHotels(nextHotels)),
    [dispatch]
  );

  const reloadFromStorage = useCallback(
    () => dispatch(loadHotelsFromStorage()),
    [dispatch]
  );

  const dismissStorageWarning = useCallback(
    () => dispatch(clearStorageWarning()),
    [dispatch]
  );

  return {
    hotels,
    status,
    storageWarning,
    createHotel,
    editHotel,
    removeHotel,
    replaceHotels,
    reloadFromStorage,
    dismissStorageWarning
  };
}
