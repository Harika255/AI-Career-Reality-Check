import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import './App.css';
import Nav from "./components/Nav";
import CareerSelection from "./pages/CareerSelection";
import Home from "./pages/Home";
import Login from "./components/login";
import Quiz from "./components/Quiz";
import Register from "./pages/Register";
import Leaderboard from "./pages/Leaderboard";
import Dashboard from "./pages/Dashboard";
import ProfileDashboard from "./pages/ProfileDashboard";
import LearningResources from "./pages/LearningResources";
import GamificationZone from "./pages/GamificationZone";
import SelfDiscovery from "./pages/SelfDiscovery";
import ExploreCareers from "./pages/ExploreCareers";
import CareerMatch from "./pages/CareerMatch";
import CareerPathSimulator from "./components/games/CareerPathSimulator";
import SkillMatcher from "./components/games/SkillMatcher";
import SpeedCareerQuiz from "./components/games/SpeedCareerQuiz";
import FindYourStrength from "./components/games/FindYourStrength";
import DebugChallenge from "./components/games/DebugChallenge";
import UIDesignChallenge from "./components/games/UIDesignChallenge";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

function AppContent() {
  return (
    <Router>
      <Nav />
      <div style={{ paddingTop: '70px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/career-selection" element={<ProtectedRoute><CareerSelection /></ProtectedRoute>} />
          <Route path="/quiz" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfileDashboard /></ProtectedRoute>} />
          <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
          <Route path="/learning" element={<ProtectedRoute><LearningResources /></ProtectedRoute>} />
          <Route path="/gamification" element={<ProtectedRoute><GamificationZone /></ProtectedRoute>} />
          <Route path="/self-discovery" element={<ProtectedRoute><SelfDiscovery /></ProtectedRoute>} />
          <Route path="/explore-careers" element={<ProtectedRoute><ExploreCareers /></ProtectedRoute>} />
          <Route path="/career-match" element={<ProtectedRoute><CareerMatch /></ProtectedRoute>} />
          <Route path="/games" element={<ProtectedRoute><GamificationZone /></ProtectedRoute>} />
          <Route path="/games/career-path" element={<ProtectedRoute><CareerPathSimulator /></ProtectedRoute>} />
          <Route path="/games/skill-matcher" element={<ProtectedRoute><SkillMatcher /></ProtectedRoute>} />
          <Route path="/games/speed-quiz" element={<ProtectedRoute><SpeedCareerQuiz /></ProtectedRoute>} />
          <Route path="/games/find-strength" element={<ProtectedRoute><FindYourStrength /></ProtectedRoute>} />
          <Route path="/games/debug" element={<ProtectedRoute><DebugChallenge /></ProtectedRoute>} />
          <Route path="/games/ui-design" element={<ProtectedRoute><UIDesignChallenge /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

