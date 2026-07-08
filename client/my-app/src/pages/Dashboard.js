import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const user = localStorage.getItem('user') || 'Guest';
  const navigate = useNavigate();
  const lastResult = JSON.parse(localStorage.getItem('careerResults') || '[]');
  const lastCareer = lastResult.length > 0 ? lastResult[lastResult.length - 1].career : null;

  const cards = [
    {
      title: 'Self Discovery',
      icon: '🔍',
      path: '/self-discovery',
      desc: 'Understand your strengths & personality'
    },
    {
      title: 'Games Zone',
      icon: '🎮',
      path: '/games',
      desc: 'Play 6 career-based games'
    },
    {
      title: 'Profile Dashboard',
      icon: '👤',
      path: '/profile',
      desc: 'View your stats & badges'
    },
    {
      title: 'Leaderboard',
      icon: '🏆',
      path: '/leaderboard',
      desc: 'See top performers'
    },
    {
      title: 'Learning Resources',
      icon: '📚',
      path: '/learning',
      desc: 'Free courses & tutorials'
    },
  ];

  return (
    <div style={{
      padding: '20px 2rem 2rem',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
      backgroundAttachment: 'fixed'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{
          fontSize: '3.5rem',
          marginBottom: '1rem',
          color: '#064e3b',
          fontWeight: 'bold'
        }}>
          Welcome back, {user}!
        </h1>
        <p style={{ fontSize: '1.4rem', color: '#1e293b' }}>Choose your next adventure</p>
        {lastCareer && (
          <div style={{ background: '#fff3cd', borderRadius: '12px', padding: '1rem 1.5rem', border: '2px solid #ffc107', marginTop: '1rem', display: 'inline-block' }}>
            <p style={{ color: '#856404', margin: 0 }}>Last Result: <strong>{lastCareer}</strong> — <a href="/career-match" style={{ color: '#856404', fontWeight: 'bold' }}>View Career Match</a></p>
          </div>
        )}
        <div style={{ maxWidth: '700px', margin: '1.5rem auto 0', background: '#f8d7da', borderRadius: '12px', padding: '1rem 1.5rem', border: '2px solid #dc3545' }}>
          <p style={{ color: '#721c24', margin: 0, fontSize: '1rem' }}>
            <strong>Important:</strong> High salary does not guarantee success. Many people burn out in high-paying jobs they dislike. Choose a career that matches your interests and skills, not just salary.
          </p>
        </div>
      </div>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2.5rem'
      }}>
        {cards.map((card, index) => (
          <Link
            key={index}
            to={card.path}
            style={{ textDecoration: 'none' }}
          >
            <div style={{
              padding: '2.5rem',
              textAlign: 'center',
              minHeight: '280px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '15px',
              background: '#98FBCB',
              border: '2px solid #7FCFA8',
              color: '#0f172a',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.borderColor = '#558B71';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.borderColor = '#7FCFA8';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
            }}
            >
              <div style={{
                fontSize: '5rem',
                marginBottom: '1.5rem'
              }}>
                {card.icon}
              </div>
              <h2 style={{
                fontSize: '2.2rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                color: '#064e3b'
              }}>
                {card.title}
              </h2>
              <p style={{
                fontSize: '1.3rem',
                color: '#1e293b',
                lineHeight: 1.5,
                maxWidth: '280px'
              }}>
                {card.desc}
              </p>
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '60px',
                height: '60px',
                background: 'rgba(191,255,237,0.6)',
                borderRadius: '50%',
                backdropFilter: 'blur(10px)',
                border: '2px solid #7FCFA8'
              }}></div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;

