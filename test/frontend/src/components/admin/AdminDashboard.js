import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import { adminAPI, userAPI } from '../../services/apiService';
import RoomForm from './RoomForm';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [rooms, setRooms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const navigate = useNavigate();

  useEffect(() => {
    if (!authService.isAdmin()) {
      navigate('/login');
      return;
    }
    fetchRooms();
  }, [navigate]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getAllRooms();
      setRooms(response.data.data || []);
    } catch (error) {
      showMessage('Failed to fetch rooms', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleAddRoom = () => {
    setEditingRoom(null);
    setShowForm(true);
  };

  const handleEditRoom = (room) => {
    setEditingRoom(room);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingRoom(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingRoom(null);
    fetchRooms();
    showMessage(
      editingRoom ? 'Room updated successfully' : 'Room created successfully',
      'success'
    );
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const user = authService.getCurrentUser();

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🏨 Admin Dashboard</h1>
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

        <div className="dashboard-actions">
          <button onClick={handleAddRoom} className="btn btn-primary">
            + Add New Room
          </button>
        </div>

        {showForm && (
          <div className="modal-overlay" onClick={handleFormClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <RoomForm
                room={editingRoom}
                onClose={handleFormClose}
                onSuccess={handleFormSuccess}
              />
            </div>
          </div>
        )}

        <div className="rooms-section">
          <h2>All Rooms</h2>
          {loading ? (
            <div className="loading">Loading rooms...</div>
          ) : rooms.length === 0 ? (
            <div className="no-data">No rooms available. Add your first room!</div>
          ) : (
            <div className="rooms-grid">
              {rooms.map((room) => (
                <div key={room.id} className="room-card">
                  <div className="room-header">
                    <h3>Room {room.roomNumber}</h3>
                    <span className={`status ${room.isActive ? 'active' : 'inactive'}`}>
                      {room.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="room-details">
                    <p><strong>Type:</strong> {room.roomType}</p>
                    <p><strong>Capacity:</strong> {room.capacity} guests</p>
                    <p><strong>Price:</strong> ${room.pricePerNight}/night</p>
                    {room.description && (
                      <p className="description">{room.description}</p>
                    )}
                  </div>
                  <button
                    onClick={() => handleEditRoom(room)}
                    className="btn btn-edit"
                  >
                    Edit Room
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;

