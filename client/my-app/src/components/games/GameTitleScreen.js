import React, { useEffect, useState } from 'react';

const GameTitleScreen = ({ title, emoji, onComplete }) => {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 2200);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 2700);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [onComplete]);

  const handleClick = () => {
    setFadeOut(true);
    setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 300);
  };

  if (!visible) return null;

  return (
    <div
      onClick={handleClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 3000,
        cursor: 'pointer',
        opacity: fadeOut ? 0 : 1,
        transform: fadeOut ? 'scale(1.1)' : 'scale(1)',
        transition: 'opacity 0.5s ease, transform 0.5s ease'
      }}
    >
      <div
        style={{
          fontSize: '6rem',
          marginBottom: '1.5rem',
          animation: 'titlePop 0.8s ease-out forwards',
          filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.15))'
        }}
      >
        {emoji}
      </div>
      <h1
        style={{
          fontSize: '3.5rem',
          fontWeight: 'bold',
          color: '#064e3b',
          textAlign: 'center',
          marginBottom: '1rem',
          animation: 'titleSlideUp 0.8s ease-out 0.2s forwards',
          opacity: 0,
          textShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}
      >
        {title}
      </h1>
      <p
        style={{
          fontSize: '1.3rem',
          color: '#1e293b',
          animation: 'titleSlideUp 0.8s ease-out 0.5s forwards',
          opacity: 0
        }}
      >
        Click anywhere or wait to start ▶️
      </p>

      {/* Animated dots */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '2rem' }}>
        {[0, 1, 2].map(i => (
          <div
            key={i}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: '#558B71',
              animation: `dotBounce 1s ease-in-out ${i * 0.2}s infinite`
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes titlePop {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes titleSlideUp {
          0% { transform: translateY(30px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes dotBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default GameTitleScreen;

