import React, { useState } from 'react';
import { userAPI } from '../../services/apiService';
import './BookingList.css';

const BookingList = ({ bookings, loading, onRefresh, showMessage }) => {
  const [cancellingId, setCancellingId] = useState(null);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      setCancellingId(bookingId);
      await userAPI.cancelBooking(bookingId);
      showMessage('Booking cancelled successfully', 'success');
      onRefresh();
    } catch (error) {
      showMessage(
        error.response?.data?.message || 'Failed to cancel booking',
        'error'
      );
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return 'status-confirmed';
      case 'CANCELLED':
        return 'status-cancelled';
      case 'COMPLETED':
        return 'status-completed';
      default:
        return '';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return <div className="loading">Loading bookings...</div>;
  }

  if (bookings.length === 0) {
    return (
      <div className="no-data">
        <p>You don't have any bookings yet.</p>
        <p>Search for rooms and make your first booking!</p>
      </div>
    );
  }

  return (
    <div className="booking-list">
      <div className="list-header">
        <h2>My Bookings</h2>
        <button onClick={onRefresh} className="btn btn-secondary btn-refresh">
          Refresh
        </button>
      </div>

      <div className="bookings-container">
        {bookings.map((booking) => (
          <div key={booking.id} className="booking-card">
            <div className="booking-header">
              <div>
                <h3>Room {booking.roomNumber}</h3>
                <span className="booking-id">Booking #{booking.id}</span>
              </div>
              <span className={`status ${getStatusClass(booking.status)}`}>
                {booking.status}
              </span>
            </div>

            <div className="booking-details">
              <div className="detail-row">
                <span className="label">Check-in:</span>
                <span className="value">{formatDate(booking.checkInDate)}</span>
              </div>
              <div className="detail-row">
                <span className="label">Check-out:</span>
                <span className="value">{formatDate(booking.checkOutDate)}</span>
              </div>
              <div className="detail-row">
                <span className="label">Guests:</span>
                <span className="value">{booking.numberOfGuests}</span>
              </div>
              <div className="detail-row">
                <span className="label">Total Price:</span>
                <span className="value price">${booking.totalPrice}</span>
              </div>
              <div className="detail-row">
                <span className="label">Booked on:</span>
                <span className="value">
                  {new Date(booking.bookingDateTime).toLocaleString()}
                </span>
              </div>
            </div>

            {booking.status === 'CONFIRMED' && (
              <button
                onClick={() => handleCancelBooking(booking.id)}
                className="btn btn-cancel"
                disabled={cancellingId === booking.id}
              >
                {cancellingId === booking.id ? 'Cancelling...' : 'Cancel Booking'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingList;

