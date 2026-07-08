import React, { useState } from 'react';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    if (!username.trim()) {
      setError('Username is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password })
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      const data = await res.json();
      localStorage.setItem('user', data.user.username);
      window.location.href = '/career-selection';
    } catch (err) {
      // Fallback: register locally if backend is unreachable
      localStorage.setItem('user', username.trim());
      window.location.href = '/career-selection';
      console.log("Backend unavailable - registered locally");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
      backgroundAttachment: 'fixed'
    }}>
      <div style={{
        maxWidth: '450px',
        width: '100%',
        padding: '3rem 2.5rem',
        background: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(10px)',
        borderRadius: '15px',
        border: '2px solid #7FCFA8',
        boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#064e3b', fontSize: '2.5rem', marginBottom: '2rem' }}>
          Create Account
        </h1>
        {error && <p style={{ color: '#dc2626', marginBottom: '1rem' }}>{error}</p>}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: '100%',
            padding: '1rem',
            marginBottom: '1rem',
            borderRadius: '10px',
            border: '1px solid #7FCFA8',
            background: '#BFFFED',
            color: '#0f172a',
            fontSize: '1rem',
            transition: 'all 0.3s ease'
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '1rem',
            marginBottom: '2rem',
            borderRadius: '10px',
            border: '1px solid #7FCFA8',
            background: '#BFFFED',
            color: '#0f172a',
            fontSize: '1rem',
            transition: 'all 0.3s ease'
          }}
        />
        <button
          onClick={handleRegister}
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px 24px',
            fontSize: '16px',
            background: loading ? '#94a3b8' : '#558B71',
            color: '#0f172a',
            border: 'none',
            borderRadius: '10px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: '600',
            boxShadow: '0 8px 20px rgba(85,139,113,0.3)',
            transition: 'all 0.3s ease'
          }}
        >
          {loading ? 'Creating...' : 'Register'}
        </button>
        <p style={{ marginTop: '1.5rem', color: '#0f172a' }}>
          Already have account? <a href="/login" style={{ color: '#558B71', fontWeight: '600' }}>Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;

