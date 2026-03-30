// client/src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DSAPractice from './pages/DSAPractice';
import JavaTheory from './pages/JavaTheory';

import { ThemeProvider, useTheme } from './context/ThemeContext'; 

import './index.css'; 
import './App.css';

function MainLayout() {
  const { isDarkMode, toggleTheme } = useTheme(); 
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <Router>
      <div className="app-container theme-bg-main">
        
        {isLoggedIn && (
          <aside className="sidebar theme-bg-sidebar theme-border-right">
            
            <div className="sidebar-profile">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Shreya" alt="Profile" />
              <div className="profile-info">
                <h4 className="theme-text-main">Shreya</h4>
                <p className="theme-text-muted">Java Developer</p>
              </div>
            </div>

            <nav className="sidebar-nav">
              <Link to="/dashboard" className="nav-link theme-text-secondary">📊 Dashboard</Link>
              <Link to="/theory" className="nav-link theme-text-secondary">📚 Java Theory</Link>
              <Link to="/practice" className="nav-link theme-text-secondary">💻 Workspace</Link>
            </nav>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              
              <button 
                onClick={toggleTheme} 
                className="theme-bg-main theme-text-main theme-border"
                style={{
                  padding: '12px', 
                  borderRadius: '10px',
                  cursor: 'pointer', 
                  fontWeight: 'bold',
                  transition: 'all 0.3s ease'
                }}
              >
                {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
              </button>

              <button onClick={handleLogout} className="nav-logout">
                Log Out
              </button>
            </div>

          </aside>
        )}

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/practice" element={<DSAPractice />} />
            <Route path="/theory" element={<JavaTheory />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MainLayout />
    </ThemeProvider>
  );
}

export default App;