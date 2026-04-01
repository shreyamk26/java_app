// client/src/pages/Register.jsx
import React, { useState } from 'react';
import axios from 'axios'; 
import { Link, useNavigate } from 'react-router-dom'; 

const Register = () => {
  // 1. ADDED USERNAME STATE
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault(); 
    setMessage('');

    try {
      // 2. NOW WE ARE SENDING THE USERNAME TO THE BACKEND!
      const response = await axios.post('https://java-app-fqlp.onrender.com/api/auth/register', {
        username: username,
        email: email,
        password: password
      });
      
      setMessage('✅ ' + response.data.message + " Redirecting...");
      
      // Send them to the login page after successful registration
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (error) {
      setMessage('❌ ' + (error.response?.data?.message || 'Registration failed'));
    }
  };

  return (
    // Updated to use your global theme classes!
    <div className="theme-bg-card theme-border" style={{ maxWidth: '400px', margin: '80px auto', padding: '30px', borderRadius: '15px', boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)' }}>
      <h2 className="theme-text-main" style={{ marginTop: 0 }}>Create an Account</h2>
      <p className="theme-text-muted" style={{ marginBottom: '30px' }}>Start your Java & DSA journey today.</p>
      
      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        
        {/* 3. ADDED THE USERNAME INPUT FIELD */}
        <input 
          type="text" 
          placeholder="Choose a username" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input 
          type="email" 
          placeholder="Enter your email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input 
          type="password" 
          placeholder="Create a password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
          Register
        </button>
      </form>

      {message && <p className={message.includes('✅') ? 'theme-text-success' : 'theme-text-danger'} style={{ marginTop: '20px', fontWeight: 'bold' }}>{message}</p>}

      <p className="theme-text-muted" style={{ marginTop: '20px', textAlign: 'center' }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--primary-purple)', fontWeight: 'bold' }}>Login here</Link>
      </p>

    </div>
  );
};

export default Register;