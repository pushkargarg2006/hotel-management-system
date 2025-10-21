import React, { useState, useEffect } from 'react';
import { userAPI } from '../../services/apiService';
import BookingModal from './BookingModal';
import './RoomSearch.css';

const RoomSearch = ({ onBookingSuccess }) => {
  const [searchParams, setSearchParams] = useState({
    checkInDate: '',
    checkOutDate: '',
    roomType: '',
  });
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    // Set default dates (today and tomorrow)
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    setSearchParams({
      checkInDate: today.toISOString().split('T')[0],
      checkOutDate: tomorrow.toISOString().split('T')[0],
      roomType: '',
    });
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);

    try {
      const response = await userAPI.searchRooms(searchParams);
      setRooms(response.data.data || []);
    } catch (error) {
      console.error('Search failed:', error);
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookRoom = (room) => {
    setSelectedRoom(room);
    setShowBookingModal(true);
  };

  const handleBookingModalClose = () => {
    setShowBookingModal(false);
    setSelectedRoom(null);
  };

  const handleBookingComplete = () => {
    setShowBookingModal(false);
    setSelectedRoom(null);
    onBookingSuccess('Booking created successfully!');
  };

  return (
    <div className="room-search">
      <div className="search-form">
        <h2>Search Available Rooms</h2>
        <form onSubmit={handleSearch}>
          <div className="form-row">
            <div className="form-group">
              <label>Check-in Date</label>
              <input
                type="date"
                value={searchParams.checkInDate}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, checkInDate: e.target.value })
                }
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group">
              <label>Check-out Date</label>
              <input
                type="date"
                value={searchParams.checkOutDate}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, checkOutDate: e.target.value })
                }
                required
                min={searchParams.checkInDate}
              />
            </div>

            <div className="form-group">
              <label>Room Type (Optional)</label>
              <select
                value={searchParams.roomType}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, roomType: e.target.value })
                }
              >
                <option value="">All Types</option>
                <option value="Single">Single</option>
                <option value="Double">Double</option>
                <option value="Suite">Suite</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Executive">Executive</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : 'Search Rooms'}
          </button>
        </form>
      </div>

      {searched && (
        <div className="search-results">
          <h2>Available Rooms</h2>
          {loading ? (
            <div className="loading">Searching...</div>
          ) : rooms.length === 0 ? (
            <div className="no-data">
              No rooms available for the selected dates. Try different dates.
            </div>
          ) : (
            <div className="rooms-grid">
              {rooms.map((room) => (
                <div key={room.id} className="room-card">
                  <div className="room-header">
                    <h3>Room {room.roomNumber}</h3>
                    <span className="room-type">{room.roomType}</span>
                  </div>
                  <div className="room-details">
                    <div className="detail-row">
                      <span>💰 ${room.pricePerNight} / night</span>
                    </div>
                    <div className="detail-row">
                      <span>👥 Up to {room.capacity} guests</span>
                    </div>
                    {room.description && (
                      <p className="description">{room.description}</p>
                    )}
                  </div>
                  <button
                    onClick={() => handleBookRoom(room)}
                    className="btn btn-book"
                  >
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showBookingModal && selectedRoom && (
        <BookingModal
          room={selectedRoom}
          checkInDate={searchParams.checkInDate}
          checkOutDate={searchParams.checkOutDate}
          onClose={handleBookingModalClose}
          onSuccess={handleBookingComplete}
        />
      )}
    </div>
  );
};

export default RoomSearch;

