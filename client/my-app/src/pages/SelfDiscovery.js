import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const questions = [
  { id: 1, text: "Do you enjoy solving logical puzzles?", category: "analytical" },
  { id: 2, text: "Do you like creating visual designs?", category: "creative" },
  { id: 3, text: "Do you prefer working with technology?", category: "technical" },
  { id: 4, text: "Do you enjoy talking to people?", category: "communication" },
  { id: 5, text: "Do you like analyzing data?", category: "analytical" },
  { id: 6, text: "Do you enjoy writing or creating content?", category: "creative" },
  { id: 7, text: "Do you prefer fixing technical issues?", category: "technical" },
  { id: 8, text: "Do you enjoy leading discussions?", category: "communication" },
  { id: 9, text: "Do you like breaking problems into parts?", category: "analytical" },
  { id: 10, text: "Do you enjoy drawing or design?", category: "creative" },
  { id: 11, text: "Do you get excited about new software?", category: "technical" },
  { id: 12, text: "Do you understand others feelings easily?", category: "communication" },
  { id: 13, text: "Do you enjoy math and statistics?", category: "analytical" },
  { id: 14, text: "Do you like choosing colors and styles?", category: "creative" },
  { id: 15, text: "Do you prefer building over planning?", category: "technical" },
  { id: 16, text: "Do you enjoy teaching others?", category: "communication" },
  { id: 17, text: "Do you like researching information?", category: "analytical" },
  { id: 18, text: "Do you enjoy photography or video?", category: "creative" },
  { id: 19, text: "Do you prefer coding over reports?", category: "technical" },
  { id: 20, text: "Do you enjoy persuading people?", category: "communication" }
];

const careerMap = {
  technical: { career: "Software Developer", desc: "You enjoy building and coding." },
  creative: { career: "UI/UX Designer", desc: "You have a strong design sense." },
  analytical: { career: "Data Analyst", desc: "You love data and logic." },
  communication: { career: "Product Manager", desc: "You excel at communication." }
};

export default function SelfDiscovery() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (value) => {
    const a = { ...answers, [questions[current].id]: { value, category: questions[current].category } };
    setAnswers(a);
    if (current < questions.length - 1) setCurrent(current + 1);
    else setShowResult(true);
  };

  if (showResult) {
    const scores = { technical: 0, creative: 0, analytical: 0, communication: 0 };
    Object.values(answers).forEach(a => { scores[a.category] += a.value; });
    const maxScore = Math.max(...Object.values(scores));
    const dominant = Object.keys(scores).find(k => scores[k] === maxScore);

    return (
      <div style={{ minHeight: "100vh", padding: "20px 2rem", background: "linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)", backgroundAttachment: "fixed" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)", borderRadius: "20px", border: "2px solid #7FCFA8", padding: "3rem", boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}>
          <h1 style={{ color: "#064e3b", textAlign: "center", marginBottom: "2rem" }}>Your Self-Discovery Results</h1>
          {Object.entries(scores).map(([cat, score]) => {
            const pct = (score / 20) * 100;
            return (
              <div key={cat} style={{ marginBottom: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
                  <span style={{ textTransform: "capitalize", fontWeight: "600", color: "#0f172a" }}>{cat}</span>
                  <span style={{ color: "#558B71", fontWeight: "bold" }}>{score}/20</span>
                </div>
                <div style={{ width: "100%", height: "20px", background: "rgba(255,255,255,0.5)", borderRadius: "10px", overflow: "hidden" }}>
                  <div style={{ width: pct + "%", height: "100%", background: "linear-gradient(90deg, #7FCFA8, #558B71)", borderRadius: "10px", transition: "width 1s ease" }} />
                </div>
              </div>
            );
          })}
          <div style={{ background: "#BFFFED", borderRadius: "15px", padding: "2rem", textAlign: "center", border: "2px solid #558B71", marginTop: "1.5rem" }}>
            <h2 style={{ color: "#064e3b", marginBottom: "1rem" }}>Recommended: {careerMap[dominant].career}</h2>
            <p style={{ color: "#1e293b", fontSize: "1.1rem" }}>{careerMap[dominant].desc}</p>
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => navigate("/career-match")} style={{ padding: "14px 28px", background: "#558B71", color: "#0f172a", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", fontSize: "1rem" }}>View Career Match</button>
            <button onClick={() => navigate("/explore-careers")} style={{ padding: "14px 28px", background: "#7FCFA8", color: "#0f172a", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", fontSize: "1rem" }}>Explore Careers</button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[current];
  const progress = ((current) / questions.length) * 100;

  return (
    <div style={{ minHeight: "100vh", padding: "20px 2rem", background: "linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)", backgroundAttachment: "fixed", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ maxWidth: "700px", width: "100%", background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)", borderRadius: "20px", border: "2px solid #7FCFA8", padding: "3rem", boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}>
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ width: "100%", height: "8px", background: "rgba(255,255,255,0.5)", borderRadius: "10px", overflow: "hidden" }}>
            <div style={{ width: progress + "%", height: "100%", background: "linear-gradient(90deg, #558B71, #7FCFA8)", borderRadius: "10px", transition: "width 0.3s ease" }} />
          </div>
          <p style={{ textAlign: "center", marginTop: "0.5rem", color: "#1e293b" }}>Question {current + 1} of {questions.length}</p>
        </div>
        <h2 style={{ color: "#064e3b", marginBottom: "2rem", fontSize: "1.5rem", textAlign: "center" }}>{q.text}</h2>
        <div style={{ display: "grid", gap: "1rem" }}>
          {[{ label: "Strongly Agree", value: 4 }, { label: "Agree", value: 3 }, { label: "Neutral", value: 2 }, { label: "Disagree", value: 1 }, { label: "Strongly Disagree", value: 0 }].map(opt => (
            <button key={opt.value} onClick={() => handleAnswer(opt.value)} style={{ padding: "1rem 1.5rem", background: "#BFFFED", border: "2px solid #7FCFA8", borderRadius: "12px", color: "#0f172a", fontSize: "1rem", cursor: "pointer", textAlign: "left", transition: "all 0.3s ease" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#7FCFA8"; e.currentTarget.style.borderColor = "#558B71"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#BFFFED"; e.currentTarget.style.borderColor = "#7FCFA8"; }}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
