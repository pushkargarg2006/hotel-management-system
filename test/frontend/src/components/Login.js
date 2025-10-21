import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter username and password');
      return;
    }

    try {
      // Determine role based on username
      const role = username === 'admin' ? 'ADMIN' : 'USER';
      
      // Store credentials
      authService.login(username, password, role);
      
      // Navigate based on role
      if (role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/user');
      }
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    }
  };

  const handleQuickLogin = (user, pass, role) => {
    setUsername(user);
    setPassword(pass);
    authService.login(user, pass, role);
    navigate(role === 'ADMIN' ? '/admin' : '/user');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🏨 Hotel Management System</h1>
        <h2>Login</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>
          
          <button type="submit" className="btn btn-primary">
            Login
          </button>
        </form>

        <div className="quick-login">
          <p>Quick Login (Demo Accounts):</p>
          <div className="quick-login-buttons">
            <button 
              onClick={() => handleQuickLogin('admin', 'admin123', 'ADMIN')}
              className="btn btn-secondary"
            >
              Admin
            </button>
            <button 
              onClick={() => handleQuickLogin('user1', 'user123', 'USER')}
              className="btn btn-secondary"
            >
              User 1
            </button>
            <button 
              onClick={() => handleQuickLogin('user2', 'user123', 'USER')}
              className="btn btn-secondary"
            >
              User 2
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

