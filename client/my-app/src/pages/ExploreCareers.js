import React, { useState } from 'react';

const careers = [
  {
    id: 'developer',
    title: 'Software Developer',
    emoji: '💻',
    daily: 'Write code, debug issues, build features, review code, collaborate with teams.',
    skills: ['Programming (JS/Python/Java)', 'Git & GitHub', 'Problem Solving', 'Data Structures', 'APIs'],
    pros: ['High demand globally', 'Remote work options', 'Creative problem solving', 'Good growth path'],
    cons: ['Can be stressful with deadlines', 'Requires continuous learning', 'Screen time heavy', 'Sitting for long hours'],
    whoShould: 'People who enjoy logic, building things, and solving technical puzzles.',
    whoShouldNot: 'People who dislike sitting, screen time, or abstract thinking.',
    reality: 'You will spend hours debugging code that breaks for seemingly no reason. Patience is essential.',
    learningPath: [
      { name: 'JavaScript Basics', url: 'https://www.youtube.com/watch?v=PkZNo7MFNFg', free: true },
      { name: 'React Course', url: 'https://www.youtube.com/watch?v=bMknfKXIFA8', free: true },
      { name: 'Git & GitHub', url: 'https://www.youtube.com/watch?v=RGOj5yH8evw', free: true }
    ]
  },
  {
    id: 'analyst',
    title: 'Data Analyst',
    emoji: '📊',
    daily: 'Clean data, create reports, build dashboards, find trends, present insights.',
    skills: ['SQL', 'Excel/Sheets', 'Python/R', 'Statistics', 'Data Visualization'],
    pros: ['High business impact', 'Variety of industries', 'Strong job stability', 'Clear metrics for success'],
    cons: ['Data cleaning is tedious', 'Stakeholders may ignore insights', 'Requires business knowledge', 'Can be repetitive'],
    whoShould: 'People who enjoy patterns, numbers, and telling stories with data.',
    whoShouldNot: 'People who find spreadsheets boring or dislike detailed work.',
    reality: '80% of your time will be cleaning messy data. The insights are the reward for the grind.',
    learningPath: [
      { name: 'SQL Basics', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', free: true },
      { name: 'Python for Data', url: 'https://www.youtube.com/watch?v=rfscVS0vtbw', free: true },
      { name: 'Excel Advanced', url: 'https://www.youtube.com/watch?v=Vl0H-qTclOg', free: true }
    ]
  },
  {
    id: 'designer',
    title: 'UI/UX Designer',
    emoji: '🎨',
    daily: 'Create wireframes, design interfaces, user research, prototype testing, collaborate with developers.',
    skills: ['Figma/Sketch', 'Color Theory', 'User Research', 'Prototyping', 'Typography'],
    pros: ['Highly creative', 'See your work used by people', 'Blend of art and psychology', 'Growing demand'],
    cons: ['Subjective feedback can be frustrating', 'Tight deadlines', 'Lots of iteration', 'Must justify every design choice'],
    whoShould: 'People who care about how things look and feel, and enjoy understanding user behavior.',
    whoShouldNot: 'People who get frustrated by vague feedback or dislike iteration.',
    reality: 'Your favorite design will often get rejected. Thick skin and flexibility are crucial.',
    learningPath: [
      { name: 'Figma Tutorial', url: 'https://www.youtube.com/watch?v=FTFaQWZBqQ8', free: true },
      { name: 'UI/UX Basics', url: 'https://www.youtube.com/watch?v=c9Wg6Cb_YlU', free: true },
      { name: 'Color Theory', url: 'https://www.youtube.com/watch?v=_2LLXnUdUIc', free: true }
    ]
  },
  {
    id: 'manager',
    title: 'Product Manager',
    emoji: '📋',
    daily: 'Define product vision, prioritize features, coordinate teams, gather requirements, analyze metrics.',
    skills: ['Communication', 'Strategic Thinking', 'Stakeholder Management', 'Data Analysis', 'Leadership'],
    pros: ['High impact and influence', 'Cross-functional role', 'Leadership growth', 'Big picture thinking'],
    cons: ['Lots of meetings', 'Accountability without authority', 'Conflict resolution', 'Pressure from all sides'],
    whoShould: 'People who enjoy organizing, communicating, and driving outcomes through others.',
    whoShouldNot: 'People who prefer deep individual work or dislike conflict.',
    reality: 'You are the glue that holds everything together. Everyone\'s problems become your problems.',
    learningPath: [
      { name: 'Product Management 101', url: 'https://www.youtube.com/watch?v=3cQVz1ak-Vw', free: true },
      { name: 'Agile & Scrum', url: 'https://www.youtube.com/watch?v=6nMFO_5jFXw', free: true },
      { name: 'User Stories', url: 'https://www.youtube.com/watch?v=apOvF9NVguA', free: true }
    ]
  }
];

export default function ExploreCareers() {
  const [selected, setSelected] = useState(null);

  if (selected) {
    const c = careers.find(x => x.id === selected);
    return (
      <div style={{ minHeight: "100vh", padding: "20px 2rem", background: "linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)", backgroundAttachment: "fixed" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)", borderRadius: "20px", border: "2px solid #7FCFA8", padding: "3rem", boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}>
          <button onClick={() => setSelected(null)} style={{ marginBottom: "1.5rem", padding: "8px 16px", background: "#BFFFED", border: "2px solid #7FCFA8", borderRadius: "8px", cursor: "pointer", color: "#0f172a" }}>
            &larr; Back to Careers
          </button>
          <h1 style={{ color: "#064e3b", marginBottom: "0.5rem" }}>{c.emoji} {c.title}</h1>
          <p style={{ color: "#1e293b", fontSize: "1.1rem", marginBottom: "2rem" }}><strong>What you do daily:</strong> {c.daily}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
            <div style={{ background: "#BFFFED", borderRadius: "12px", padding: "1.5rem", border: "2px solid #7FCFA8" }}>
              <h3 style={{ color: "#064e3b", marginBottom: "1rem" }}>✅ Pros</h3>
              <ul style={{ color: "#1e293b", paddingLeft: "1.2rem" }}>{c.pros.map((p, i) => <li key={i} style={{ marginBottom: "0.5rem" }}>{p}</li>)}</ul>
            </div>
            <div style={{ background: "#98FBCB", borderRadius: "12px", padding: "1.5rem", border: "2px solid #7FCFA8" }}>
              <h3 style={{ color: "#064e3b", marginBottom: "1rem" }}>⚠️ Cons</h3>
              <ul style={{ color: "#1e293b", paddingLeft: "1.2rem" }}>{c.cons.map((p, i) => <li key={i} style={{ marginBottom: "0.5rem" }}>{p}</li>)}</ul>
            </div>
          </div>

          <div style={{ background: "#fff3cd", borderRadius: "12px", padding: "1.5rem", border: "2px solid #ffc107", marginBottom: "2rem" }}>
            <h3 style={{ color: "#856404", marginBottom: "0.5rem" }}>⚠️ Reality Check</h3>
            <p style={{ color: "#856404" }}>{c.reality}</p>
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <h3 style={{ color: "#064e3b", marginBottom: "1rem" }}>🎯 Required Skills</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {c.skills.map((s, i) => (
                <span key={i} style={{ padding: "6px 14px", background: "#7FCFA8", borderRadius: "20px", color: "#0f172a", fontWeight: "600", fontSize: "0.9rem" }}>{s}</span>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <h3 style={{ color: "#064e3b", marginBottom: "1rem" }}>📚 Learning Path</h3>
            <div style={{ display: "grid", gap: "0.8rem" }}>
              {c.learningPath.map((item, i) => (
                <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" style={{ display: "block", padding: "1rem 1.5rem", background: "#BFFFED", borderRadius: "10px", border: "2px solid #7FCFA8", color: "#0f172a", textDecoration: "none", transition: "all 0.3s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#7FCFA8"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#BFFFED"; }}>
                  {item.name} {item.free && <span style={{ color: "#558B71", fontWeight: "bold" }}>(Free)</span>}
                </a>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            <div style={{ background: "#d4edda", borderRadius: "12px", padding: "1.5rem", border: "2px solid #28a745" }}>
              <h4 style={{ color: "#155724", marginBottom: "0.5rem" }}>✅ Who Should Choose This</h4>
              <p style={{ color: "#155724" }}>{c.whoShould}</p>
            </div>
            <div style={{ background: "#f8d7da", borderRadius: "12px", padding: "1.5rem", border: "2px solid #dc3545" }}>
              <h4 style={{ color: "#721c24", marginBottom: "0.5rem" }}>❌ Who Should NOT Choose This</h4>
              <p style={{ color: "#721c24" }}>{c.whoShouldNot}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", padding: "20px 2rem", background: "linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)", backgroundAttachment: "fixed" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ color: "#064e3b", fontSize: "3rem", marginBottom: "0.5rem" }}>🔍 Explore Careers</h1>
        <p style={{ color: "#1e293b", fontSize: "1.2rem" }}>Understand what each career really looks like — not just the highlights.</p>
        <p style={{ color: "#558B71", fontSize: "1rem", marginTop: "0.5rem", fontStyle: "italic" }}>
          "High salary without interest = burnout 🚫 | Right skills + passion = long-term success ✅"
        </p>
      </div>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
        {careers.map(c => (
          <button key={c.id} onClick={() => setSelected(c.id)} style={{ textAlign: "left", padding: "2rem", background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)", borderRadius: "20px", border: "2px solid #7FCFA8", cursor: "pointer", transition: "all 0.3s ease", boxShadow: "0 8px 25px rgba(0,0,0,0.08)" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.borderColor = "#558B71"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "#7FCFA8"; }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>{c.emoji}</div>
            <h2 style={{ color: "#064e3b", marginBottom: "0.5rem" }}>{c.title}</h2>
            <p style={{ color: "#1e293b", fontSize: "0.95rem" }}>{c.daily.substring(0, 80)}...</p>
            <span style={{ display: "inline-block", marginTop: "1rem", color: "#558B71", fontWeight: "bold" }}>Learn more &rarr;</span>
          </button>
        ))}
      </div>
    </div>
  );
}
