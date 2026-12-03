import { Helmet } from 'react-helmet-async';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import HotelForm from '../components/HotelForm';
import { selectHotelById } from '../features/hotels/hotelSelectors';
import { useHotels } from '../hooks/useHotels';

export default function AddEditHotelPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const hotel = useSelector(selectHotelById(id));
  const { createHotel, editHotel } = useHotels();

  const handleSubmit = (values) => {
    if (isEditing) {
      editHotel({ ...values, id });
      navigate('/', {
        state: { notice: `“${values.title}” updated successfully.` }
      });
    } else {
      createHotel(values);
      navigate('/', {
        state: { notice: `“${values.title}” added successfully.` }
      });
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (isEditing && !hotel) {
    return (
      <>
        <Helmet>
          <title>Hotel Not Found | Hotel Management</title>
          <meta
            name="description"
            content="The requested hotel record could not be found."
          />
        </Helmet>
        <Header
          breadcrumb="Hotels / Not Found"
          bannerTitle="Hotel Record Not Found"
          bannerSubtitle="The hotel you are trying to edit does not exist or has been removed."
        />
        <main className="container not-found">
          <h2>Hotel record not found</h2>
          <p>It may have been deleted from the directory.</p>
          <Link to="/" className="button button-primary">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Hotels</span>
          </Link>
        </main>
      </>
    );
  }

  const pageTitle = isEditing ? `Edit ${hotel.title}` : 'Add New Hotel';

  return (
    <>
      <Helmet>
        <title>{pageTitle} | Hotel Management</title>
        <meta
          name="description"
          content={
            isEditing
              ? `Update details, pricing, image, and coordinates for ${hotel.title}.`
              : 'Add a new hotel record with image upload, description, coordinates, and price.'
          }
        />
      </Helmet>

      <Header
        breadcrumb={isEditing ? 'Hotels / Edit Hotel' : 'Hotels / Add New Hotel'}
        bannerTitle={isEditing ? 'Edit Hotel Record' : 'Add New Hotel'}
        bannerSubtitle={
          isEditing
            ? 'Modify existing hotel details, coordinates, pricing, or replace the hotel image.'
            : 'Create a new hotel listing with validated details and location coordinates.'
        }
      />

      <main className="container form-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Hotels</span>
        </Link>

        <div className="form-page-heading">
          <span className="eyebrow">
            {isEditing ? 'UPDATE HOTEL RECORD' : 'CREATE HOTEL RECORD'}
          </span>
          <h1>{isEditing ? `Edit ${hotel.title}` : 'Add New Hotel'}</h1>
          <p>
            {isEditing
              ? 'Update any field below and save your changes.'
              : 'Complete all required fields to publish a new hotel entry.'}
          </p>
        </div>

        <HotelForm
          initialHotel={hotel}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitLabel={isEditing ? 'Save Changes' : 'Save Hotel'}
        />
      </main>
    </>
  );
}
