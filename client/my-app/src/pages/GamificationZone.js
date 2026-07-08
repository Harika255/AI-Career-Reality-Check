import React from 'react';
import { Link } from 'react-router-dom';

const games = [
  {
    id: 'career-path',
    title: 'Career Path Simulator',
    icon: '🛤️',
    desc: 'Navigate real-life scenarios to discover your ideal career path.',
    color: '#558B71'
  },
  {
    id: 'skill-matcher',
    title: 'Skill Matcher',
    icon: '🧩',
    desc: 'Match skills to careers. How well do you know the industry?',
    color: '#7FCFA8'
  },
  {
    id: 'speed-quiz',
    title: 'Speed Career Quiz',
    icon: '⚡',
    desc: 'Race against the clock! Answer fast, score big.',
    color: '#558B71'
  },
  {
    id: 'find-strength',
    title: 'Find Your Strength',
    icon: '💪',
    desc: 'Discover your natural strengths with a personalized graph.',
    color: '#7FCFA8'
  },
  {
    id: 'debug',
    title: 'Debug Challenge',
    icon: '🐛',
    desc: 'Find and fix bugs in code snippets. Test your dev skills!',
    color: '#558B71'
  },
  {
    id: 'ui-design',
    title: 'UI Design Challenge',
    icon: '🎨',
    desc: 'Pick the better UX design. Learn why with instant feedback.',
    color: '#7FCFA8'
  }
];

const GamificationZone = () => {
  return (
    <div style={{
padding: '20px 2rem 2rem',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
      backgroundAttachment: 'fixed'
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{
          fontSize: '3rem',
          marginBottom: '1rem',
          color: '#064e3b',
          fontWeight: 'bold'
        }}>
          🎮 Gamification Zone
        </h1>
        <p style={{ color: '#1e293b', fontSize: '1.3rem', maxWidth: '600px', margin: '0 auto' }}>
          Play career-based games, earn badges, and discover your strengths!
        </p>
      </div>

      {/* Stats Bar */}
      <div style={{
        maxWidth: '900px',
        margin: '0 auto 3rem',
        display: 'flex',
        gap: '1.5rem',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        {[
          { label: 'Games', value: '6', icon: '🎮' },
          { label: 'Badges', value: '5', icon: '🏅' },
          { label: 'Max Points', value: '480', icon: '⭐' }
        ].map((stat, i) => (
          <div key={i} style={{
            background: 'rgba(255,255,255,0.6)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            border: '2px solid #7FCFA8',
            padding: '1.2rem 2rem',
            textAlign: 'center',
            minWidth: '140px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.08)'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.3rem' }}>{stat.icon}</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#0f172a' }}>{stat.value}</div>
            <div style={{ color: '#1e293b', fontSize: '0.95rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Game Cards Grid */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2rem'
      }}>
        {games.map((game, index) => (
          <div
            key={index}
            style={{
              background: '#98FBCB',
              border: '2px solid #7FCFA8',
              borderRadius: '20px',
              padding: '2rem',
              textAlign: 'center',
              color: '#0f172a',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease',
              cursor: 'default',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.borderColor = '#558B71';
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(85,139,113,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.borderColor = '#7FCFA8';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
            }}
          >
            <div style={{
              fontSize: '4rem',
              marginBottom: '1rem',
              filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.1))'
            }}>
              {game.icon}
            </div>
            <h2 style={{
              fontSize: '1.6rem',
              fontWeight: 'bold',
              marginBottom: '0.8rem',
              color: '#064e3b'
            }}>
              {game.title}
            </h2>
            <p style={{
              color: '#1e293b',
              fontSize: '1rem',
              lineHeight: 1.5,
              marginBottom: '1.5rem',
              minHeight: '48px'
            }}>
              {game.desc}
            </p>
            <Link
              to={`/games/${game.id}`}
              style={{ textDecoration: 'none' }}
            >
              <button style={{
                padding: '12px 30px',
                background: '#558B71',
                color: '#0f172a',
                border: 'none',
                borderRadius: '12px',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(85,139,113,0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#3f6f59';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#558B71';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              >
                ▶️ Play Now
              </button>
            </Link>

            {/* Decorative circle */}
            <div style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              width: '40px',
              height: '40px',
              background: 'rgba(191,255,237,0.5)',
              borderRadius: '50%',
              border: '2px solid #7FCFA8'
            }} />
          </div>
        ))}
      </div>

      {/* Badges Section */}
      <div style={{
        maxWidth: '800px',
        margin: '3rem auto 0',
        background: 'rgba(255,255,255,0.6)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '2px solid #7FCFA8',
        padding: '2rem',
        textAlign: 'center',
        boxShadow: '0 8px 25px rgba(0,0,0,0.08)'
      }}>
        <h3 style={{ color: '#064e3b', marginBottom: '1.5rem', fontSize: '1.5rem' }}>
          🏆 Earn These Badges
        </h3>
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          {[
            { name: '🧠 Logical Thinker', desc: 'Score high in logic games' },
            { name: '💻 Developer Mind', desc: 'Ace the debug challenge' },
            { name: '🎨 Creative Mind', desc: 'Master the design game' },
            { name: '⚡ Fast Thinker', desc: 'Beat the speed quiz' },
            { name: '🥇 Top Performer', desc: 'Score 80%+ in any game' }
          ].map((badge, i) => (
            <div key={i} style={{
              padding: '0.8rem 1.2rem',
              background: 'linear-gradient(135deg, #BFFFED, #98FBCB)',
              borderRadius: '20px',
              border: '2px solid #7FCFA8',
              color: '#0f172a',
              fontWeight: 'bold',
              fontSize: '0.9rem',
              boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
            }}>
              {badge.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GamificationZone;

