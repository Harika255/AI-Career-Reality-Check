import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

const DUMMY_DATA = [
  { username: "Nishu", score: 16, career: "Software Developer 💻", type: "quiz", gameName: "", timestamp: new Date().toISOString(), attempts: 5, avgScore: 14, bestScore: 16 },
  { username: "Rahul", score: 14, career: "Data Analyst 📊", type: "quiz", gameName: "", timestamp: new Date(Date.now() - 86400000).toISOString(), attempts: 4, avgScore: 12, bestScore: 14 },
  { username: "Sneha", score: 12, career: "UI/UX Designer 🎨", type: "quiz", gameName: "", timestamp: new Date(Date.now() - 172800000).toISOString(), attempts: 3, avgScore: 10, bestScore: 12 },
  { username: "Amit", score: 180, career: "", type: "game", gameName: "Speed Career Quiz", timestamp: new Date().toISOString(), attempts: 8, avgScore: 160, bestScore: 180 },
  { username: "Priya", score: 150, career: "", type: "game", gameName: "Debug Challenge", timestamp: new Date(Date.now() - 432000000).toISOString(), attempts: 6, avgScore: 130, bestScore: 150 },
  { username: "Vikram", score: 10, career: "Creative Fields 🎨", type: "quiz", gameName: "", timestamp: new Date(Date.now() - 604800000).toISOString(), attempts: 2, avgScore: 9, bestScore: 10 },
];

const getBadge = (score, type) => {
  const max = type === 'quiz' ? 18 : 220;
  const pct = (score / max) * 100;
  if (pct >= 90) return '🥇 Top Performer';
  if (pct >= 80) return '💻 Developer Mind';
  if (pct >= 70) return '🧠 Logical Thinker';
  if (pct >= 60) return '🎨 Creative Mind';
  if (pct >= 50) return '⚡ Fast Thinker';
  return '🌱 Rising Star';
};

const getMedal = (rank) => {
  if (rank === 1) return '🥇';
  if (rank === 2) return '🥈';
  if (rank === 3) return '🥉';
  return `#${rank}`;
};

const getTop3Style = (rank) => {
  if (rank === 1) return { border: '3px solid #FFD700', boxShadow: '0 0 30px rgba(255,215,0,0.4), 0 8px 25px rgba(0,0,0,0.15)', transform: 'scale(1.03)' };
  if (rank === 2) return { border: '3px solid #C0C0C0', boxShadow: '0 0 25px rgba(192,192,192,0.35), 0 8px 25px rgba(0,0,0,0.12)', transform: 'scale(1.02)' };
  if (rank === 3) return { border: '3px solid #CD7F32', boxShadow: '0 0 20px rgba(205,127,50,0.3), 0 8px 25px rgba(0,0,0,0.1)', transform: 'scale(1.01)' };
  return {};
};

const isWithinDays = (timestamp, days) => {
  if (!timestamp) return true;
  const date = new Date(timestamp);
  const now = new Date();
  const diff = (now - date) / (1000 * 60 * 60 * 24);
  return diff <= days;
};

const Leaderboard = () => {
  const [quizData, setQuizData] = useState([]);
  const [gameData, setGameData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' | 'quiz' | 'game'
  const [timeFilter, setTimeFilter] = useState('all'); // 'all' | 'weekly' | 'monthly'
  const currentUser = localStorage.getItem('user') || 'Guest';

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [quizRes, gameRes] = await Promise.all([
        fetch('http://localhost:5000/leaderboard').catch(() => null),
        fetch('http://localhost:5000/game-results').catch(() => null)
      ]);

      let quizItems = [];
      let gameItems = [];

      if (quizRes && quizRes.ok) {
        const raw = await quizRes.json();
        // Aggregate quiz results by user: best score + career
        const userMap = {};
        raw.forEach(r => {
          if (!userMap[r.username]) {
            userMap[r.username] = { username: r.username, score: r.score, career: r.career, timestamp: r.timestamp, attempts: 1, totalScore: r.score, bestScore: r.score };
          } else {
            userMap[r.username].attempts++;
            userMap[r.username].totalScore += r.score;
            if (r.score > userMap[r.username].bestScore) {
              userMap[r.username].bestScore = r.score;
              userMap[r.username].career = r.career;
              userMap[r.username].timestamp = r.timestamp;
            }
          }
        });
        quizItems = Object.values(userMap).map(u => ({
          username: u.username,
          score: u.bestScore,
          career: u.career || 'Unknown',
          timestamp: u.timestamp,
          attempts: u.attempts,
          avgScore: Math.round(u.totalScore / u.attempts),
          bestScore: u.bestScore,
          type: 'quiz',
          gameName: ''
        }));
      }

      if (gameRes && gameRes.ok) {
        const raw = await gameRes.json();
        // Aggregate game results by user: total score across all games
        const userMap = {};
        raw.forEach(r => {
          if (!userMap[r.username]) {
            userMap[r.username] = { username: r.username, totalScore: r.score, timestamp: r.timestamp, attempts: 1, bestScore: r.score, games: [r.gameName] };
          } else {
            userMap[r.username].attempts++;
            userMap[r.username].totalScore += r.score;
            userMap[r.username].games.push(r.gameName);
            if (r.score > userMap[r.username].bestScore) {
              userMap[r.username].bestScore = r.score;
              userMap[r.username].timestamp = r.timestamp;
            }
          }
        });
        gameItems = Object.values(userMap).map(u => ({
          username: u.username,
          score: u.totalScore,
          career: '',
          timestamp: u.timestamp,
          attempts: u.attempts,
          avgScore: Math.round(u.totalScore / u.attempts),
          bestScore: u.bestScore,
          type: 'game',
          gameName: u.games.length > 1 ? `${u.games[0]} +${u.games.length - 1}` : u.games[0]
        }));
      }

      // If no data from backend, use dummy data
      if (quizItems.length === 0 && gameItems.length === 0) {
        setQuizData(DUMMY_DATA.filter(d => d.type === 'quiz'));
        setGameData(DUMMY_DATA.filter(d => d.type === 'game'));
      } else {
        setQuizData(quizItems);
        setGameData(gameItems);
      }
    } catch {
      setQuizData(DUMMY_DATA.filter(d => d.type === 'quiz'));
      setGameData(DUMMY_DATA.filter(d => d.type === 'game'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Filter by time
  const filterByTime = (items) => {
    if (timeFilter === 'all') return items;
    if (timeFilter === 'weekly') return items.filter(i => isWithinDays(i.timestamp, 7));
    if (timeFilter === 'monthly') return items.filter(i => isWithinDays(i.timestamp, 30));
    return items;
  };

  // Apply category + time filters
  let displayData = [];
  if (categoryFilter === 'all') {
    displayData = [...filterByTime(quizData), ...filterByTime(gameData)];
  } else if (categoryFilter === 'quiz') {
    displayData = filterByTime(quizData);
  } else {
    displayData = filterByTime(gameData);
  }

  // Sort by score descending
  displayData = displayData.sort((a, b) => b.score - a.score);

  const isEmpty = displayData.length === 0;

  return (
    <div style={{
      padding: '20px 2rem 2rem',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
      backgroundAttachment: 'fixed'
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem', color: '#064e3b', fontWeight: 'bold' }}>
          🏆 Global Leaderboard
        </h1>
        <p style={{ color: '#1e293b', fontSize: '1.2rem' }}>
          Compete with the best. Climb the ranks. Earn badges.
        </p>
      </div>

      {/* Filters */}
      <div style={{ maxWidth: '1000px', margin: '0 auto 2rem' }}>
        {/* Category Filter */}
        <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {[
            { key: 'all', label: '🌐 All' },
            { key: 'quiz', label: '📝 Quiz Scores' },
            { key: 'game', label: '🎮 Game Scores' }
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setCategoryFilter(f.key)}
              style={{
                padding: '10px 24px',
                borderRadius: '25px',
                border: '2px solid',
                borderColor: categoryFilter === f.key ? '#558B71' : '#7FCFA8',
                background: categoryFilter === f.key ? '#558B71' : 'rgba(255,255,255,0.6)',
                color: categoryFilter === f.key ? '#0f172a' : '#0f172a',
                fontWeight: categoryFilter === f.key ? 'bold' : '500',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: categoryFilter === f.key ? '0 4px 15px rgba(85,139,113,0.3)' : 'none'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Time Filter */}
        <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { key: 'weekly', label: '🔥 Weekly' },
            { key: 'monthly', label: '📅 Monthly' },
            { key: 'all', label: '🏆 All Time' }
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setTimeFilter(f.key)}
              style={{
                padding: '8px 20px',
                borderRadius: '20px',
                border: '2px solid',
                borderColor: timeFilter === f.key ? '#7FCFA8' : 'rgba(127,207,168,0.5)',
                background: timeFilter === f.key ? '#7FCFA8' : 'rgba(255,255,255,0.4)',
                color: '#0f172a',
                fontWeight: timeFilter === f.key ? 'bold' : '500',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid rgba(255,255,255,0.3)',
            borderTop: '4px solid #558B71',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }} />
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          <p style={{ color: '#0f172a', fontSize: '1.1rem' }}>Loading leaderboard...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && isEmpty && (
        <div style={{
          maxWidth: '500px',
          margin: '3rem auto',
          padding: '3rem',
          background: 'rgba(255,255,255,0.7)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          border: '2px solid #7FCFA8',
          textAlign: 'center',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>😶</div>
          <h2 style={{ color: '#064e3b', marginBottom: '0.5rem' }}>No players yet</h2>
          <p style={{ color: '#1e293b', marginBottom: '2rem' }}>
            Be the first to take the quiz and top the leaderboard!
          </p>
          <Link to="/quiz">
            <button style={{
              padding: '14px 36px',
              background: '#558B71',
              color: '#0f172a',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(85,139,113,0.3)'
            }}>
              ▶️ Start Quiz
            </button>
          </Link>
        </div>
      )}

      {/* Leaderboard Cards */}
      {!loading && !isEmpty && (
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          display: 'grid',
          gap: '1.2rem'
        }}>
          {displayData.map((item, index) => {
            const rank = index + 1;
            const isTop3 = rank <= 3;
            const isCurrentUser = item.username === currentUser;
            const medal = getMedal(rank);
            const badge = getBadge(item.score, item.type);
            const topStyle = getTop3Style(rank);

            return (
              <div
                key={`${item.username}-${index}`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: isTop3 ? '80px 1fr auto' : '60px 1fr auto',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: isTop3 ? '1.5rem 1.8rem' : '1.2rem 1.5rem',
                  background: isCurrentUser ? 'rgba(191,255,237,0.85)' : 'rgba(255,255,255,0.6)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '16px',
                  border: isCurrentUser ? '3px solid #558B71' : '2px solid #7FCFA8',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                  ...topStyle
                }}
                onMouseEnter={(e) => {
                  if (!isTop3) {
                    e.currentTarget.style.transform = 'scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 12px 35px rgba(85,139,113,0.2)';
                    e.currentTarget.style.borderColor = '#558B71';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isTop3) {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.08)';
                    e.currentTarget.style.borderColor = '#7FCFA8';
                  }
                }}
              >
                {/* Rank / Medal */}
                <div style={{
                  fontSize: isTop3 ? '2.2rem' : '1.5rem',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  color: '#0f172a'
                }}>
                  {medal}
                </div>

                {/* User Info */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                    <span style={{
                      fontSize: isTop3 ? '1.4rem' : '1.2rem',
                      fontWeight: 'bold',
                      color: '#064e3b'
                    }}>
                      {item.username}
                    </span>
                    {isCurrentUser && (
                      <span style={{
                        padding: '2px 10px',
                        background: '#558B71',
                        color: '#0f172a',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: 'bold'
                      }}>
                        YOU
                      </span>
                    )}
                    <span style={{
                      padding: '3px 12px',
                      background: 'linear-gradient(135deg, #BFFFED, #98FBCB)',
                      borderRadius: '15px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      color: '#0f172a',
                      border: '1px solid #7FCFA8'
                    }}>
                      {badge}
                    </span>
                  </div>

                  {/* Stats Row */}
                  <div style={{
                    display: 'flex',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    fontSize: '0.9rem',
                    color: '#1e293b'
                  }}>
                    <span style={{ fontWeight: '600' }}>
                      ⭐ Score: <span style={{ color: '#558B71' }}>{item.score}</span>
                    </span>
                    <span>🎯 Attempts: {item.attempts}</span>
                    <span>📊 Avg: {item.avgScore}</span>
                    <span>🏅 Best: {item.bestScore}</span>
                    {item.career && (
                      <span style={{ color: '#558B71', fontWeight: '500' }}>{item.career}</span>
                    )}
                    {item.gameName && (
                      <span style={{ color: '#7FCFA8', fontWeight: '500' }}>🎮 {item.gameName}</span>
                    )}
                  </div>
                </div>

                {/* Score Circle */}
                <div style={{
                  width: isTop3 ? '65px' : '55px',
                  height: isTop3 ? '65px' : '55px',
                  borderRadius: '50%',
                  background: isTop3 ? 'linear-gradient(135deg, #FFD700, #FFA500)' : 'linear-gradient(135deg, #7FCFA8, #558B71)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: isTop3 ? '1.1rem' : '0.95rem',
                  color: '#0f172a',
                  boxShadow: isTop3 ? '0 0 20px rgba(255,215,0,0.4)' : '0 4px 10px rgba(0,0,0,0.1)',
                  flexShrink: 0
                }}>
                  {item.score}
                </div>
              </div>
            );
          })}
        </div>
      )}


    </div>
  );
};

export default Leaderboard;

