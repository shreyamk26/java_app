// client/src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [userStats, setUserStats] = useState({ 
    streak: 0, 
    points: 0, 
    completedCount: 0, 
    username: 'Coder' 
  });

  useEffect(() => {
    const savedStats = localStorage.getItem('userStats');
    if (savedStats) {
      setUserStats(JSON.parse(savedStats));
    }
  }, []);

  return (
    // Wrap the whole thing so text inherits properly
    <div className="theme-text-main">
      
      <div className="dashboard-header">
        <h1 className="theme-text-main" style={{ marginBottom: '5px', marginTop: 0 }}>
          Welcome back, {userStats.username}! 🚀
        </h1>
        <p className="theme-text-muted" style={{ margin: 0 }}>
          Here is your learning overview.
        </p>
      </div>

      {/* TOP 4 METRIC CARDS */}
      <div className="metrics-grid">
        {/* Notice we added theme-bg-card and theme-border to the cards! */}
        <div className="metric-card theme-bg-card theme-border">
          <span className="metric-title theme-text-muted">Problems Solved</span>
          <div className="metric-value theme-text-main">
            {userStats.completedCount || 0} <span className="metric-change change-up">↗</span>
          </div>
        </div>
        <div className="metric-card theme-bg-card theme-border">
          <span className="metric-title theme-text-muted">Current Streak</span>
          <div className="metric-value theme-text-main">
            {userStats.streak || 0} Days <span className="metric-change change-up">🔥</span>
          </div>
        </div>
        <div className="metric-card theme-bg-card theme-border">
          <span className="metric-title theme-text-muted">Java Mastery</span>
          <div className="metric-value theme-text-main">
            82% <span className="metric-change change-up">↗ +5%</span>
          </div>
        </div>
        <div className="metric-card theme-bg-card theme-border">
          <span className="metric-title theme-text-muted">Global Rank</span>
          <div className="metric-value theme-text-main">
            #4,302 <span className="metric-change change-down">↘ -12</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT PANELS */}
      <div className="content-grid">
        
        {/* Left Panel: Mock Chart */}
        <div className="dash-panel theme-bg-card theme-border">
          <h3 className="theme-text-main" style={{ marginTop: 0 }}>Learning Activity (Hours)</h3>
          <div className="mock-chart theme-border-bottom">
            <div className="bar-group"><div className="bar blue" style={{height: '40%'}}></div><div className="bar light" style={{height: '30%'}}></div></div>
            <div className="bar-group"><div className="bar blue" style={{height: '60%'}}></div><div className="bar light" style={{height: '50%'}}></div></div>
            <div className="bar-group"><div className="bar blue" style={{height: '80%'}}></div><div className="bar light" style={{height: '40%'}}></div></div>
            <div className="bar-group"><div className="bar blue" style={{height: '50%'}}></div><div className="bar light" style={{height: '60%'}}></div></div>
            <div className="bar-group"><div className="bar blue" style={{height: '90%'}}></div><div className="bar light" style={{height: '70%'}}></div></div>
            <div className="bar-group"><div className="bar blue" style={{height: '100%'}}></div><div className="bar light" style={{height: '80%'}}></div></div>
          </div>
          <div className="theme-text-muted" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '12px' }}>
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
          </div>
        </div>

        {/* Right Panel: Recent Progress */}
        <div className="dash-panel theme-bg-card theme-border">
          <h3 className="theme-text-main" style={{ marginTop: 0 }}>Recent Modules</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span className="theme-text-main" style={{ fontWeight: 'bold', fontSize: '14px' }}>OOPs Concepts</span>
                <span className="theme-text-success" style={{ fontSize: '14px' }}>100%</span>
              </div>
              {/* FIXED: Replaced #eee with var(--border-color) so it turns dark in dark mode */}
              <div style={{ height: '6px', backgroundColor: 'var(--border-color)', borderRadius: '4px' }}>
                <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--success)', borderRadius: '4px' }}></div>
              </div>
            </div>
            
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span className="theme-text-main" style={{ fontWeight: 'bold', fontSize: '14px' }}>Collections Framework</span>
                <span style={{ color: 'var(--primary-purple)', fontSize: '14px' }}>45%</span>
              </div>
              {/* FIXED: Replaced #eee with var(--border-color) */}
              <div style={{ height: '6px', backgroundColor: 'var(--border-color)', borderRadius: '4px' }}>
                <div style={{ width: '45%', height: '100%', backgroundColor: 'var(--primary-purple)', borderRadius: '4px' }}></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;