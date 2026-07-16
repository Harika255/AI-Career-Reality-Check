import React, { useState, useEffect } from 'react';
import GameTitleScreen from './GameTitleScreen';
import GameModal from './GameModal';
import { saveGameResult } from '../../utils/gameStorage';

const questions = [
  { q: "You have a free weekend. What do you choose?", options: [{ text: "Build a small app or website", category: "tech" }, { text: "Paint, draw, or design something", category: "creative" }, { text: "Write a blog or give a presentation", category: "communication" }] },
  { q: "A problem arises at work. What's your first instinct?", options: [{ text: "Write code to solve it", category: "tech" }, { text: "Sketch a visual solution", category: "creative" }, { text: "Talk to stakeholders and coordinate", category: "communication" }] },
  { q: "Which subject did you enjoy most in school?", options: [{ text: "Math / Computer Science", category: "tech" }, { text: "Art / Design", category: "creative" }, { text: "Debate / Literature", category: "communication" }] },
  { q: "Your friend needs help with a project. You offer to:", options: [{ text: "Automate their workflow", category: "tech" }, { text: "Redesign their presentation", category: "creative" }, { text: "Help them pitch the idea", category: "communication" }] },
  { q: "In a team, you naturally become the:", options: [{ text: "The one who builds the solution", category: "tech" }, { text: "The one who makes it look great", category: "creative" }, { text: "The one who presents and leads", category: "communication" }] },
  { q: "You need to learn something new. You prefer to:", options: [{ text: "Read documentation and code examples", category: "tech" }, { text: "Watch video tutorials with visuals", category: "creative" }, { text: "Join a discussion group or workshop", category: "communication" }] },
  { q: "When organizing your workspace, you focus on:", options: [{ text: "Setting up automated scripts and tools", category: "tech" }, { text: "Arranging it to look aesthetically pleasing", category: "creative" }, { text: "Creating a collaborative environment", category: "communication" }] },
  { q: "You receive critical feedback. You:", options: [{ text: "Analyze it logically and fix the technical issue", category: "tech" }, { text: "Redesign your approach with fresh ideas", category: "creative" }, { text: "Discuss it openly to understand perspectives", category: "communication" }] },
  { q: "At a networking event, you:", options: [{ text: "Discuss the latest tech stack and frameworks", category: "tech" }, { text: "Admire the event's branding and design", category: "creative" }, { text: "Meet new people and exchange ideas", category: "communication" }] },
  { q: "You have an hour to spare. You:", options: [{ text: "Solve a coding challenge or puzzle", category: "tech" }, { text: "Browse design portfolios for inspiration", category: "creative" }, { text: "Call a friend or write in a journal", category: "communication" }] },
  { q: "When planning a trip, you:", options: [{ text: "Build a spreadsheet with costs and schedules", category: "tech" }, { text: "Create a mood board of destinations", category: "creative" }, { text: "Ask friends for recommendations and plan together", category: "communication" }] },
  { q: "You see a poorly designed app. You think:", options: [{ text: "The backend architecture must be inefficient", category: "tech" }, { text: "The UX needs a complete redesign", category: "creative" }, { text: "Users probably find this frustrating — we should ask them", category: "communication" }] },
  { q: "Your ideal work environment is:", options: [{ text: "Quiet with multiple monitors and fast internet", category: "tech" }, { text: "Open, inspiring, with art and natural light", category: "creative" }, { text: "Bustling with team discussions and whiteboards", category: "communication" }] },
  { q: "When given a complex task, you first:", options: [{ text: "Break it down into code modules or algorithms", category: "tech" }, { text: "Visualize the end result and sketch a plan", category: "creative" }, { text: "Clarify requirements with the team", category: "communication" }] },
  { q: "You celebrate a win by:", options: [{ text: "Deploying a new feature you built", category: "tech" }, { text: "Sharing a creative project you finished", category: "creative" }, { text: "Throwing a team party or giving a toast", category: "communication" }] },
  { q: "Your favorite type of book is:", options: [{ text: "Science fiction or technical manuals", category: "tech" }, { text: "Art books, comics, or design magazines", category: "creative" }, { text: "Biographies, self-help, or business stories", category: "communication" }] },
  { q: "A website loads slowly. You wonder:", options: [{ text: "Is the database query optimized?", category: "tech" }, { text: "Are the images too heavy? What's the layout?", category: "creative" }, { text: "How does this affect our users' trust?", category: "communication" }] },
  { q: "In a brainstorming session, you:", options: [{ text: "Suggest technical feasibility checks", category: "tech" }, { text: "Sketch ideas on the whiteboard", category: "creative" }, { text: "Facilitate and ensure everyone speaks", category: "communication" }] },
  { q: "Your dream project would be:", options: [{ text: "Building an AI that solves real problems", category: "tech" }, { text: "Designing a brand for a global company", category: "creative" }, { text: "Leading a nonprofit to help communities", category: "communication" }] },
  { q: "When you fail at something, you:", options: [{ text: "Debug what went wrong systematically", category: "tech" }, { text: "Try a completely different creative approach", category: "creative" }, { text: "Talk it through with someone for support", category: "communication" }] },
  { q: "Your social media presence is:", options: [{ text: "GitHub repos, tech blogs, Stack Overflow", category: "tech" }, { text: "Instagram, Behance, Dribbble portfolios", category: "creative" }, { text: "LinkedIn, Twitter threads, community groups", category: "communication" }] },
  { q: "You prefer to make decisions based on:", options: [{ text: "Data, facts, and logical analysis", category: "tech" }, { text: "Intuition, aesthetics, and gut feeling", category: "creative" }, { text: "Team consensus and stakeholder input", category: "communication" }] }
];

const FindYourStrength = () => {
  const [phase, setPhase] = useState('title');
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState({ tech: 0, creative: 0, communication: 0 });
  const [showResult, setShowResult] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    if (showResult) {
      const total = Object.values(scores).reduce((a, b) => a + b, 0);
      const timeTaken = Math.round((Date.now() - startTime) / 1000);
      saveGameResult('Find Your Strength', total, timeTaken);
    }
  }, [showResult, scores, startTime]);

  const handleAnswer = (category) => {
    const newScores = { ...scores, [category]: scores[category] + 1 };
    setScores(newScores);
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  const getBars = () => {
    const max = Math.max(...Object.values(scores));
    return Object.entries(scores).map(([key, val]) => ({
      label: key.charAt(0).toUpperCase() + key.slice(1),
      value: val,
      percentage: max > 0 ? (val / max) * 100 : 0,
      color: key === 'tech' ? '#558B71' : key === 'creative' ? '#7FCFA8' : '#98FBCB'
    }));
  };

  const getBadge = () => {
    const max = Math.max(...Object.values(scores));
    const top = Object.keys(scores).find(k => scores[k] === max);
    const map = { tech: '🧠 Logical Thinker', creative: '🎨 Creative Mind', communication: '📢 Communicator' };
    return map[top];
  };

  const reset = () => {
    setCurrentQ(0);
    setScores({ tech: 0, creative: 0, communication: 0 });
    setShowResult(false);
    setPhase('title');
  };

  if (phase === 'title') {
    return <GameTitleScreen title="Find Your Strength" emoji="💪" onComplete={() => setPhase('modal')} />;
  }

  if (phase === 'modal') {
    return (
      <GameModal
        title="Find Your Strength"
        instructions={[
          "Answer questions about your preferences and instincts.",
          "Each answer reveals your natural strengths.",
          "Results shown as a bar graph at the end."
        ]}
        timerInfo="No timer — take your time!"
        scoringRules="Each category gets a score. Highest bar = your strongest area!"
        onStart={() => setPhase('playing')}
        onCancel={() => window.location.href = '/games'}
      />
    );
  }

  if (showResult) {
    const bars = getBars();
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    const maxScore = questions.length;
    const badge = getBadge();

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
          maxWidth: '600px',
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
            🎯 Your Strengths
          </h1>

          <div style={{ display: 'grid', gap: '1.5rem', margin: '2rem 0' }}>
            {bars.map((bar, i) => (
              <div key={i} style={{ textAlign: 'left' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#0f172a', fontWeight: '600' }}>{bar.label}</span>
                  <span style={{ color: '#558B71', fontWeight: 'bold' }}>{bar.value}/{maxScore}</span>
                </div>
                <div style={{ height: '20px', background: 'rgba(255,255,255,0.5)', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${bar.percentage}%`,
                    height: '100%',
                    background: bar.color,
                    borderRadius: '10px',
                    transition: 'width 1s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>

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

          <p style={{ color: '#1e293b', fontSize: '1.1rem', marginBottom: '2rem' }}>
            ⏱ Time: {timeTaken}s
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button onClick={reset} style={{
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
            }}>
              🔄 Play Again
            </button>
            <button onClick={() => window.location.href = '/games'} style={{
              padding: '12px 30px',
              background: '#98FBCB',
              color: '#0f172a',
              border: '2px solid #7FCFA8',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              🔙 Back to Games
            </button>
          </div>
        </div>
      </div>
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
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ height: '10px', background: 'rgba(255,255,255,0.5)', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{
              width: `${((currentQ + 1) / questions.length) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #558B71, #7FCFA8)',
              borderRadius: '10px',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <p style={{ textAlign: 'center', marginTop: '0.5rem', color: '#0f172a' }}>
            Question {currentQ + 1} of {questions.length}
          </p>
        </div>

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
            {questions[currentQ].q}
          </h2>
        </div>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {questions[currentQ].options.map((opt, index) => (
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

export default FindYourStrength;

