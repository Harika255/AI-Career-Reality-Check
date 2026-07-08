import React from 'react';

const LearningResources = () => {
  const careerBasedPaths = {
    'Software Developer': [
      { title: 'JavaScript Mastery', url: 'https://www.youtube.com/watch?v=PkZNo7MFNFg', icon: '💻' },
      { title: 'React Full Course', url: 'https://www.youtube.com/watch?v=bMknfKXIFA8', icon: '⚛️' },
      { title: 'Node.js Backend', url: 'https://www.youtube.com/watch?v=Oe421EPjeBE', icon: '🟢' },
      { title: 'TypeScript Beginner Course', url: 'https://www.youtube.com/watch?v=gieEQFIfgYc', icon: '📘' },
      { title: 'Data Structures & Algorithms', url: 'https://www.youtube.com/watch?v=8hly31xKli0', icon: '🧩' },
      { title: 'Git & GitHub Crash Course', url: 'https://www.youtube.com/watch?v=RGOj5yH8evw', icon: '🐙' },
      { title: 'System Design Primer', url: 'https://www.youtube.com/watch?v=MbjObHmDbzg', icon: '🏗️' },
      { title: 'FreeCodeCamp Full Stack', url: 'https://www.freecodecamp.org/', icon: '🔥' }
    ],
    'Data Analyst': [
      { title: 'SQL for Beginners', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', icon: '🗃️' },
      { title: 'Python Data Analysis', url: 'https://www.youtube.com/watch?v=vmEHCJofslg', icon: '🐍' },
      { title: 'PowerBI Dashboards', url: 'https://www.youtube.com/watch?v=3u7MQz1EyPY', icon: '📊' },
      { title: 'Excel for Data Analysis', url: 'https://www.youtube.com/watch?v=Vl0H-qTclOg', icon: '📑' },
      { title: 'Statistics & Probability (Khan Academy)', url: 'https://www.khanacademy.org/math/statistics-probability', icon: '📐' },
      { title: 'Tableau Free Training', url: 'https://www.tableau.com/learn/training', icon: '📈' },
      { title: 'R Programming for Beginners', url: 'https://www.youtube.com/watch?v=_V8eKsto3Ug', icon: '📉' },
      { title: 'Google Data Analytics Certificate', url: 'https://www.coursera.org/professional-certificates/google-data-analytics', icon: '🔍' }
    ],
    'UI/UX Designer': [
      { title: 'Figma Complete Guide', url: 'https://www.youtube.com/watch?v=FTFaQWZBqQ8', icon: '🎨' },
      { title: 'UX Research Basics', url: 'https://www.youtube.com/watch?v=8DZSg8Jd2G8', icon: '🔍' },
      { title: 'Design Systems 101', url: 'https://www.youtube.com/watch?v=W3C1aE_Pwfw', icon: '📐' },
      { title: 'Adobe XD Essentials', url: 'https://www.youtube.com/watch?v=WEvMpZOUaXg', icon: '✏️' },
      { title: 'Accessibility in Design (Google)', url: 'https://web.dev/accessibility/', icon: '♿' },
      { title: 'Prototyping & Wireframing', url: 'https://www.youtube.com/watch?v=qpH7-KFWZKA', icon: '📋' },
      { title: 'Color Theory for Designers', url: 'https://www.youtube.com/watch?v=AvgCkHrcj90', icon: '🌈' },
      { title: 'Google UX Design Certificate', url: 'https://www.coursera.org/professional-certificates/google-ux-design', icon: '🏆' }
    ],
    'Product Manager': [
      { title: 'Product Management Fundamentals', url: 'https://www.youtube.com/watch?v=3cQVz1ak-Vw', icon: '📋' },
      { title: 'Agile & Scrum', url: 'https://www.youtube.com/watch?v=6nMFO_5jFXw', icon: '🔄' },
      { title: 'Data-Driven Product Decisions', url: 'https://www.youtube.com/watch?v=Ap2j1LQOR5g', icon: '📈' },
      { title: 'User Stories & Requirements', url: 'https://www.youtube.com/watch?v=Du2Tshv1-1s', icon: '📝' },
      { title: 'Product Roadmapping', url: 'https://www.youtube.com/watch?v=1tG4FfwqqU8', icon: '🗺️' },
      { title: 'A/B Testing Basics', url: 'https://www.youtube.com/watch?v=zfm6eP2e3m8', icon: '🧪' },
      { title: 'Google Project Management Certificate', url: 'https://www.coursera.org/professional-certificates/google-project-management', icon: '⭐' }
    ],
    'Cybersecurity Analyst': [
      { title: 'Cybersecurity Full Course', url: 'https://www.youtube.com/watch?v=U_P23SqJaDc', icon: '🔒' },
      { title: 'Ethical Hacking for Beginners', url: 'https://www.youtube.com/watch?v=3Kq1MIfTWCE', icon: '🐱‍💻' },
      { title: 'CompTIA Security+ Training', url: 'https://www.youtube.com/watch?v=KiEptGbnEBc', icon: '🛡️' },
      { title: 'Network Security Basics', url: 'https://www.youtube.com/watch?v=E03gh1huvW4', icon: '🌐' },
      { title: 'Google Cybersecurity Certificate', url: 'https://www.coursera.org/professional-certificates/google-cybersecurity', icon: '🔐' }
    ],
    'Cloud Engineer': [
      { title: 'AWS Beginner Full Course', url: 'https://www.youtube.com/watch?v=3hLmDS179YE', icon: '☁️' },
      { title: 'Microsoft Azure Fundamentals', url: 'https://www.youtube.com/watch?v=5abffC-K40c', icon: '🔷' },
      { title: 'Google Cloud Platform Basics', url: 'https://www.youtube.com/watch?v=JaDm2U1Kxb0', icon: '🔶' },
      { title: 'Docker & Kubernetes FreeCodeCamp', url: 'https://www.youtube.com/watch?v=Wf2eSG3owoU', icon: '🐳' },
      { title: 'Terraform Infrastructure as Code', url: 'https://www.youtube.com/watch?v=SLB_c_ayRMo', icon: '🏗️' }
    ],
    'AI/ML Engineer': [
      { title: 'Machine Learning by Andrew Ng (Coursera)', url: 'https://www.coursera.org/learn/machine-learning', icon: '🧠' },
      { title: 'Deep Learning Specialization', url: 'https://www.coursera.org/specializations/deep-learning', icon: '🔥' },
      { title: 'TensorFlow Full Tutorial', url: 'https://www.youtube.com/watch?v=tPYj3fFJGjk', icon: '📊' },
      { title: 'PyTorch for Beginners', url: 'https://www.youtube.com/watch?v=OIenNRt2bjg', icon: '🔥' },
      { title: 'Harvard CS50 AI with Python', url: 'https://cs50.harvard.edu/ai/2024/', icon: '🎓' },
      { title: 'Fast.ai Practical Deep Learning', url: 'https://www.fast.ai/', icon: '⚡' }
    ],
    'Digital Marketer': [
      { title: 'Google Digital Marketing Certificate', url: 'https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce', icon: '📣' },
      { title: 'SEO Complete Guide', url: 'https://www.youtube.com/watch?v=xsVTqzratPs', icon: '🔎' },
      { title: 'Social Media Marketing Free Course', url: 'https://www.youtube.com/watch?v=yKVInQG+QZg', icon: '📱' },
      { title: 'Content Marketing 101', url: 'https://www.youtube.com/watch?v=UQ8Wj7bDXPA', icon: '✍️' },
      { title: 'Google Analytics 4 Training', url: 'https://analytics.google.com/analytics/academy/', icon: '📈' }
    ],
    'Project Manager': [
      { title: 'Google Project Management Certificate', url: 'https://www.coursera.org/professional-certificates/google-project-management', icon: '📁' },
      { title: 'Agile Project Management', url: 'https://www.youtube.com/watch?v=gzAiISJRk UM', icon: '🔄' },
      { title: 'PMP Exam Prep Free', url: 'https://www.youtube.com/watch?v=eiJ1J_1mX9s', icon: '🎓' },
      { title: 'Jira for Beginners', url: 'https://www.youtube.com/watch?v=8T8I8S2D64Q', icon: '📋' },
      { title: 'Risk Management Basics', url: 'https://www.youtube.com/watch?v=bO17_4R6S3M', icon: '⚠️' }
    ]
  };

  function getCareerPath() {
    const results = JSON.parse(localStorage.getItem('careerResults') || '[]');
    if (results.length === 0) return null;
    const lastCareer = results[results.length - 1].career;
    const clean = lastCareer.replace(/\s*👨‍💻|\s*📊|\s*🎨/g, '').trim();
    return careerBasedPaths[clean] || null;
  }

  const resources = [
    {
      title: 'Frontend Development',
      icon: '🌐',
      url: 'https://www.youtube.com/watch?v=4UZrsTqkcW4',
      desc: 'React Complete Course (FreeCodeCamp)'
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      url: 'https://www.youtube.com/watch?v=7CqJlxOgApI',
      desc: 'Node.js & Express Tutorial'
    },
    {
      title: 'Data Science',
      icon: '📊',
      url: 'https://www.youtube.com/watch?v=ua-CiD60-C8',
      desc: 'Python Data Science (freeCodeCamp)'
    },
    {
      title: 'UI/UX Design',
      icon: '🎨',
      url: 'https://www.youtube.com/watch?v=2af0doO0Xxk',
      desc: 'Figma Complete Tutorial'
    },
    {
      title: 'Full Stack DevOps',
      icon: '🚀',
      url: 'https://www.youtube.com/watch?v=6g3yb_8r6vQ',
      desc: 'Docker & Kubernetes Crash Course'
    }
  ];

  return (
    <div style={{
padding: '20px 2rem 2rem',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #BFFFED, #98FBCB, #7FCFA8, #558B71)',
      backgroundAttachment: 'fixed'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#064e3b' }}>
          📚 Learning Resources
        </h1>
        <p style={{ color: '#1e293b', fontSize: '1.2rem' }}>Free courses & tutorials for your career path</p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {resources.map((resource, index) => (
            <a
              key={index}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: 'none',
                display: 'block',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                padding: '2.5rem 2rem',
                textAlign: 'center',
                background: '#98FBCB',
                border: '2px solid #7FCFA8',
                borderRadius: '15px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                color: '#0f172a'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.borderColor = '#558B71';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.borderColor = '#7FCFA8';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
              }}
              >
                <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                  {resource.icon}
                </div>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#064e3b' }}>
                  {resource.title}
                </h3>
                <p style={{ color: '#1e293b', marginBottom: '1rem' }}>
                  {resource.desc}
                </p>
              </div>
            </a>
          ))}
        </div>

        {(() => {
          const path = getCareerPath();
          if (!path) return (
            <div style={{ textAlign: 'center', marginTop: '4rem', padding: '2rem', background: 'rgba(255,255,255,0.5)', borderRadius: '15px', border: '2px dashed #7FCFA8' }}>
              <h2 style={{ color: '#064e3b' }}>Personalized Path</h2>
              <p style={{ color: '#1e293b' }}>Take the career quiz first to get a personalized learning path!</p>
              <a href="/quiz" style={{ display: 'inline-block', marginTop: '1rem', padding: '12px 24px', background: '#558B71', color: '#0f172a', borderRadius: '10px', textDecoration: 'none', fontWeight: 'bold' }}>Take Quiz</a>
            </div>
          );
          return (
            <div style={{ marginTop: '4rem' }}>
              <h2 style={{ color: '#064e3b', textAlign: 'center', marginBottom: '2rem' }}>Your Personalized Learning Path</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {path.map((item, i) => (
                  <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" style={{ display: 'block', padding: '2rem', background: '#BFFFED', borderRadius: '15px', border: '2px solid #7FCFA8', textDecoration: 'none', color: '#0f172a', textAlign: 'center', transition: 'all 0.3s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#7FCFA8'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#BFFFED'; }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{item.icon}</div>
                    <h3 style={{ color: '#064e3b' }}>{item.title}</h3>
                    <span style={{ color: '#558B71', fontWeight: 'bold' }}>Watch Free &rarr;</span>
                  </a>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};

export default LearningResources;

