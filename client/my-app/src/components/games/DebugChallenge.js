import React, { useState, useEffect, useRef, useCallback } from 'react';
import GameTitleScreen from './GameTitleScreen';
import GameModal from './GameModal';
import GameResult from './GameResult';

const questions = [
  { code: `function greet(name) {\n  console.log("Hello, " + name)\n  return "Greeting sent"\n}`, error: "Missing semicolon at end of console.log", options: ["Add semicolon after console.log line", "Change 'return' to 'console.log'", "Add 'var' before name parameter", "Wrap in try-catch block"], correct: 0 },
  { code: `const numbers = [1, 2, 3];\nconst doubled = numbers.map(num => {\n  num * 2\n});\nconsole.log(doubled);`, error: "Arrow function missing return statement", options: ["Add 'return' before num * 2", "Change map() to forEach()", "Add 'const' before num parameter", "Remove curly braces"], correct: 0 },
  { code: `<div class="container">\n  <h1>Title</h1>\n  <p>Some text\n</div>`, error: "Missing closing </p> tag", options: ["Add </p> after 'Some text'", "Change <h1> to <h2>", "Add id attribute to div", "Remove the <p> tag"], correct: 0 },
  { code: `function add(a, b) {\n  if (a = 0) return b;\n  return a + b;\n}`, error: "Using assignment (=) instead of comparison (===)", options: ["Change 'a = 0' to 'a === 0'", "Remove the if statement", "Change 'return b' to 'return 0'", "Add 'else' before second return"], correct: 0 },
  { code: `fetch('https://api.example.com')\n  .then(res => res.json)\n  .then(data => console.log(data));`, error: "Missing parentheses after json", options: ["Change 'res.json' to 'res.json()'", "Add 'await' before fetch", "Change .then to async/await", "Add headers to fetch call"], correct: 0 },
  { code: `for (let i = 0; i < 5; i++)\n  console.log(i)\n}`, error: "Missing opening brace for for-loop", options: ["Add '{' after the for condition", "Remove the closing '}'", "Change 'let' to 'var'", "Add semicolon after i++"], correct: 0 },
  { code: `const user = {\n  name: "Alice",\n  age: 30,\n};\nconsole.log(user.name.toUppercase());`, error: "Method name typo: toUppercase instead of toUpperCase", options: ["Change 'toUppercase' to 'toUpperCase'", "Add quotes around user.name", "Use user['name'] instead", "Add 'new' before the string"], correct: 0 },
  { code: `let count = 0;\nfunction increment() {\n  count++;\n}\nincrement();\nconsole.log(count);`, error: "Actually correct — but wait, is it? No, this code works. Let's check: The bug is... none. But the user should pick 'No bug found'.", options: ["No bug — code works correctly", "Add 'return count'", "Use 'const' instead of 'let'", "Move count inside the function"], correct: 0 },
  { code: `document.getElementById('btn').addEventListener('click', handleClick());`, error: "Calling function instead of passing reference", options: ["Remove parentheses: 'handleClick' not 'handleClick()'", "Add 'function' keyword", "Change 'click' to 'onclick'", "Use jQuery instead"], correct: 0 },
  { code: `function multiply(a, b) {\n  return a * b;\n}\nconst result = multiply(5);`, error: "Missing second argument", options: ["Pass second argument: multiply(5, 2)", "Set default: b = 1", "Use arguments object", "Change to arrow function"], correct: 0 },
  { code: `const items = ['a', 'b', 'c'];\nconsole.log(items[3]);`, error: "Array index out of bounds (undefined)", options: ["Use items[items.length - 1] for last item", "Add more items to array", "Use items.at(3)", "Change to items{3}"], correct: 0 },
  { code: `async function getData() {\n  const res = fetch('/api/data');\n  const data = res.json();\n  return data;\n}`, error: "Missing 'await' before fetch and res.json()", options: ["Add 'await' before fetch and res.json()", "Remove 'async' keyword", "Use .then() chaining", "Add 'return' before fetch"], correct: 0 },
  { code: `const num = "5";\nconst result = num + 3;`, error: "String concatenation instead of addition", options: ["Use parseInt(num) before adding", "Change 'const' to 'let'", "Use num.concat(3)", "Add quotes around 3"], correct: 0 },
  { code: `setTimeout(console.log('Hello'), 1000);`, error: "Calling console.log immediately instead of passing function", options: ["Wrap in arrow function: () => console.log('Hello')", "Remove setTimeout", "Use setInterval instead", "Add 'function' keyword"], correct: 0 },
  { code: `const arr = [1, 2, 3];\narr.push(4);\narr = [...arr, 5];`, error: "Reassigning a const variable", options: ["Change 'const arr' to 'let arr'", "Remove the second assignment", "Use arr.concat([5])", "Use var instead"], correct: 0 },
  { code: `function sum(...numbers) {\n  return numbers.reduce((a, b) => a + b);\n}\nsum(1, 2, "3");`, error: "String '3' causes concatenation instead of addition", options: ["Ensure all inputs are numbers before summing", "Remove quotes from '3'", "Use parseFloat in reduce", "All of the above are valid fixes"], correct: 3 },
  { code: `const button = document.querySelector('.btn');\nbutton.style.color = 'red';`, error: "Element might not exist — querySelector returns null", options: ["Check if button exists before styling", "Use getElementById instead", "Add the class to HTML first", "Use button?.style?.color"], correct: 0 },
  { code: `for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}`, error: "Var in loop with setTimeout prints 3, 3, 3 due to closure", options: ["Change 'var' to 'let'", "Use an IIFE", "Use setInterval", "Remove the loop"], correct: 0 },
  { code: `const obj = { name: "test" };\nconst copy = obj;\ncopy.name = "changed";`, error: "Shallow copy — mutates original object", options: ["Use spread: const copy = {...obj}", "Use Object.assign", "Use JSON.parse(JSON.stringify(obj))", "All of the above"], correct: 3 },
  { code: `function greet(name = "User") {\n  return "Hi, " + name;\n}\ngreet(null);`, error: "null bypasses default parameter", options: ["Use name = name ?? 'User' or check explicitly", "Remove the default", "Change null to undefined", "Use typeof check"], correct: 0 },
  { code: `const date = new Date('2024-13-01');\nconsole.log(date.getMonth());`, error: "Invalid month 13 — Date becomes Invalid Date", options: ["Use valid month (0-11)", "Add error handling for invalid dates", "Use a date library like date-fns", "All are valid approaches"], correct: 3 }
];

const TIME_PER_QUESTION = 25;

const DebugChallenge = () => {
  const [phase, setPhase] = useState('title');
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [showResult, setShowResult] = useState(false);
  const [shake, setShake] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const timerRef = useRef(null);

  const handleAnswer = useCallback((index) => {
    clearInterval(timerRef.current);

    if (index === questions[currentQ].correct) {
      setScore(score + 10);
    } else if (index !== -1) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  }, [currentQ, score]);

  useEffect(() => {
    if (started && !showResult) {
      setTimeLeft(TIME_PER_QUESTION);
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleAnswer(-1);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [started, currentQ, showResult, handleAnswer]);

  const handleStart = () => {
    setPhase('playing');
    setStarted(true);
    setStartTime(Date.now());
  };

  const reset = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setStarted(false);
    setPhase('title');
    setShake(false);
  };

  if (showResult) {
    const timeTaken = startTime ? Math.round((Date.now() - startTime) / 1000) : 0;
    const badge = score >= 140 ? '💻 Developer Mind' : score >= 80 ? '🔍 Bug Hunter' : '🐛 Beginner Debugger';
    return (
      <GameResult
        gameName="Debug Challenge"
        score={score}
        maxScore={questions.length * 10}
        timeTaken={timeTaken}
        badge={badge}
        feedback={score >= 140 ? "Excellent debugging skills!" : score >= 80 ? "Good eye for bugs!" : "Keep practicing your debugging!"}
        onPlayAgain={reset}
        onBack={() => window.location.href = '/games'}
      />
    );
  }

  if (phase === 'title') {
    return <GameTitleScreen title="Debug Challenge" emoji="🐛" onComplete={() => setPhase('modal')} />;
  }

  if (phase === 'modal') {
    return (
      <GameModal
        title="Debug Challenge"
        instructions={[
          "Look at the code snippet and identify the bug.",
          "Select the correct fix from the options.",
          "Each question has a timer — think fast!"
        ]}
        timerInfo={`${TIME_PER_QUESTION} seconds per question`}
        scoringRules="Correct fix: +10 points. Wrong or timeout: 0 points."
        onStart={handleStart}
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
        {/* Timer */}
        <div style={{
          position: 'fixed',
          top: '100px',
          right: '30px',
          zIndex: 100,
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: timeLeft <= 5 ? '#ef4444' : 'linear-gradient(135deg, #7FCFA8, #558B71)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#0f172a',
          boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
          transition: 'all 0.3s ease'
        }}>
          {timeLeft}s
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
            Bug {currentQ + 1} of {questions.length}
          </p>
        </div>

        {/* Code Block */}
        <div style={{
          background: '#0f172a',
          borderRadius: '15px',
          padding: '1.5rem',
          marginBottom: '1.5rem',
          fontFamily: 'monospace',
          fontSize: '0.95rem',
          overflowX: 'auto',
          boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
          animation: shake ? 'shake 0.5s ease' : 'none'
        }}>
          <style>{`
            @keyframes shake {
              0%, 100% { transform: translateX(0); }
              25% { transform: translateX(-10px); }
              75% { transform: translateX(10px); }
            }
          `}</style>
          <pre style={{ color: '#98FBCB', margin: 0, whiteSpace: 'pre-wrap' }}>
            {questions[currentQ].code}
          </pre>
        </div>

        {/* Error Hint */}
        <div style={{
          background: 'rgba(239,68,68,0.15)',
          border: '1px solid rgba(239,68,68,0.4)',
          borderRadius: '10px',
          padding: '1rem',
          marginBottom: '2rem',
          color: '#dc2626',
          fontWeight: '500'
        }}>
          ❌ {questions[currentQ].error}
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
                fontSize: '1rem',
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

export default DebugChallenge;

