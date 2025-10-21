import React, { useState } from 'react';
import { userAPI } from '../../services/apiService';
import './BookingModal.css';

const BookingModal = ({ room, checkInDate, checkOutDate, onClose, onSuccess }) => {
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const calculateNights = () => {
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const calculateTotalPrice = () => {
    return (room.pricePerNight * calculateNights()).toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const bookingData = {
        roomId: room.id,
        checkInDate,
        checkOutDate,
        numberOfGuests: parseInt(numberOfGuests),
      };

      await userAPI.createBooking(bookingData);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content booking-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Confirm Booking</h2>

        {error && <div className="error-message">{error}</div>}

        <div className="booking-summary">
          <div className="summary-item">
            <span className="label">Room:</span>
            <span className="value">
              {room.roomNumber} - {room.roomType}
            </span>
          </div>

          <div className="summary-item">
            <span className="label">Check-in:</span>
            <span className="value">{checkInDate}</span>
          </div>

          <div className="summary-item">
            <span className="label">Check-out:</span>
            <span className="value">{checkOutDate}</span>
          </div>

          <div className="summary-item">
            <span className="label">Nights:</span>
            <span className="value">{calculateNights()}</span>
          </div>

          <div className="summary-item">
            <span className="label">Price per night:</span>
            <span className="value">${room.pricePerNight}</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Number of Guests *</label>
              <select
                value={numberOfGuests}
                onChange={(e) => setNumberOfGuests(e.target.value)}
                required
              >
                {[...Array(room.capacity)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            <div className="total-price">
              <span className="label">Total Price:</span>
              <span className="value">${calculateTotalPrice()}</span>
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;

