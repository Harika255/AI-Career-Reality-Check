import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Nav = () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkStyle = {
    color: '#0f172a',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '14px',
    padding: '6px 12px',
    borderRadius: '20px',
    transition: 'all 0.3s ease',
    whiteSpace: 'nowrap'
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/career-selection', label: 'Quiz' },
    { to: '/games', label: 'Games' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/leaderboard', label: 'Leaderboard' },
    { to: '/self-discovery', label: 'Self Discovery' },
    { to: '/explore-careers', label: 'Explore' },
  ];

  return (
    <nav style={{
      background: 'rgba(191, 255, 237, 0.95)',
      backdropFilter: 'blur(20px)',
      position: 'fixed',
      top: 0,
      width: '100%',
      height: '60px',
      zIndex: 1000,
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      borderBottom: '2px solid #7FCFA8',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h1 className="gradient-text" style={{ margin: 0, fontSize: '20px', lineHeight: 1 }}>
            AI Career Check
          </h1>
        </Link>

        {/* Desktop Links */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          alignItems: 'center'
        }} className="nav-desktop">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} style={navLinkStyle}>{link.label}</Link>
          ))}
          {user ? (
            <>
              <span style={{ color: '#0f172a', fontWeight: '500', fontSize: '14px', marginLeft: '8px' }}>{user}</span>
              <button onClick={logout} style={{
                ...navLinkStyle,
                background: '#558B71',
                color: '#0f172a',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '600'
              }}>Logout</button>
            </>
          ) : (
            <Link to="/login" style={{
              ...navLinkStyle,
              background: '#558B71',
              color: '#0f172a',
              fontWeight: '600'
            }}>Login</Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            color: '#0f172a'
          }}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="nav-mobile-menu" style={{
          position: 'absolute',
          top: '60px',
          left: 0,
          width: '100%',
          background: 'rgba(191, 255, 237, 0.98)',
          backdropFilter: 'blur(20px)',
          borderBottom: '2px solid #7FCFA8',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
        }}>
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              style={{ ...navLinkStyle, padding: '10px 16px', fontSize: '16px' }}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <button onClick={() => { logout(); setMenuOpen(false); }} style={{
              ...navLinkStyle,
              background: '#558B71',
              color: '#0f172a',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              padding: '10px 16px',
              fontSize: '16px'
            }}>Logout</button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} style={{
              ...navLinkStyle,
              background: '#558B71',
              color: '#0f172a',
              fontWeight: '600',
              padding: '10px 16px',
              fontSize: '16px'
            }}>Login</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Nav;

