import { Navigate, Route, Routes } from 'react-router-dom';
import HotelListPage from '../pages/HotelListPage';
import AddEditHotelPage from '../pages/AddEditHotelPage';
import HotelDetailPage from '../pages/HotelDetailPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HotelListPage />} />
      <Route path="/hotels/new" element={<AddEditHotelPage />} />
      <Route path="/hotels/:id/edit" element={<AddEditHotelPage />} />
      <Route path="/hotels/:id" element={<HotelDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
