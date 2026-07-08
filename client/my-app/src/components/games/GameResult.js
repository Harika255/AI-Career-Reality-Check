import React, { useEffect, useState } from 'react';
import { saveGameResult } from '../../utils/gameStorage';

const GameResult = ({ gameName, score, maxScore, timeTaken, badge, feedback, onPlayAgain, onBack }) => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    saveGameResult(gameName || 'Unknown Game', score, timeTaken);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const percentage = Math.round((score / maxScore) * 100);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
      backgroundAttachment: 'fixed',
      position: 'relative'
    }}>
      {/* Confetti */}
      {showConfetti && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 100 }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              width: '10px',
              height: '10px',
              background: ['#BFFFED', '#98FBCB', '#7FCFA8', '#558B71', '#064e3b'][i % 5],
              left: `${Math.random() * 100}%`,
              top: '-10px',
              borderRadius: '50%',
              animation: `confettiFall ${2 + Math.random() * 2}s linear forwards`,
              animationDelay: `${Math.random() * 2}s`
            }} />
          ))}
        </div>
      )}

      <style>{`
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>

      <div style={{
        maxWidth: '500px',
        width: '100%',
        padding: '3rem',
        background: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '3px solid #7FCFA8',
        boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#064e3b', marginBottom: '1rem', fontSize: '2.5rem' }}>
          🎉 Game Complete!
        </h1>

        <div style={{
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #7FCFA8, #558B71)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '1.5rem auto',
          boxShadow: '0 10px 30px rgba(85,139,113,0.3)'
        }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#0f172a' }}>{percentage}%</div>
            <div style={{ fontSize: '0.9rem', color: '#0f172a' }}>{score}/{maxScore}</div>
          </div>
        </div>

        {badge && (
          <div style={{
            display: 'inline-block',
            padding: '0.8rem 2rem',
            background: 'linear-gradient(135deg, #7FCFA8, #558B71)',
            borderRadius: '25px',
            marginBottom: '1.5rem',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: '#0f172a',
            boxShadow: '0 5px 15px rgba(127,207,168,0.4)'
          }}>
            {badge}
          </div>
        )}

        <p style={{ color: '#1e293b', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
          ⏱ Time: {timeTaken}s
        </p>

        <p style={{ color: '#0f172a', fontSize: '1.2rem', marginBottom: '2rem', fontWeight: '500' }}>
          {feedback}
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button
            onClick={onPlayAgain}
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
            🔄 Play Again
          </button>
          <button
            onClick={onBack}
            style={{
              padding: '12px 30px',
              background: '#98FBCB',
              color: '#0f172a',
              border: '2px solid #7FCFA8',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            🔙 Back to Games
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameResult;

