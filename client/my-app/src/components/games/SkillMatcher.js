import React, { useState, useEffect } from 'react';
import GameTitleScreen from './GameTitleScreen';
import GameModal from './GameModal';
import GameResult from './GameResult';

const skillsData = [
  { skill: 'React', career: 'Developer', icon: '⚛️' },
  { skill: 'Python', career: 'Developer', icon: '🐍' },
  { skill: 'Node.js', career: 'Developer', icon: '🟢' },
  { skill: 'Docker', career: 'Developer', icon: '🐳' },
  { skill: 'TypeScript', career: 'Developer', icon: '📘' },
  { skill: 'SQL', career: 'Analyst', icon: '📊' },
  { skill: 'Excel', career: 'Analyst', icon: '📈' },
  { skill: 'Tableau', career: 'Analyst', icon: '📉' },
  { skill: 'R Programming', career: 'Analyst', icon: '📐' },
  { skill: 'Power BI', career: 'Analyst', icon: '📋' },
  { skill: 'Figma', career: 'Designer', icon: '🎨' },
  { skill: 'Photoshop', career: 'Designer', icon: '🖌️' },
  { skill: 'Sketch', career: 'Designer', icon: '✏️' },
  { skill: 'Adobe XD', career: 'Designer', icon: '🖍️' },
  { skill: 'Illustrator', career: 'Designer', icon: '🖊️' },
  { skill: 'Agile', career: 'Manager', icon: '📋' },
  { skill: 'Communication', career: 'Manager', icon: '🗣️' },
  { skill: 'Jira', career: 'Manager', icon: '📌' },
  { skill: 'Scrum', career: 'Manager', icon: '🏉' },
  { skill: 'Leadership', career: 'Manager', icon: '👑' }
];

const careers = ['Developer', 'Analyst', 'Designer', 'Manager'];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

const SkillMatcher = () => {
  const [phase, setPhase] = useState('title');
  const [skills, setSkills] = useState([]);
  const [matches, setMatches] = useState({});
  const [score, setScore] = useState(0);
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [shake, setShake] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    setSkills(shuffle(skillsData));
  }, []);

  const handleMatch = (career) => {
    const currentSkill = skills[currentSkillIndex];
    if (!currentSkill) return;

    if (currentSkill.career === career) {
      setScore(score + 10);
      setMatches({ ...matches, [currentSkill.skill]: career });
    } else {
      setScore(Math.max(0, score - 5));
      setShake(true);
      setTimeout(() => setShake(false), 400);
      setMatches({ ...matches, [currentSkill.skill]: career + ' (❌)' });
    }

    if (currentSkillIndex < skills.length - 1) {
      setCurrentSkillIndex(currentSkillIndex + 1);
    } else {
      setTimeout(() => setShowResult(true), 800);
    }
  };

  const reset = () => {
    setSkills(shuffle(skillsData));
    setMatches({});
    setScore(0);
    setCurrentSkillIndex(0);
    setShowResult(false);
    setPhase('title');
    setShake(false);
  };

  const currentSkill = skills[currentSkillIndex];
  const timeTaken = Math.round((Date.now() - startTime) / 1000);

  if (showResult) {
    const correctMatches = Object.entries(matches).filter(([k, v]) => !v.includes('❌')).length;
    const badge = correctMatches >= 15 ? '🏆 Skill Master' : correctMatches >= 10 ? '🎯 Matcher' : '📚 Learner';

    return (
      <GameResult
        gameName="Skill Matcher"
        score={score}
        maxScore={skillsData.length * 10}
        timeTaken={timeTaken}
        badge={badge}
        feedback={`You matched ${correctMatches}/${skillsData.length} skills correctly!`}
        onPlayAgain={reset}
        onBack={() => window.location.href = '/games'}
      />
    );
  }

  if (phase === 'title') {
    return <GameTitleScreen title="Skill Matcher" emoji="🧩" onComplete={() => setPhase('modal')} />;
  }

  if (phase === 'modal') {
    return (
      <GameModal
        title="Skill Matcher"
        instructions={[
          "A skill will appear on screen.",
          "Click the career that best matches the skill.",
          "Correct match: +10 points. Wrong: -5 points."
        ]}
        timerInfo="No timer — but speed earns you bonus bragging rights!"
        scoringRules="Correct: +10 | Wrong: -5 | Max score: 200"
        onStart={() => setPhase('playing')}
        onCancel={() => window.location.href = '/games'}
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
      {currentSkill && (
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          {/* Score & Progress */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <span style={{
              padding: '0.5rem 1.5rem',
              background: '#98FBCB',
              borderRadius: '25px',
              fontWeight: 'bold',
              color: '#0f172a',
              fontSize: '1.1rem'
            }}>
              Score: {score}
            </span>
            <span style={{ color: '#0f172a', fontWeight: '500' }}>
              {currentSkillIndex + 1} / {skills.length}
            </span>
          </div>

          {/* Progress bar */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ height: '10px', background: 'rgba(255,255,255,0.5)', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{
                width: `${((currentSkillIndex) / skills.length) * 100}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #558B71, #7FCFA8)',
                borderRadius: '10px',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>

          {/* Current Skill Card */}
          <div style={{
            background: 'rgba(255,255,255,0.7)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            border: '3px solid #7FCFA8',
            padding: '3rem',
            marginBottom: '2rem',
            textAlign: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            animation: shake ? 'shake 0.4s ease' : 'none'
          }}>
            <style>{`
              @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-10px); }
                75% { transform: translateX(10px); }
              }
            `}</style>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
              {currentSkill.icon}
            </div>
            <h2 style={{ color: '#064e3b', fontSize: '2rem', marginBottom: '0.5rem' }}>
              {currentSkill.skill}
            </h2>
            <p style={{ color: '#1e293b', fontSize: '1.2rem' }}>
              Which career uses this skill?
            </p>
          </div>

          {/* Career Options */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {careers.map((career) => (
              <button
                key={career}
                onClick={() => handleMatch(career)}
                style={{
                  padding: '1.5rem',
                  background: '#BFFFED',
                  border: '2px solid #7FCFA8',
                  borderRadius: '15px',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  color: '#0f172a',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#7FCFA8';
                  e.currentTarget.style.borderColor = '#558B71';
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#BFFFED';
                  e.currentTarget.style.borderColor = '#7FCFA8';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                {career === 'Developer' && '💻 '}
                {career === 'Analyst' && '📊 '}
                {career === 'Designer' && '🎨 '}
                {career === 'Manager' && '📋 '}
                {career}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillMatcher;

