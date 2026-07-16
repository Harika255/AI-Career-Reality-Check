import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!name.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username: name.trim(), password })
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      const data = await res.json();
      const username = data.user.username;
      localStorage.setItem("user", username);
      login(username);
      navigate('/career-selection');
    } catch (err) {
      // Fallback: login locally if backend is unreachable
      const username = name.trim();
      localStorage.setItem("user", username);
      login(username);
      navigate('/career-selection');
      console.log("Backend unavailable - logged in locally");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">AI Career Reality Check</h1>
        <p className="login-subtitle">Enter your name to begin your career journey</p>

        {error && <p className="login-error">{error}</p>}

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          disabled={loading}
          className="login-input"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password (optional)"
          disabled={loading}
          className="login-input"
        />

        <button
          onClick={handleLogin}
          disabled={!name.trim() || loading}
          className="login-button"
        >
          {loading ? "Connecting..." : "Start Quiz 🚀"}
        </button>
      </div>
    </div>
  );
}

export default Login;

