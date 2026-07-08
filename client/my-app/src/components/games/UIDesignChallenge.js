import React, { useState } from 'react';
import GameTitleScreen from './GameTitleScreen';
import GameModal from './GameModal';
import GameResult from './GameResult';

const questions = [
  { scenario: "A login form needs to be redesigned. Which approach is better for UX?", optionA: { text: "Show all fields at once with a complex layout", correct: false }, optionB: { text: "Show email first, then reveal password field after validation", correct: true }, explanation: "Progressive disclosure improves UX by reducing cognitive load." },
  { scenario: "A mobile app has a long settings page. What's the best UX practice?", optionA: { text: "Show all settings on one long scrollable page", correct: false }, optionB: { text: "Group settings into categories with collapsible sections", correct: true }, explanation: "Grouping related items improves scannability and reduces overwhelm." },
  { scenario: "A signup form shows errors. Where should error messages appear?", optionA: { text: "Show all errors in a banner at the top of the form", correct: false }, optionB: { text: "Show errors inline next to each field", correct: true }, explanation: "Inline validation provides immediate, contextual feedback." },
  { scenario: "A navigation menu has 15 items. What's the best approach?", optionA: { text: "Show all 15 items in a horizontal navbar", correct: false }, optionB: { text: "Show top 5 items + a 'More' dropdown with the rest", correct: true }, explanation: "Hick's Law: fewer choices lead to faster decision-making." },
  { scenario: "A loading state is needed. Which is better for perceived performance?", optionA: { text: "Show a blank screen with a spinner in the center", correct: false }, optionB: { text: "Show a skeleton screen that matches the final layout", correct: true }, explanation: "Skeleton screens reduce perceived wait time and prevent layout shift." },
  { scenario: "Users abandon the checkout at the payment step. What do you do?", optionA: { text: "Add more payment options and promotions", correct: false }, optionB: { text: "Reduce steps, show progress, and offer guest checkout", correct: true }, explanation: "Reducing friction at critical conversion points improves completion rates." },
  { scenario: "A dashboard has 20 metrics. How do you display them?", optionA: { text: "Show all 20 in equal-sized tiles on one page", correct: false }, optionB: { text: "Prioritize top 6 and put the rest in 'Advanced' view", correct: true }, explanation: "Information hierarchy prevents cognitive overload." },
  { scenario: "An e-commerce search returns 500 results. Best UX?", optionA: { text: "Show all 500 in an infinite scroll list", correct: false }, optionB: { text: "Add filters, sorting, and pagination with result count", correct: true }, explanation: "Filtering and sorting help users find what they need quickly." },
  { scenario: "A mobile app needs a primary action button. Where should it go?", optionA: { text: "Top-right corner of the screen", correct: false }, optionB: { text: "Bottom-center within thumb reach", correct: true }, explanation: "Thumb zone research shows bottom-center is most accessible." },
  { scenario: "A notification system is being designed. Best approach?", optionA: { text: "Show all notifications as intrusive pop-ups", correct: false }, optionB: { text: "Use a notification bell with unread badges and priority tiers", correct: true }, explanation: "Non-intrusive notifications respect user focus while keeping them informed." },
  { scenario: "A form has 15 required fields. Best UX solution?", optionA: { text: "Mark all fields with red asterisks on one page", correct: false }, optionB: { text: "Split into 3-4 steps with a progress indicator", correct: true }, explanation: "Multi-step forms reduce perceived effort and increase completion." },
  { scenario: "Users complain they can't find the help section. You:", optionA: { text: "Add a large 'Help' banner at the top of every page", correct: false }, optionB: { text: "Add a subtle help icon in the header with contextual tooltips", correct: true }, explanation: "Contextual help is more useful than generic help pages." },
  { scenario: "A photo gallery has 1000 images. Best loading strategy?", optionA: { text: "Load all thumbnails at once for instant browsing", correct: false }, optionB: { text: "Use lazy loading with placeholder thumbnails", correct: true }, explanation: "Lazy loading improves initial page speed and saves bandwidth." },
  { scenario: "A banking app needs to show transaction history. Best design?", optionA: { text: "Show raw table with all columns visible", correct: false }, optionB: { text: "Show key info first, expandable for details, with date grouping", correct: true }, explanation: "Progressive disclosure keeps the interface clean while providing depth." },
  { scenario: "An onboarding flow has 10 screens. Best approach?", optionA: { text: "Show all 10 screens with mandatory completion", correct: false }, optionB: { text: "Show 3 key screens + skip option, with contextual tips later", correct: true }, explanation: "Short onboarding with skip option respects user autonomy." },
  { scenario: "A news app wants users to subscribe. Best UX pattern?", optionA: { text: "Show a full-screen paywall before any content", correct: false }, optionB: { text: "Show 3 free articles, then a gentle inline subscription prompt", correct: true }, explanation: "Freemium model builds trust before asking for commitment." },
  { scenario: "A map app shows restaurant locations. Best info display?", optionA: { text: "Show a list of all restaurants with full details", correct: false }, optionB: { text: "Show pins on map with cards that expand on tap", correct: true }, explanation: "Map-based discovery is more intuitive for location-based content." },
  { scenario: "A settings toggle needs a label. Best practice?", optionA: { text: "Use technical terms like 'EnablePushNotifications'", correct: false }, optionB: { text: "Use plain language: 'Send me updates' with clear on/off state", correct: true }, explanation: "Plain language and clear states reduce user confusion." },
  { scenario: "A video platform needs autoplay. Best UX?", optionA: { text: "Autoplay the next video immediately with sound", correct: false }, optionB: { text: "Autoplay muted preview with a countdown and cancel option", correct: true }, explanation: "Muted autoplay with user control respects preferences and accessibility." },
  { scenario: "A calendar app sends reminders. Best notification strategy?", optionA: { text: "Send one notification exactly at event time", correct: false }, optionB: { text: "Send a 15-min warning + option to customize reminder times", correct: true }, explanation: "Advance notice with customization improves user control." },
  { scenario: "A profile page has many editable fields. Best approach?", optionA: { text: "Show all fields as editable inputs by default", correct: false }, optionB: { text: "Show read-only view with an 'Edit' mode toggle", correct: true }, explanation: "Read-first mode prevents accidental changes and reduces visual clutter." },
  { scenario: "A travel booking site shows flight results. Best sorting default?", optionA: { text: "Sort by airline name alphabetically", correct: false }, optionB: { text: "Sort by 'Best' combining price, duration, and stops", correct: true }, explanation: "Smart defaults reduce decision fatigue for users." }
];

const UIDesignChallenge = () => {
  const [phase, setPhase] = useState('title');
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [startTime] = useState(Date.now());

  const handleAnswer = (isB) => {
    const q = questions[currentQ];
    const correct = isB ? q.optionB.correct : q.optionA.correct;

    if (correct) {
      setScore(score + 10);
      setFeedback('✅ Correct! ' + q.explanation);
    } else {
      setFeedback('❌ Not quite. ' + q.explanation);
    }
    setShowFeedback(true);

    setTimeout(() => {
      setShowFeedback(false);
      if (currentQ < questions.length - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        setShowResult(true);
      }
    }, 2000);
  };

  const reset = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setPhase('title');
    setShowFeedback(false);
  };

  if (showResult) {
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    const badge = score >= 140 ? '🎨 Creative Mind' : score >= 80 ? '👁 UX Aware' : '🌱 Design Learner';
    return (
      <GameResult
        gameName="UI Design Challenge"
        score={score}
        maxScore={questions.length * 10}
        timeTaken={timeTaken}
        badge={badge}
        feedback={score >= 140 ? "You have excellent UX intuition!" : score >= 80 ? "Good design sense!" : "Keep learning UX principles!"}
        onPlayAgain={reset}
        onBack={() => window.location.href = '/games'}
      />
    );
  }

  if (phase === 'title') {
    return <GameTitleScreen title="UI Design Challenge" emoji="🎨" onComplete={() => setPhase('modal')} />;
  }

  if (phase === 'modal') {
    return (
      <GameModal
        title="UI Design Challenge"
        instructions={[
          "Read each UX scenario carefully.",
          "Choose which design approach is better.",
          "Learn why with instant feedback after each answer."
        ]}
        timerInfo="No timer — think carefully!"
        scoringRules="Correct choice: +10 points. Learn from feedback!"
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
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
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
            Challenge {currentQ + 1} of {questions.length}
          </p>
        </div>

        {/* Score */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span style={{
            display: 'inline-block',
            padding: '0.5rem 1.5rem',
            background: '#98FBCB',
            borderRadius: '25px',
            fontWeight: 'bold',
            color: '#0f172a',
            fontSize: '1.1rem'
          }}>
            Score: {score}
          </span>
        </div>

        {/* Scenario */}
        <div style={{
          background: 'rgba(255,255,255,0.7)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          border: '2px solid #7FCFA8',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#064e3b', fontSize: '1.4rem', textAlign: 'center' }}>
            {questions[currentQ].scenario}
          </h2>
        </div>

        {/* Options A vs B */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <button
            onClick={() => handleAnswer(false)}
            disabled={showFeedback}
            style={{
              padding: '2rem 1.5rem',
              background: showFeedback && !questions[currentQ].optionA.correct ? '#fecaca' : '#BFFFED',
              border: '3px solid',
              borderColor: showFeedback && !questions[currentQ].optionA.correct ? '#ef4444' : '#7FCFA8',
              borderRadius: '15px',
              cursor: showFeedback ? 'not-allowed' : 'pointer',
              fontSize: '1.1rem',
              color: '#0f172a',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              minHeight: '120px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div>
              <div style={{ fontWeight: 'bold', color: '#558B71', marginBottom: '0.5rem', fontSize: '1.3rem' }}>A</div>
              {questions[currentQ].optionA.text}
            </div>
          </button>

          <button
            onClick={() => handleAnswer(true)}
            disabled={showFeedback}
            style={{
              padding: '2rem 1.5rem',
              background: showFeedback && questions[currentQ].optionB.correct ? '#bbf7d0' : '#BFFFED',
              border: '3px solid',
              borderColor: showFeedback && questions[currentQ].optionB.correct ? '#22c55e' : '#7FCFA8',
              borderRadius: '15px',
              cursor: showFeedback ? 'not-allowed' : 'pointer',
              fontSize: '1.1rem',
              color: '#0f172a',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              minHeight: '120px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div>
              <div style={{ fontWeight: 'bold', color: '#558B71', marginBottom: '0.5rem', fontSize: '1.3rem' }}>B</div>
              {questions[currentQ].optionB.text}
            </div>
          </button>
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div style={{
            padding: '1.2rem',
            background: '#fef3c7',
            borderRadius: '12px',
            textAlign: 'center',
            color: '#0f172a',
            fontWeight: '500',
            fontSize: '1.1rem',
            animation: 'fadeIn 0.3s ease'
          }}>
            {feedback}
          </div>
        )}
      </div>
    </div>
  );
};

export default UIDesignChallenge;

