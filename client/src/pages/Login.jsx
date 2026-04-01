// client/src/pages/Login.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    try {
      const response = await axios.post('https://java-app-fqlp.onrender.com/api/auth/login', {
        email,
        password
      });
      
      // 1. Save the digital key (token) in the browser
      localStorage.setItem('token', response.data.token);
      
      // 2. NEW: Save the user's real stats to local storage so the Dashboard can read them!
      localStorage.setItem('userStats', JSON.stringify(response.data.user));
      
      // 3. Force a full page reload so the Sidebar appears immediately
      window.location.href = '/dashboard'; 
      
    } catch (err) {
      setError('❌ ' + (err.response?.data?.message || 'Login failed'));
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto', padding: '30px', backgroundColor: 'var(--bg-card)', borderRadius: '15px', boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)' }}>
      <h2 style={{ color: 'var(--text-main)', marginTop: 0 }}>Welcome Back</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Continue your Java & DSA journey.</p>
      
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <input 
          type="email" 
          placeholder="Enter your email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input 
          type="password" 
          placeholder="Enter your password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
          Login
        </button>
      </form>

      {error && <p style={{ marginTop: '20px', color: 'var(--danger)', fontWeight: 'bold' }}>{error}</p>}
      
      <p style={{ marginTop: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
        Don't have an account? <Link to="/register" style={{ color: 'var(--primary-purple)', fontWeight: 'bold' }}>Register here</Link>
      </p>
    </div>
  );
};

export default Login;