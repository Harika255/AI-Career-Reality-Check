import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const ProfileDashboard = () => {
  const { user } = useAuth();
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/results/${user}`)
      .then(res => res.json())
      .then(data => setResults(data))
      .catch(() => setResults([]));
  }, [user]);

  const careerResults = JSON.parse(localStorage.getItem('careerResults') || '[]');
  const actionPlans = JSON.parse(localStorage.getItem('actionPlans') || '[]');
  const lastReflection = localStorage.getItem('lastReflection') || '';
  const lastCareer = careerResults.length > 0 ? careerResults[careerResults.length - 1].career : 'None';
  const lastScore = careerResults.length > 0 ? careerResults[careerResults.length - 1].score : 0;

  const insights = {
    lowScore: lastScore < 8,
    repeatedCareer: careerResults.filter(r => r.career === lastCareer).length > 1,
    hasActionPlan: actionPlans.length > 0,
    hasReflection: lastReflection.length > 10
  };

  const stats = {
    totalQuizzes: results.length,
    avgScore: results.length ? (results.reduce((sum, r) => sum + r.score, 0) / results.length).toFixed(1) : 0,
    topCareer: results.length ? [...results].sort((a,b) => b.score - a.score)[0]?.career || 'None' : 'None'
  };

  return (
    <div style={{
padding: '20px 2rem 2rem',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
      backgroundAttachment: 'fixed'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#064e3b' }}>
          {user}'s Profile
        </h1>
        <p style={{ color: '#1e293b', fontSize: '1.2rem' }}>Your career journey stats</p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            background: '#98FBCB',
            border: '2px solid #7FCFA8',
            borderRadius: '15px',
            padding: '2rem',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📊</div>
            <h3 style={{ color: '#064e3b', marginBottom: '0.5rem' }}>Total Quizzes</h3>
            <h2 style={{ color: '#0f172a', fontSize: '2.5rem' }}>{stats.totalQuizzes}</h2>
          </div>
          <div style={{
            background: '#98FBCB',
            border: '2px solid #7FCFA8',
            borderRadius: '15px',
            padding: '2rem',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⭐</div>
            <h3 style={{ color: '#064e3b', marginBottom: '0.5rem' }}>Avg Score</h3>
            <h2 style={{ color: '#0f172a', fontSize: '2.5rem' }}>{stats.avgScore}%</h2>
          </div>
          <div style={{
            background: '#98FBCB',
            border: '2px solid #7FCFA8',
            borderRadius: '15px',
            padding: '2rem',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🥇</div>
            <h3 style={{ color: '#064e3b', marginBottom: '0.5rem' }}>Best Career</h3>
            <h2 style={{ color: '#0f172a', fontSize: '1.8rem' }}>{stats.topCareer}</h2>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)', borderRadius: '15px', border: '2px solid #7FCFA8', boxShadow: '0 8px 25px rgba(0,0,0,0.1)', padding: '2rem', marginBottom: '3rem' }}>
          <h3 style={{ color: '#064e3b', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Career Insights</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {insights.lowScore && (
              <div style={{ background: '#fff3cd', borderRadius: '10px', padding: '1rem', border: '2px solid #ffc107' }}>
                <p style={{ color: '#856404', margin: 0 }}><strong>Low Score Alert:</strong> Your score was low. This might mean the career does not match your strengths. Consider taking the Self Discovery quiz or exploring other careers.</p>
              </div>
            )}
            {insights.repeatedCareer && (
              <div style={{ background: '#d4edda', borderRadius: '10px', padding: '1rem', border: '2px solid #28a745' }}>
                <p style={{ color: '#155724', margin: 0 }}><strong>Consistent Interest:</strong> You have shown repeated interest in <strong>{lastCareer}</strong>. This is a strong signal — consider building skills in this area.</p>
              </div>
            )}
            {!insights.hasActionPlan && (
              <div style={{ background: '#f8d7da', borderRadius: '10px', padding: '1rem', border: '2px solid #dc3545' }}>
                <p style={{ color: '#721c24', margin: 0 }}><strong>No Action Plan:</strong> You have not saved an action plan yet. Visit <a href="/career-match" style={{ color: '#721c24', fontWeight: 'bold' }}>Career Match</a> to create one.</p>
              </div>
            )}
            {!insights.hasReflection && (
              <div style={{ background: '#cce5ff', borderRadius: '10px', padding: '1rem', border: '2px solid #007bff' }}>
                <p style={{ color: '#004085', margin: 0 }}><strong>Missing Reflection:</strong> Reflection helps you understand yourself better. Take the quiz again and share your thoughts.</p>
              </div>
            )}
            {insights.hasActionPlan && insights.hasReflection && !insights.lowScore && (
              <div style={{ background: '#d4edda', borderRadius: '10px', padding: '1rem', border: '2px solid #28a745' }}>
                <p style={{ color: '#155724', margin: 0 }}><strong>On Track:</strong> Great job! You have an action plan, reflection, and good scores. Keep building your skills!</p>
              </div>
            )}
          </div>
          {lastReflection && (
            <div style={{ marginTop: '1.5rem', background: '#BFFFED', borderRadius: '10px', padding: '1rem', border: '2px solid #7FCFA8' }}>
              <h4 style={{ color: '#064e3b', marginBottom: '0.5rem' }}>Your Last Reflection</h4>
              <p style={{ color: '#1e293b', fontStyle: 'italic', margin: 0 }}>"{lastReflection}"</p>
            </div>
          )}
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.6)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          border: '2px solid #7FCFA8',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
          padding: '2rem'
        }}>
          <h3 style={{ color: '#064e3b', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Recent Results</h3>
          {results.length ? (
            <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
              {results.slice(-5).map((result, index) => (
                <div key={index} style={{
                  padding: '1.5rem',
                  borderRadius: '12px',
                  background: index % 2 === 0 ? '#BFFFED' : '#98FBCB',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px solid #7FCFA8',
                  color: '#0f172a'
                }}>
                  <span style={{ fontWeight: '600' }}>{result.career} - {result.score}/18</span>
                  <span style={{ color: '#1e293b' }}>{new Date(result.timestamp || Date.now()).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#1e293b' }}>No results yet. Take the quiz!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileDashboard;

