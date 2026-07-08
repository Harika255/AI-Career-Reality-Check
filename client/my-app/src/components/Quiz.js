import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { careerQuizData, careerNameMap, skillLabels } from '../data/quizData';
import { saveGameResult } from '../utils/gameStorage';

const QUESTION_TIME = 15;

const bgStyle = {
  background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
  backgroundAttachment: 'fixed',
};

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getCareerScores(questions, answers) {
  const scores = {};
  const skillScores = { technical: 0, analytical: 0, creative: 0, communication: 0 };
  const skillTotals = { technical: 0, analytical: 0, creative: 0, communication: 0 };
  questions.forEach((q, idx) => {
    if (!scores[q.careerId]) scores[q.careerId] = { correct: 0, total: 0 };
    scores[q.careerId].total++;
    skillTotals[q.skillType]++;
    if (answers[idx] === q.correctAnswer) {
      scores[q.careerId].correct++;
      skillScores[q.skillType]++;
    }
  });
  return { scores, skillScores, skillTotals };
}

function getBestCareer(scores) {
  let best = null, maxCorrect = -1;
  Object.entries(scores).forEach(([careerId, data]) => {
    if (data.correct > maxCorrect) { maxCorrect = data.correct; best = careerId; }
  });
  return best;
}

function ResultScreen({ questions, answers, selectedCareer, onChangeCareer, onPlayAgain }) {
  const { scores, skillScores, skillTotals } = getCareerScores(questions, answers);
  const bestCareerId = getBestCareer(scores);
  const selectedCareerId = selectedCareer?.id || '';
  const isMatch = bestCareerId === selectedCareerId;
  const totalCorrect = Object.values(answers).filter((ans, idx) => ans === questions[idx].correctAnswer).length;
  const strengths = [];
  const weaknesses = [];
  Object.entries(skillScores).forEach(([skill, score]) => {
    const total = skillTotals[skill];
    if (total === 0) return;
    const pct = (score / total) * 100;
    if (pct >= 60) strengths.push(skillLabels[skill]);
    else if (pct >= 40) return;
    else weaknesses.push(skillLabels[skill]);
  });
  let suggestionText = '';
  if (isMatch) {
    suggestionText = 'Your performance strongly aligns with ' + (careerNameMap[selectedCareerId] || 'your chosen path') + '. You have the right aptitude for this career!';
  } else {
    suggestionText = 'You may be better suited for ' + (careerNameMap[bestCareerId] || 'another field') + ', but you can still pursue ' + (careerNameMap[selectedCareerId] || 'your chosen career') + ' with focused improvement in weaker areas.';
  }
  return (
    <div style={{ minHeight: '100vh', ...bgStyle, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ maxWidth: '800px', width: '100%', padding: '2rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', borderRadius: '20px', padding: '2.5rem', border: '2px solid #7FCFA8', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}>
          <h1 style={{ textAlign: 'center', color: '#064e3b', fontSize: '2rem', marginBottom: '0.5rem' }}>Quiz Results</h1>
          <p style={{ textAlign: 'center', color: '#1e293b', marginBottom: '2rem' }}>Total Score: <strong>{totalCorrect}</strong> / {questions.length}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ padding: '1.5rem', background: 'rgba(127,207,168,0.25)', borderRadius: '15px', textAlign: 'center', border: '2px solid #7FCFA8' }}>
              <div style={{ fontSize: '0.9rem', color: '#1e293b', marginBottom: '0.5rem' }}>Selected Career</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#064e3b' }}>{careerNameMap[selectedCareerId] || 'Not selected'}</div>
            </div>
            <div style={{ padding: '1.5rem', background: 'rgba(85,139,113,0.25)', borderRadius: '15px', textAlign: 'center', border: '2px solid #558B71' }}>
              <div style={{ fontSize: '0.9rem', color: '#1e293b', marginBottom: '0.5rem' }}>Best Match</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#064e3b' }}>{careerNameMap[bestCareerId] || 'Unknown'}</div>
            </div>
          </div>
          <div style={{ padding: '1.2rem', borderRadius: '12px', marginBottom: '2rem', background: isMatch ? 'rgba(127,207,168,0.3)' : 'rgba(253,224,71,0.3)', border: isMatch ? '2px solid #7FCFA8' : '2px solid #fbbf24', textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#064e3b' }}>{isMatch ? 'Your interest matches your ability.' : 'Your interest and performance do not fully match.'}</div>
            <p style={{ color: '#1e293b', margin: '0.5rem 0 0 0', fontSize: '0.95rem' }}>{isMatch ? 'Great alignment between your career choice and quiz performance.' : 'There may be a skill gap or interest mismatch. Consider the insights below.'}</p>
          </div>
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#064e3b', marginBottom: '1rem' }}>Insights</h3>
            {strengths.length > 0 && <div style={{ marginBottom: '0.8rem' }}><strong style={{ color: '#558B71' }}>Strengths: </strong><span style={{ color: '#1e293b' }}>{strengths.join(', ')}</span></div>}
            {weaknesses.length > 0 && <div><strong style={{ color: '#b45309' }}>Weakness areas: </strong><span style={{ color: '#1e293b' }}>{weaknesses.join(', ')}</span></div>}
            {strengths.length === 0 && weaknesses.length === 0 && <p style={{ color: '#1e293b' }}>Performance is balanced across all skill areas.</p>}
          </div>
          <div style={{ padding: '1.2rem', background: 'rgba(191,255,237,0.4)', borderRadius: '12px', marginBottom: '2rem', border: '1px solid #7FCFA8' }}>
            <h3 style={{ color: '#064e3b', marginBottom: '0.5rem' }}>Final Suggestion</h3>
            <p style={{ color: '#1e293b', margin: 0, lineHeight: 1.6 }}>{suggestionText}</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={onChangeCareer} style={{ padding: '14px 32px', fontSize: '1rem', fontWeight: 'bold', borderRadius: '12px', border: '2px solid #558B71', background: 'transparent', color: '#0f172a', cursor: 'pointer', transition: 'all 0.3s ease' }}>Change Career</button>
            <button onClick={onPlayAgain} style={{ padding: '14px 32px', fontSize: '1rem', fontWeight: 'bold', borderRadius: '12px', border: 'none', background: '#558B71', color: '#0f172a', cursor: 'pointer', boxShadow: '0 8px 25px rgba(85,139,113,0.3)', transition: 'all 0.3s ease' }}>Play Again</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StartScreen({ careerName, questionCount, onStart }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', ...bgStyle }}>
      <div style={{ maxWidth: '500px', width: '100%', padding: '3rem 2.5rem', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', borderRadius: '20px', border: '2px solid #7FCFA8', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.2rem', color: '#064e3b', marginBottom: '1rem' }}>Career Reality Quiz</h1>
        {careerName ? (
          <>
            <p style={{ color: '#1e293b', fontSize: '1.1rem', marginBottom: '2rem' }}>Testing your fit for <strong style={{ color: '#064e3b' }}>{careerName}</strong></p>
            <div style={{ textAlign: 'left', color: '#1e293b', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
              <p>{questionCount} questions across all career fields</p>
              <p>{QUESTION_TIME} seconds per question</p>
              <p>No skipping - answer every question</p>
              <p>AI-powered career match analysis</p>
            </div>
          </>
        ) : (
          <p style={{ color: '#1e293b', fontSize: '1.1rem', marginBottom: '2rem' }}>No career selected. <a href='/career-selection' style={{ color: '#558B71', fontWeight: 'bold' }}>Choose one first.</a></p>
        )}
        <button onClick={onStart} disabled={!careerName} style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '12px', border: 'none', background: careerName ? '#558B71' : '#94a3b8', color: '#0f172a', cursor: careerName ? 'pointer' : 'not-allowed', boxShadow: careerName ? '0 8px 25px rgba(85,139,113,0.3)' : 'none', transition: 'all 0.3s ease' }}>Start Quiz</button>
      </div>
    </div>
  );
}

function QuizScreen({ question, timeLeft, transitioning, onAnswer }) {
  const isRed = timeLeft <= 5;
  return (
    <div style={{ minHeight: '100vh', padding: '2rem', ...bgStyle, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ maxWidth: '700px', width: '100%', padding: '2rem', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', borderRadius: '20px', border: '2px solid #7FCFA8', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', padding: '0.5rem 1rem', borderRadius: '10px', background: isRed ? 'rgba(239,68,68,0.2)' : 'rgba(127,207,168,0.3)', border: '2px solid ' + (isRed ? '#ef4444' : '#7FCFA8'), color: isRed ? '#dc2626' : '#064e3b', fontWeight: 'bold', fontSize: '1.1rem', minWidth: '60px', textAlign: 'center' }}>{timeLeft}</div>
        <div style={{ marginBottom: '1.5rem', color: '#1e293b', fontSize: '0.9rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>Question</div>
        <h2 style={{ color: '#064e3b', fontSize: '1.3rem', marginBottom: '2rem', lineHeight: 1.5, paddingRight: '80px' }}>{question.q}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {question.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => onAnswer(idx)}
              disabled={transitioning}
              style={{ padding: '1rem 1.5rem', fontSize: '1rem', borderRadius: '12px', border: '2px solid #7FCFA8', background: 'rgba(255,255,255,0.5)', color: '#0f172a', cursor: transitioning ? 'not-allowed' : 'pointer', textAlign: 'left', transition: 'all 0.25s ease', opacity: transitioning ? 0.7 : 1 }}
              onMouseEnter={(e) => { if (!transitioning) { e.currentTarget.style.background = '#7FCFA8'; e.currentTarget.style.transform = 'translateX(4px)'; } }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.5)'; e.currentTarget.style.transform = 'translateX(0)'; }}
            >{opt}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

const Quiz = () => {
  const navigate = useNavigate();
  const timerRef = useRef(null);
  const [phase, setPhase] = useState('start');
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('career');
    if (stored) {
      try { setSelectedCareer(JSON.parse(stored)); }
      catch { setSelectedCareer(null); }
    }
  }, []);

  const startQuiz = useCallback(() => {
    const shuffled = shuffleArray(careerQuizData);
    setQuestions(shuffled);
    setCurrentQ(0);
    setAnswers({});
    setTimeLeft(QUESTION_TIME);
    setPhase('playing');
  }, []);

  const handleAnswer = useCallback((optionIndex) => {
    if (transitioning) return;
    clearInterval(timerRef.current);
    setTransitioning(true);
    setAnswers(prev => ({ ...prev, [currentQ]: optionIndex }));
    setTimeout(() => {
      setCurrentQ(prev => {
        if (prev + 1 < questions.length) {
          setTransitioning(false);
          return prev + 1;
        } else {
          setPhase('result');
          setTransitioning(false);
          const startTime = parseInt(localStorage.getItem('quizStartTime') || Date.now().toString(), 10);
          const timeTaken = Math.round((Date.now() - startTime) / 1000);
          saveGameResult('Career Reality Quiz', Object.keys(answers).length + 1, timeTaken);
          return prev;
        }
      });
    }, 400);
  }, [transitioning, currentQ, questions.length, answers]);

  useEffect(() => {
    if (phase !== 'playing') return;
    setTimeLeft(QUESTION_TIME);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleAnswer(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase, currentQ, handleAnswer]);

  const handleStartClick = () => {
    localStorage.setItem('quizStartTime', Date.now().toString());
    startQuiz();
  };
  const handleChangeCareer = () => navigate('/career-selection');
  const handlePlayAgain = () => {
    setPhase('start');
    setQuestions([]);
    setCurrentQ(0);
    setAnswers({});
    setTimeLeft(QUESTION_TIME);
  };

  const careerName = selectedCareer ? (careerNameMap[selectedCareer.id] || selectedCareer.name) : null;

  if (phase === 'result') {
    return <ResultScreen questions={questions} answers={answers} selectedCareer={selectedCareer} onChangeCareer={handleChangeCareer} onPlayAgain={handlePlayAgain} />;
  }
  if (phase === 'start') {
    return <StartScreen careerName={careerName} questionCount={careerQuizData.length} onStart={handleStartClick} />;
  }
  return <QuizScreen question={questions[currentQ]} timeLeft={timeLeft} transitioning={transitioning} onAnswer={handleAnswer} />;
};

export default Quiz;