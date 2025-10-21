import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import { userAPI } from '../../services/apiService';
import RoomSearch from './RoomSearch';
import BookingList from './BookingList';
import './UserDashboard.css';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const navigate = useNavigate();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }
    if (activeTab === 'bookings') {
      fetchBookings();
    }
  }, [navigate, activeTab]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getUserBookings();
      setBookings(response.data.data || []);
    } catch (error) {
      showMessage('Failed to fetch bookings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleBookingSuccess = (message) => {
    showMessage(message, 'success');
    setActiveTab('bookings');
    fetchBookings();
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const user = authService.getCurrentUser();

  return (
    <div className="user-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🏨 Hotel Booking</h1>
          <div className="header-actions">
            <span className="user-info">Welcome, {user?.username}</span>
            <button onClick={handleLogout} className="btn btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        {message.text && (
          <div className={`message message-${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            Search Rooms
          </button>
          <button
            className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            My Bookings
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'search' ? (
            <RoomSearch onBookingSuccess={handleBookingSuccess} />
          ) : (
            <BookingList
              bookings={bookings}
              loading={loading}
              onRefresh={fetchBookings}
              showMessage={showMessage}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;

