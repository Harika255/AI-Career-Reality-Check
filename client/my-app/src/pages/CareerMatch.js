import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const skillGapData = {
  'Software Developer': {
    missingSkills: ['Git & GitHub', 'System Design', 'Testing', 'CI/CD'],
    resources: [
      { name: 'Git & GitHub Course', url: 'https://www.youtube.com/watch?v=RGOj5yH8evw' },
      { name: 'System Design Primer', url: 'https://www.youtube.com/watch?v=ZgdS0EUmn70' },
      { name: 'Unit Testing Guide', url: 'https://www.youtube.com/watch?v=Jv2uxzhPFl4' }
    ],
    similarCareers: ['DevOps Engineer', 'Mobile Developer', 'Backend Engineer'],
    nextSteps: [
      'Build 3 real projects and push to GitHub',
      'Learn system design basics (load balancers, databases, caching)',
      'Practice data structures & algorithms daily for 30 minutes',
      'Contribute to open source projects'
    ]
  },
  'Data Analyst': {
    missingSkills: ['Advanced SQL', 'Python Pandas', 'Statistics', 'Tableau/PowerBI'],
    resources: [
      { name: 'Advanced SQL', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY' },
      { name: 'Pandas Tutorial', url: 'https://www.youtube.com/watch?v=vmEHCJofslg' },
      { name: 'Statistics for Data Science', url: 'https://www.youtube.com/watch?v=xxpc-HPKN28' }
    ],
    similarCareers: ['Data Engineer', 'Business Analyst', 'Data Scientist'],
    nextSteps: [
      'Complete Kaggle Learn courses',
      'Build a portfolio with 2 data analysis projects',
      'Learn Tableau or PowerBI with real datasets',
      'Practice SQL on LeetCode and HackerRank'
    ]
  },
  'UI/UX Designer': {
    missingSkills: ['User Research', 'Design Systems', 'Accessibility', 'Prototyping'],
    resources: [
      { name: 'User Research Methods', url: 'https://www.youtube.com/watch?v=8DZSg8Jd2G8' },
      { name: 'Design Systems', url: 'https://www.youtube.com/watch?v=W3C1aE_Pwfw' },
      { name: 'Web Accessibility', url: 'https://www.youtube.com/watch?v=3f31oufqFSM' }
    ],
    similarCareers: ['Product Designer', 'UX Researcher', 'Interaction Designer'],
    nextSteps: [
      'Redesign a popular app and document your process',
      'Build a case study with user research, wireframes, and prototypes',
      'Learn about accessibility guidelines (WCAG)',
      'Join design communities on Discord/Slack'
    ]
  },
  'Product Manager': {
    missingSkills: ['Data Analysis', 'Stakeholder Communication', 'Roadmapping', 'User Stories'],
    resources: [
      { name: 'Product Analytics', url: 'https://www.youtube.com/watch?v=Ap2j1LQOR5g' },
      { name: 'Communication Skills', url: 'https://www.youtube.com/watch?v=4B65qSfKnZU' },
      { name: 'Agile Roadmapping', url: 'https://www.youtube.com/watch?v=qQePrDnqmXY' }
    ],
    similarCareers: ['Project Manager', 'Business Analyst', 'Startup Founder'],
    nextSteps: [
      'Read "Inspired" by Marty Cagan',
      'Create a product spec for a feature you wish existed',
      'Practice data-driven decision making with real metrics',
      'Shadow a PM for a day if possible'
    ]
  }
};

export default function CareerMatch() {
  const [results, setResults] = useState([]);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [skillRatings, setSkillRatings] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('careerResults');
    if (stored) setResults(JSON.parse(stored));
  }, []);

  const career = selectedCareer || (results.length > 0 ? results[results.length - 1].career.split(' ')[0] + ' ' + results[results.length - 1].career.split(' ')[1] : 'Software Developer');
  const cleanCareer = career.replace(/\s*👨‍💻|\s*📊|\s*🎨/g, '').trim();
  const data = skillGapData[cleanCareer] || skillGapData['Software Developer'];

  const handleSkillRate = (skill, rating) => {
    setSkillRatings(prev => ({ ...prev, [skill]: rating }));
  };

  const saveActionPlan = () => {
    const plan = {
      career: cleanCareer,
      skillRatings,
      timestamp: new Date().toISOString()
    };
    const existing = JSON.parse(localStorage.getItem('actionPlans') || '[]');
    existing.push(plan);
    localStorage.setItem('actionPlans', JSON.stringify(existing));
    alert('Action plan saved to your profile!');
  };

  return (
    <div style={{ minHeight: "100vh", padding: "20px 2rem", background: "linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)", backgroundAttachment: "fixed" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)", borderRadius: "20px", border: "2px solid #7FCFA8", padding: "3rem", boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}>
        <button onClick={() => navigate('/dashboard')} style={{ marginBottom: "1.5rem", padding: "8px 16px", background: "#BFFFED", border: "2px solid #7FCFA8", borderRadius: "8px", cursor: "pointer", color: "#0f172a" }}>
          &larr; Back to Dashboard
        </button>

        <h1 style={{ color: "#064e3b", marginBottom: "0.5rem" }}>🎯 Career Match Report</h1>
        <p style={{ color: "#1e293b", fontSize: "1.1rem", marginBottom: "2rem" }}>
          Based on your quiz results, your best match is: <strong style={{ color: "#558B71" }}>{cleanCareer}</strong>
        </p>

        {/* Skill Gap Analysis */}
        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "#064e3b", marginBottom: "1rem" }}>📊 Skill Gap Analysis</h2>
          <p style={{ color: "#1e293b", marginBottom: "1rem" }}>
            Rate your confidence (1-5) in each skill. Be honest — this helps build a realistic action plan.
          </p>
          <div style={{ display: "grid", gap: "1rem" }}>
            {data.missingSkills.map((skill, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem", background: "#BFFFED", borderRadius: "10px", border: "2px solid #7FCFA8" }}>
                <span style={{ color: "#0f172a", fontWeight: "600" }}>{skill}</span>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {[1, 2, 3, 4, 5].map(r => (
<button key={r} onClick={() => handleSkillRate(skill, r)}
                      style={{
                        width: "32px", height: "32px", borderRadius: "50%", border: "2px solid " + (skillRatings[skill] >= r ? "#558B71" : "#7FCFA8"),
                        background: skillRatings[skill] >= r ? "#558B71" : "#BFFFED",
                        color: "#0f172a",
                        cursor: "pointer", fontWeight: "bold", transition: "all 0.2s"
                      }}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "#064e3b", marginBottom: "1rem" }}>📚 Resources to Bridge the Gap</h2>
          <div style={{ display: "grid", gap: "0.8rem" }}>
            {data.resources.map((res, i) => (
              <a key={i} href={res.url} target="_blank" rel="noopener noreferrer" style={{ display: "block", padding: "1rem 1.5rem", background: "#98FBCB", borderRadius: "10px", border: "2px solid #7FCFA8", color: "#0f172a", textDecoration: "none", transition: "all 0.3s ease" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#7FCFA8"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#98FBCB"; }}>
                {res.name} <span style={{ color: "#558B71" }}>&rarr; Watch Free</span>
              </a>
            ))}
          </div>
        </div>

        {/* Similar Careers */}
        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "#064e3b", marginBottom: "1rem" }}>🔄 Similar Careers to Explore</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem" }}>
            {data.similarCareers.map((c, i) => (
              <span key={i} style={{ padding: "8px 16px", background: "#7FCFA8", borderRadius: "20px", color: "#0f172a", fontWeight: "600" }}>{c}</span>
            ))}
          </div>
        </div>

        {/* Action Plan */}
        <div style={{ background: "#d4edda", borderRadius: "15px", padding: "2rem", border: "2px solid #28a745", marginBottom: "2rem" }}>
          <h2 style={{ color: "#155724", marginBottom: "1rem" }}>📋 30-Day Action Plan</h2>
          <ol style={{ color: "#155724", paddingLeft: "1.2rem" }}>
            {data.nextSteps.map((step, i) => (
              <li key={i} style={{ marginBottom: "0.8rem", lineHeight: 1.5 }}>{step}</li>
            ))}
          </ol>
        </div>

        {/* Save Button */}
        <div style={{ textAlign: "center" }}>
          <button onClick={saveActionPlan} style={{ padding: "14px 32px", background: "#558B71", color: "#0f172a", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", fontSize: "1.1rem", boxShadow: "0 8px 20px rgba(85,139,113,0.3)", transition: "all 0.3s ease" }}
            onMouseEnter={e => { e.currentTarget.style.background = "#3f6f59"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#558B71"; }}>
            💾 Save My Action Plan
          </button>
          <p style={{ color: "#558B71", fontSize: "0.9rem", marginTop: "0.5rem" }}>Access this anytime in your Profile Dashboard</p>
        </div>
      </div>
    </div>
  );
}
