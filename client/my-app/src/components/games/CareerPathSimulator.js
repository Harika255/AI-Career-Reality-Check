import React, { useState } from 'react';
import GameTitleScreen from './GameTitleScreen';
import GameModal from './GameModal';
import GameResult from './GameResult';

const scenarios = [
  { question: "A team member is stuck on a bug for hours. What do you do?", options: [{ text: "Jump in and debug the code yourself", category: "developer" }, { text: "Analyze data to find patterns in the bug", category: "analyst" }, { text: "Redesign the UI to avoid the issue", category: "designer" }, { text: "Delegate tasks and coordinate the team", category: "manager" }] },
  { question: "Your project deadline is moved up by a week. How do you respond?", options: [{ text: "Write scripts to automate repetitive tasks", category: "developer" }, { text: "Create a risk analysis spreadsheet", category: "analyst" }, { text: "Simplify the design to speed up development", category: "designer" }, { text: "Reorganize team priorities and schedule", category: "manager" }] },
  { question: "A client wants a new feature. What's your first step?", options: [{ text: "Prototype it quickly in code", category: "developer" }, { text: "Research user data and requirements", category: "analyst" }, { text: "Sketch wireframes and mockups", category: "designer" }, { text: "Schedule a stakeholder meeting", category: "manager" }] },
  { question: "You find an inefficient process at work. What do you do?", options: [{ text: "Build a tool to automate it", category: "developer" }, { text: "Measure the impact and present findings", category: "analyst" }, { text: "Redesign the workflow visually", category: "designer" }, { text: "Propose changes to leadership", category: "manager" }] },
  { question: "Your app crashes in production. What's your approach?", options: [{ text: "Dive into logs and fix the code", category: "developer" }, { text: "Analyze crash reports for patterns", category: "analyst" }, { text: "Create a user-friendly error page", category: "designer" }, { text: "Communicate with users and team", category: "manager" }] },
  { question: "A new junior developer joins your team. How do you help them?", options: [{ text: "Pair program and review their code", category: "developer" }, { text: "Share documentation and metrics about the codebase", category: "analyst" }, { text: "Create an onboarding guide with visuals", category: "designer" }, { text: "Assign a mentor and set 30-day goals", category: "manager" }] },
  { question: "The product needs a performance boost. What's your move?", options: [{ text: "Refactor critical code paths and optimize algorithms", category: "developer" }, { text: "Profile bottlenecks and create a performance report", category: "analyst" }, { text: "Redesign the UI to reduce render complexity", category: "designer" }, { text: "Prioritize performance tasks in the sprint backlog", category: "manager" }] },
  { question: "User feedback says the app is confusing. How do you respond?", options: [{ text: "Add tooltips and inline help to complex features", category: "developer" }, { text: "Survey users and analyze confusion points", category: "analyst" }, { text: "Redesign the navigation and simplify flows", category: "designer" }, { text: "Organize a user testing session with the team", category: "manager" }] },
  { question: "A competitor launches a similar product. What do you do?", options: [{ text: "Build a quick MVP to test competing features", category: "developer" }, { text: "Analyze their product against yours with a feature matrix", category: "analyst" }, { text: "Study their UX and identify gaps to improve", category: "designer" }, { text: "Form a strategy team and set response deadlines", category: "manager" }] },
  { question: "You need to present quarterly results to executives. How do you prepare?", options: [{ text: "Build a live dashboard with real-time data", category: "developer" }, { text: "Create detailed charts and trend analysis", category: "analyst" }, { text: "Design a clean, visual slide deck", category: "designer" }, { text: "Structure the narrative and key talking points", category: "manager" }] },
  { question: "A critical API your app depends on is deprecated. What now?", options: [{ text: "Migrate the integration to the new API version", category: "developer" }, { text: "Assess impact scope and document migration risks", category: "analyst" }, { text: "Design fallback UI states for API failures", category: "designer" }, { text: "Negotiate timeline with the API provider and stakeholders", category: "manager" }] },
  { question: "The team disagrees on which tech stack to use. You:", options: [{ text: "Build prototypes in each stack to compare", category: "developer" }, { text: "Create a weighted comparison matrix (speed, cost, community)", category: "analyst" }, { text: "Evaluate which stack has better documentation and dev experience", category: "designer" }, { text: "Facilitate a decision meeting with pros/cons list", category: "manager" }] },
  { question: "A key feature is delayed. The client is upset. You:", options: [{ text: "Work overtime to finish the critical parts yourself", category: "developer" }, { text: "Analyze the delay causes and present a revised timeline", category: "analyst" }, { text: "Prepare mockups to show progress while waiting", category: "designer" }, { text: "Set up a call to manage expectations and negotiate scope", category: "manager" }] },
  { question: "You notice recurring errors in the error tracking tool. You:", options: [{ text: "Fix the root cause in the codebase", category: "developer" }, { text: "Categorize errors and calculate impact on users", category: "analyst" }, { text: "Design a better error recovery flow for users", category: "designer" }, { text: "Create a bug triage process for the team", category: "manager" }] },
  { question: "The company wants to expand to mobile. You're asked to lead. You:", options: [{ text: "Set up a React Native / Flutter project scaffold", category: "developer" }, { text: "Research market data and user behavior on mobile", category: "analyst" }, { text: "Design the mobile-first UI/UX from scratch", category: "designer" }, { text: "Define the roadmap, budget, and hiring plan", category: "manager" }] },
  { question: "Users abandon the checkout flow at 60%. Your approach?", options: [{ text: "Optimize API calls and reduce page load time", category: "developer" }, { text: "Build a funnel analysis to find the exact drop-off point", category: "analyst" }, { text: "Redesign the checkout into fewer, clearer steps", category: "designer" }, { text: "Run A/B tests and coordinate the experiment plan", category: "manager" }] },
  { question: "A security vulnerability is reported. What's first?", options: [{ text: "Patch the code and deploy the fix immediately", category: "developer" }, { text: "Assess severity and document affected user segments", category: "analyst" }, { text: "Design a clear security notice for affected users", category: "designer" }, { text: "Assemble a response team and communicate to stakeholders", category: "manager" }] },
  { question: "You have budget for one hire. What role do you prioritize?", options: [{ text: "Senior developer to reduce tech debt", category: "developer" }, { text: "Data analyst to improve decision-making", category: "analyst" }, { text: "UX designer to improve user retention", category: "designer" }, { text: "Project manager to improve delivery speed", category: "manager" }] },
  { question: "A feature request comes from the CEO directly. You:", options: [{ text: "Build a quick proof-of-concept over the weekend", category: "developer" }, { text: "Gather data to validate if it aligns with user needs", category: "analyst" }, { text: "Sketch how it fits into the existing user journey", category: "designer" }, { text: "Scope it and discuss impact on current priorities", category: "manager" }] },
  { question: "The team morale is low after a failed launch. You:", options: [{ text: "Organize a hackathon to rebuild excitement", category: "developer" }, { text: "Analyze what went wrong and share learnings objectively", category: "analyst" }, { text: "Redesign the team's workspace and rituals for positivity", category: "designer" }, { text: "Hold a retrospective and celebrate small wins", category: "manager" }] },
  { question: "A new regulation requires data privacy compliance. You:", options: [{ text: "Implement encryption, consent flows, and data deletion APIs", category: "developer" }, { text: "Audit data usage and map compliance gaps", category: "analyst" }, { text: "Design transparent privacy settings for users", category: "designer" }, { text: "Create a compliance roadmap and assign owners", category: "manager" }] },
  { question: "You're asked to reduce cloud infrastructure costs. You:", options: [{ text: "Optimize queries, caching, and serverless configs", category: "developer" }, { text: "Analyze usage patterns and identify waste", category: "analyst" }, { text: "Simplify features that drive heavy compute", category: "designer" }, { text: "Set budgets and review spending monthly with the team", category: "manager" }] }
];

const CareerPathSimulator = () => {
  const [phase, setPhase] = useState('title'); // 'title' | 'modal' | 'playing' | 'result'
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState({ developer: 0, analyst: 0, designer: 0, manager: 0 });
  const [showResult, setShowResult] = useState(false);
  const [startTime] = useState(Date.now());

  const handleAnswer = (category) => {
    const newScores = { ...scores, [category]: scores[category] + 1 };
    setScores(newScores);
    if (currentQ < scenarios.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
      setPhase('result');
    }
  };

  const getResult = () => {
    const max = Math.max(...Object.values(scores));
    const career = Object.keys(scores).find(k => scores[k] === max);
    const map = {
      developer: { name: 'Software Developer 💻', badge: '💻 Developer Mind' },
      analyst: { name: 'Data Analyst 📊', badge: '🧠 Logical Thinker' },
      designer: { name: 'UI/UX Designer 🎨', badge: '🎨 Creative Mind' },
      manager: { name: 'Product Manager 📋', badge: '📋 Leader' }
    };
    return map[career];
  };

  const reset = () => {
    setCurrentQ(0);
    setScores({ developer: 0, analyst: 0, designer: 0, manager: 0 });
    setShowResult(false);
    setPhase('title');
  };

  if (phase === 'title') {
    return <GameTitleScreen title="Career Path Simulator" emoji="🛤️" onComplete={() => setPhase('modal')} />;
  }

  if (phase === 'modal') {
    return (
      <GameModal
        title="Career Path Simulator"
        instructions={[
          "Read each real-life scenario carefully.",
          "Choose the option that matches your natural instinct.",
          "Your choices determine your ideal career path."
        ]}
        timerInfo="No time limit — think carefully!"
        scoringRules="Each choice adds to a career category. Highest score reveals your path!"
        onStart={() => setPhase('playing')}
        onCancel={() => window.location.href = '/games'}
      />
    );
  }

  if (phase === 'result') {
    const result = getResult();
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    const maxScore = scenarios.length;
    const score = Math.max(...Object.values(scores));
    return (
      <GameResult
        gameName="Career Path Simulator"
        score={score}
        maxScore={maxScore}
        timeTaken={timeTaken}
        badge={result.badge}
        feedback={`Your ideal career path: ${result.name}`}
        onPlayAgain={reset}
        onBack={() => window.location.href = '/games'}
      />
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      padding: '20px 2rem 2rem',
      background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
      backgroundAttachment: 'fixed'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Progress */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ height: '10px', background: 'rgba(255,255,255,0.5)', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{
              width: `${((currentQ + 1) / scenarios.length) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #558B71, #7FCFA8)',
              borderRadius: '10px',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <p style={{ textAlign: 'center', marginTop: '0.5rem', color: '#0f172a' }}>
            Scenario {currentQ + 1} of {scenarios.length}
          </p>
        </div>

        {/* Question */}
        <div style={{
          background: 'rgba(255,255,255,0.7)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          border: '2px solid #7FCFA8',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#064e3b', fontSize: '1.5rem', textAlign: 'center' }}>
            {scenarios[currentQ].question}
          </h2>
        </div>

        {/* Options */}
        <div style={{ display: 'grid', gap: '1rem' }}>
          {scenarios[currentQ].options.map((opt, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(opt.category)}
              style={{
                padding: '1.5rem',
                background: '#BFFFED',
                border: '2px solid #7FCFA8',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '1.1rem',
                color: '#0f172a',
                textAlign: 'left',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#7FCFA8';
                e.currentTarget.style.borderColor = '#558B71';
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#BFFFED';
                e.currentTarget.style.borderColor = '#7FCFA8';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <span style={{ fontWeight: 'bold', color: '#558B71', marginRight: '0.5rem' }}>
                {String.fromCharCode(65 + index)}.
              </span>
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CareerPathSimulator;

