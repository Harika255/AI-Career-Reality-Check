import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user, login } = useAuth();

  // Login form state
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAction = (action) => {
    if (action === 'explore') navigate('/explore-careers');
    if (action === 'quiz') navigate('/career-selection');
    if (action === 'games') navigate('/games');
    if (action === 'register') navigate('/register');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: name.trim() })
      });
      const data = await res.json();
      const username = data.user.username;
      localStorage.setItem("user", username);
      login(username);
      setTimeout(() => navigate('/career-selection'), 100);
    } catch (err) {
      const username = name.trim();
      localStorage.setItem("user", username);
      login(username);
      setTimeout(() => navigate('/career-selection'), 100);
      console.log("Backend unavailable - logged in locally");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <div className="left-content">
        {user ? (
          <div className="logged-in-view">
            <h1>Welcome back, {user}!</h1>
            <p className="subtitle">Your career journey continues here</p>
            <div className="action-buttons">
              <button onClick={() => handleAction('explore')} className="action-btn explore">
                🔍 Explore Careers
              </button>
              <button onClick={() => handleAction('quiz')} className="action-btn quiz">
                🚀 Start Quiz
              </button>
              <button onClick={() => handleAction('games')} className="action-btn games">
                🎮 Play Games
              </button>
              <button onClick={() => navigate('/dashboard')} className="action-btn dashboard">
                📊 Dashboard
              </button>
            </div>
          </div>
        ) : (
          <div className="login-view">
            <div className="brand-header">
              <h1>AI Career Reality Check</h1>
              <p>Discover your true career path in 5 minutes</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              {error && (
                <div className="error-box">
                  {error}
                </div>
              )}

              <input
                type="text"
                placeholder="Enter your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                className="mint-input"
                required
              />

              <button
                type="submit"
                disabled={!name.trim() || loading}
                className="submit-btn"
              >
                {loading ? '🔄 Connecting...' : '🚀 Start My Journey'}
              </button>
            </form>

            <p className="register-link">
              No account? <button onClick={() => handleAction('register')} className="link-btn">Create one</button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

