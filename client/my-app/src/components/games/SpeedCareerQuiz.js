import React, { useState, useEffect, useRef } from 'react';
import GameTitleScreen from './GameTitleScreen';
import GameModal from './GameModal';
import GameResult from './GameResult';

const questions = [
  { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Mark Language", "Home Tool Markup Language"], correct: 0 },
  { q: "Which language is used for data analysis?", options: ["Java", "Python", "C++", "Swift"], correct: 1 },
  { q: "What is the primary role of a UX designer?", options: ["Write code", "User experience design", "Database management", "Server setup"], correct: 1 },
  { q: "Which tool is used for version control?", options: ["Photoshop", "Git", "Excel", "Figma"], correct: 1 },
  { q: "What does API stand for?", options: ["Application Programming Interface", "Advanced Program Integration", "Automated Process Instruction", "Application Process Interface"], correct: 0 },
  { q: "Which career involves managing projects and teams?", options: ["Developer", "Analyst", "Designer", "Product Manager"], correct: 3 },
  { q: "SQL is used for?", options: ["Web design", "Database queries", "Mobile apps", "Machine learning"], correct: 1 },
  { q: "Which skill is essential for a Data Scientist?", options: ["Graphic design", "Statistics", "Video editing", "Network admin"], correct: 1 },
  { q: "What is the purpose of CSS?", options: ["Server-side logic", "Styling web pages", "Database queries", "API routing"], correct: 1 },
  { q: "Which Agile ceremony happens daily?", options: ["Sprint Review", "Sprint Planning", "Daily Standup", "Retrospective"], correct: 2 },
  { q: "What is machine learning?", options: ["Manual data entry", "Algorithms that learn from data", "Graphic design technique", "Network protocol"], correct: 1 },
  { q: "Which is a NoSQL database?", options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"], correct: 2 },
  { q: "What does CI/CD stand for?", options: ["Code Integration/Code Development", "Continuous Integration/Continuous Deployment", "Creative Input/Creative Design", "Client Interface/Client Data"], correct: 1 },
  { q: "Which cloud platform is by Amazon?", options: ["Azure", "GCP", "AWS", "Heroku"], correct: 2 },
  { q: "What is the primary function of Docker?", options: ["Code editing", "Containerization", "Database hosting", "Email services"], correct: 1 },
  { q: "Which language is primarily used for iOS development?", options: ["Kotlin", "Swift", "Java", "C#"], correct: 1 },
  { q: "What is a sprint in Agile?", options: ["A type of database", "A time-boxed iteration", "A coding technique", "A deployment strategy"], correct: 1 },
  { q: "Which is NOT a JavaScript framework?", options: ["React", "Angular", "Laravel", "Vue"], correct: 2 },
  { q: "What does KPI stand for?", options: ["Key Performance Indicator", "Knowledge Process Integration", "Kernel Programming Interface", "Key Project Input"], correct: 0 },
  { q: "Which tool is used for UI prototyping?", options: ["VS Code", "Figma", "Postman", "Jenkins"], correct: 1 },
  { q: "What is the main purpose of React?", options: ["Database management", "Building user interfaces", "Server configuration", "Email automation"], correct: 1 },
  { q: "Which metric measures user retention?", options: ["Bounce rate", "Churn rate", "Click-through rate", "Load time"], correct: 1 }
];

const TIME_LIMIT = 60;

const SpeedCareerQuiz = () => {
  const [phase, setPhase] = useState('title');
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [showResult, setShowResult] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (started && !showResult) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setShowResult(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [started, showResult]);

  const handleStart = () => {
    setPhase('playing');
    setStarted(true);
    setStartTime(Date.now());
  };

  const handleAnswer = (index) => {
    if (index === questions[currentQ].correct) {
      setScore(score + 10);
    }
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      clearInterval(timerRef.current);
      setShowResult(true);
    }
  };

  const reset = () => {
    setCurrentQ(0);
    setScore(0);
    setTimeLeft(TIME_LIMIT);
    setShowResult(false);
    setStarted(false);
    setPhase('title');
  };

  if (phase === 'title') {
    return <GameTitleScreen title="Speed Career Quiz" emoji="⚡" onComplete={() => setPhase('modal')} />;
  }

  if (phase === 'modal') {
    return (
      <GameModal
        title="Speed Career Quiz (Blitz Mode)"
        instructions={[
          "Answer as many questions as you can before time runs out.",
          "Read fast and trust your instincts.",
          "The quiz auto-submits when time is up."
        ]}
        timerInfo={`You have ${TIME_LIMIT} seconds!`}
        scoringRules="Correct answer: +10 points. No negative marking."
        onStart={handleStart}
        onCancel={() => window.location.href = '/games'}
      />
    );
  }

  if (showResult) {
    const timeTaken = startTime ? Math.round((Date.now() - startTime) / 1000) : TIME_LIMIT - timeLeft;
    const badge = score >= 140 ? '⚡ Fast Thinker' : score >= 80 ? '🧠 Smart Mind' : '🌱 Beginner';
    return (
      <GameResult
        gameName="Speed Career Quiz"
        score={score}
        maxScore={questions.length * 10}
        timeTaken={timeTaken}
        badge={badge}
        feedback={score >= 140 ? "Amazing speed and accuracy!" : score >= 80 ? "Good job! Keep practicing." : "Keep learning — you'll improve!"}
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
        {/* Timer */}
        <div style={{
          position: 'fixed',
          top: '100px',
          right: '30px',
          zIndex: 100,
          width: '70px',
          height: '70px',
          borderRadius: '50%',
          background: timeLeft <= 10 ? '#ef4444' : 'linear-gradient(135deg, #7FCFA8, #558B71)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#0f172a',
          boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
          transition: 'all 0.3s ease'
        }}>
          {timeLeft}s
        </div>

        {/* Score */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span style={{
            display: 'inline-block',
            padding: '0.5rem 1.5rem',
            background: '#98FBCB',
            borderRadius: '25px',
            fontWeight: 'bold',
            color: '#0f172a',
            fontSize: '1.2rem'
          }}>
            Score: {score}
          </span>
        </div>

        {/* Progress */}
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
            {questions[currentQ].q}
          </h2>
        </div>

        {/* Options */}
        <div style={{ display: 'grid', gap: '1rem' }}>
          {questions[currentQ].options.map((opt, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              style={{
                padding: '1.2rem',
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
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpeedCareerQuiz;

