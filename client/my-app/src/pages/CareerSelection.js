import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const careers = [
  {
    category: 'TECH',
    items: [
      { id: 'btech', name: 'B.Tech', icon: '🔧', desc: 'General engineering foundation for multiple tech paths' },
      { id: 'cse', name: 'CSE', icon: '💻', desc: 'Computer Science & Software development focused' },
      { id: 'aiml', name: 'AIML', icon: '🤖', desc: 'Artificial Intelligence & Machine Learning' },
      { id: 'aids', name: 'AIDS', icon: '📊', desc: 'AI & Data Science specialization' },
      { id: 'cyber', name: 'Cyber Security', icon: '🔒', desc: 'Network security & ethical hacking' },
      { id: 'datascience', name: 'Data Science', icon: '📈', desc: 'Data analytics, statistics & visualization' },
      { id: 'it', name: 'IT', icon: '🌐', desc: 'Information Technology & infrastructure' },
    ]
  },
  {
    category: 'CORE',
    items: [
      { id: 'ece', name: 'ECE', icon: '⚡', desc: 'Electronics & Communication Engineering' },
      { id: 'eee', name: 'EEE', icon: '🔌', desc: 'Electrical & Electronics Engineering' },
      { id: 'mech', name: 'Mechanical', icon: '⚙️', desc: 'Design, manufacturing & thermal systems' },
      { id: 'civil', name: 'Civil', icon: '🏗️', desc: 'Construction, structural & infrastructure design' },
    ]
  },
  {
    category: 'NON-TECH',
    items: [
      { id: 'business', name: 'Business / Management', icon: '💼', desc: 'BBA, MBA & corporate leadership' },
      { id: 'commerce', name: 'Commerce', icon: '📒', desc: 'B.Com, finance & accounting' },
      { id: 'arts', name: 'Arts / Humanities', icon: '🎭', desc: 'Literature, psychology & social sciences' },
      { id: 'law', name: 'Law', icon: '⚖️', desc: 'Legal studies & judiciary' },
      { id: 'design', name: 'Design', icon: '🎨', desc: 'UI/UX, fashion & graphic design' },
      { id: 'medical', name: 'Medical', icon: '🩺', desc: 'MBBS, BDS, Nursing & healthcare' },
      { id: 'govt', name: 'Government Jobs', icon: '🏛️', desc: 'Civil services, banking & public sector' },
      { id: 'teaching', name: 'Teaching', icon: '📖', desc: 'Education, training & academia' },
      { id: 'entrepreneur', name: 'Entrepreneurship', icon: '🚀', desc: 'Startups, business ownership & innovation' },
    ]
  }
];

const CareerSelection = () => {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const handleSelect = (career) => {
    setSelected(career);
    localStorage.setItem('career', JSON.stringify(career));
  };

  const handleStartQuiz = () => {
    if (selected) {
      navigate('/quiz');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      padding: '20px 2rem',
      background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
      backgroundAttachment: 'fixed'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#064e3b', marginBottom: '0.5rem' }}>
          🎯 Choose Your Career Path
        </h1>
        <p style={{ color: '#1e293b', fontSize: '1.2rem' }}>
          Select a career field to get a personalized quiz
        </p>
      </div>

      {careers.map((group) => (
        <div key={group.category} style={{ marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: '1.5rem',
            color: '#064e3b',
            marginBottom: '1.5rem',
            textAlign: 'center',
            textTransform: 'uppercase',
            letterSpacing: '2px'
          }}>
            {group.category}
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem',
            maxWidth: '1400px',
            margin: '0 auto'
          }}>
            {group.items.map((career) => {
              const isSelected = selected?.id === career.id;
              return (
                <button
                  key={career.id}
                  onClick={() => handleSelect(career)}
                  style={{
                    padding: '1.5rem',
                    borderRadius: '15px',
                    border: isSelected ? '3px solid #558B71' : '2px solid #7FCFA8',
                    background: isSelected ? '#7FCFA8' : 'rgba(255,255,255,0.6)',
                    backdropFilter: 'blur(10px)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s ease',
                    boxShadow: isSelected
                      ? '0 12px 35px rgba(85,139,113,0.4)'
                      : '0 8px 25px rgba(0,0,0,0.08)',
                    transform: isSelected ? 'scale(1.03)' : 'scale(1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.transform = 'scale(1.03)';
                      e.currentTarget.style.boxShadow = '0 12px 35px rgba(127,207,168,0.3)';
                      e.currentTarget.style.borderColor = '#558B71';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.08)';
                      e.currentTarget.style.borderColor = '#7FCFA8';
                    }
                  }}
                >
                  <div style={{ fontSize: '2.5rem' }}>{career.icon}</div>
                  <h3 style={{
                    color: '#064e3b',
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    margin: 0
                  }}>
                    {career.name}
                  </h3>
                  <p style={{ color: '#1e293b', fontSize: '0.9rem', margin: 0, lineHeight: 1.4 }}>
                    {career.desc}
                  </p>
                  {isSelected && (
                    <div style={{
                      marginTop: '0.5rem',
                      padding: '4px 12px',
                      background: '#558B71',
                      color: '#0f172a',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      display: 'inline-block',
                      alignSelf: 'flex-start'
                    }}>
                      ✓ Selected
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Start Quiz Button */}
      <div style={{ textAlign: 'center', marginTop: '2rem', marginBottom: '4rem' }}>
        {selected ? (
          <div>
            <p style={{ color: '#1e293b', fontSize: '1.1rem', marginBottom: '1rem' }}>
              Ready to test your fit for <strong style={{ color: '#064e3b' }}>{selected.name}</strong>?
            </p>
            <button
              onClick={handleStartQuiz}
              style={{
                padding: '16px 48px',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                borderRadius: '12px',
                border: 'none',
                background: '#558B71',
                color: '#0f172a',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(85,139,113,0.4)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#3f6f59';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#558B71';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              ▶ Start Quiz for {selected.name}
            </button>
          </div>
        ) : (
          <p style={{ color: '#1e293b', fontSize: '1.1rem' }}>
            👆 Select a career above to continue
          </p>
        )}
      </div>
    </div>
  );
};

export default CareerSelection;

