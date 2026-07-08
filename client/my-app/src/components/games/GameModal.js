import React from 'react';

const GameModal = ({ title, instructions, timerInfo, scoringRules, onStart, onCancel }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '1rem'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '3px solid #7FCFA8',
        padding: '2.5rem',
        maxWidth: '500px',
        width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        animation: 'fadeIn 0.3s ease'
      }}>
        <h2 style={{ color: '#064e3b', marginBottom: '1.5rem', textAlign: 'center', fontSize: '1.8rem' }}>
          🎮 How to Play
        </h2>
        <h3 style={{ color: '#558B71', marginBottom: '1rem' }}>{title}</h3>

        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ color: '#064e3b', marginBottom: '0.5rem' }}>📋 Instructions:</h4>
          <ul style={{ color: '#0f172a', paddingLeft: '1.5rem' }}>
            {instructions.map((inst, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}>{inst}</li>
            ))}
          </ul>
        </div>

        {timerInfo && (
          <div style={{ marginBottom: '1rem', padding: '0.8rem', background: '#BFFFED', borderRadius: '10px' }}>
            <span style={{ color: '#0f172a', fontWeight: '600' }}>⏱ {timerInfo}</span>
          </div>
        )}

        <div style={{ marginBottom: '2rem', padding: '0.8rem', background: '#98FBCB', borderRadius: '10px' }}>
          <span style={{ color: '#0f172a', fontWeight: '600' }}>🏆 {scoringRules}</span>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button
            onClick={onStart}
            style={{
              padding: '12px 30px',
              background: '#558B71',
              color: '#0f172a',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(85,139,113,0.3)'
            }}
          >
            ▶️ Start Game
          </button>
          <button
            onClick={onCancel}
            style={{
              padding: '12px 30px',
              background: '#ef4444',
              color: '#0f172a',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            ❌ Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameModal;

