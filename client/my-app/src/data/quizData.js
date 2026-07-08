export const careerQuizData = [
  // ===== TECH (12 questions) =====
  // CSE
  {
    id: 1, careerId: "cse", skillType: "technical",
    q: "You need to find a bug in a 1000-line file. What's your first move?",
    options: ["Read every line top-to-bottom", "Use binary search / divide and conquer", "Ask a senior immediately", "Comment out half the code and test"],
    correctAnswer: 1
  },
  {
    id: 2, careerId: "cse", skillType: "logical",
    q: "A function runs in O(n²). Which scenario is most likely the cause?",
    options: ["Recursive depth too high", "Nested loops over same dataset", "Too many API calls", "Memory leak in variables"],
    correctAnswer: 1
  },

  // AIML
  {
    id: 3, careerId: "aiml", skillType: "technical",
    q: "A model has 95% training accuracy but 60% test accuracy. What is this called?",
    options: ["Underfitting", "Overfitting", "Bias", "Data leakage"],
    correctAnswer: 1
  },
  {
    id: 4, careerId: "aiml", skillType: "analytical",
    q: "You have labeled customer churn data. Which algorithm fits best?",
    options: ["K-Means Clustering", "Linear Regression", "Logistic Regression", "Apriori"],
    correctAnswer: 2
  },

  // AIDS
  {
    id: 5, careerId: "aids", skillType: "analytical",
    q: "A dataset has 30% missing values in a column. Best approach?",
    options: ["Drop the column entirely", "Fill with mean/median or model-based imputation", "Ignore and train anyway", "Duplicate rows to compensate"],
    correctAnswer: 1
  },

  // Cyber Security
  {
    id: 6, careerId: "cyber", skillType: "technical",
    q: "You find an open port 3389 on a server. What service usually runs here?",
    options: ["SSH", "HTTP", "RDP - Remote Desktop", "FTP"],
    correctAnswer: 2
  },

  // Data Science
  {
    id: 7, careerId: "datascience", skillType: "analytical",
    q: "A correlation of -0.85 between two variables means?",
    options: ["No relationship", "Weak positive relationship", "Strong negative relationship", "Strong positive relationship"],
    correctAnswer: 2
  },

  // IT
  {
    id: 8, careerId: "it", skillType: "technical",
    q: "A user can't access the internet but can ping the gateway. Most likely issue?",
    options: ["Faulty Ethernet cable", "DNS resolution failure", "Wrong subnet mask", "Firewall blocking internal traffic"],
    correctAnswer: 1
  },

  // B.Tech (General)
  {
    id: 9, careerId: "btech", skillType: "technical",
    q: "Which engineering principle explains why bridges have triangular trusses?",
    options: ["Bernoulli's principle", "Triangulation for load distribution", "Ohm's Law", "Thermodynamics"],
    correctAnswer: 1
  },

  // ECE
  {
    id: 10, careerId: "ece", skillType: "technical",
    q: "An op-amp in negative feedback configuration acts primarily as?",
    options: ["Oscillator", "Comparator", "Amplifier with stable gain", "Rectifier"],
    correctAnswer: 2
  },

  // EEE
  {
    id: 11, careerId: "eee", skillType: "technical",
    q: "A 3-phase induction motor runs at 2850 RPM on 50Hz. What is the approximate slip?",
    options: ["1%", "5%", "10%", "15%"],
    correctAnswer: 1
  },

  // Mechanical
  {
    id: 12, careerId: "mech", skillType: "technical",
    q: "In a PV diagram, the area under the curve represents?",
    options: ["Heat transfer", "Work done by the system", "Entropy change", "Internal energy"],
    correctAnswer: 1
  },

  // Civil
  {
    id: 13, careerId: "civil", skillType: "technical",
    q: "M25 grade concrete has a characteristic strength of?",
    options: ["15 MPa", "20 MPa", "25 MPa", "30 MPa"],
    correctAnswer: 2
  },

  // ===== NON-TECH (12 questions) =====
  // Business
  {
    id: 14, careerId: "business", skillType: "communication",
    q: "A product launch is delayed. As project lead, you first?",
    options: ["Blame the team publicly", "Assess impact, communicate to stakeholders, replan", "Hide the delay from management", "Cancel the launch entirely"],
    correctAnswer: 1
  },

  // Commerce
  {
    id: 15, careerId: "commerce", skillType: "analytical",
    q: "If current ratio is 0.8, what does it indicate?",
    options: ["Company has more current assets than liabilities", "Company may struggle to pay short-term obligations", "Company is highly profitable", "Company has no debt"],
    correctAnswer: 1
  },

  // Arts
  {
    id: 16, careerId: "arts", skillType: "creative",
    q: "Analyzing a novel's themes through the author's historical context is called?",
    options: ["Close reading", "New Historicism", "Deconstruction", "Structuralism"],
    correctAnswer: 1
  },

  // Law
  {
    id: 17, careerId: "law", skillType: "logical",
    q: "A contract made under threat of physical harm is?",
    options: ["Valid", "Void", "Voidable", "Illegal but enforceable"],
    correctAnswer: 2
  },

  // Design
  {
    id: 18, careerId: "design", skillType: "creative",
    q: "A mobile app's primary action button should ideally be placed?",
    options: ["Top-left corner", "Top-right corner", "Bottom-center within thumb reach", "Hidden in a menu"],
    correctAnswer: 2
  },

  // Medical
  {
    id: 19, careerId: "medical", skillType: "technical",
    q: "A patient has high fasting blood glucose and HbA1c > 6.5%. Most likely diagnosis?",
    options: ["Hypothyroidism", "Type 2 Diabetes Mellitus", "Hypertension", "Anemia"],
    correctAnswer: 1
  },

  // Government Jobs
  {
    id: 20, careerId: "govt", skillType: "logical",
    q: "All roses are flowers. Some flowers fade quickly. Therefore?",
    options: ["All roses fade quickly", "Some roses may fade quickly", "No roses fade quickly", "Roses are not flowers"],
    correctAnswer: 1
  },

  // Teaching
  {
    id: 21, careerId: "teaching", skillType: "communication",
    q: "A student consistently fails despite effort. Best first response?",
    options: ["Scold the student for not trying hard enough", "Identify learning gaps and adapt teaching method", "Recommend dropping the subject", "Give easier tests to boost confidence"],
    correctAnswer: 1
  },

  // Entrepreneurship
  {
    id: 22, careerId: "entrepreneur", skillType: "analytical",
    q: "Your startup's CAC exceeds LTV. Immediate priority?",
    options: ["Raise more funding", "Reduce CAC or increase LTV before scaling", "Expand to new markets", "Hire more salespeople"],
    correctAnswer: 1
  },

  // ===== MIXED / GENERAL (6 questions) =====
  {
    id: 23, careerId: "cse", skillType: "logical",
    q: "You have two egg identical eggs and a 100-floor building. Find the highest floor eggs won't break with minimum drops in worst case.",
    options: ["100 drops", "50 drops", "14 drops", "10 drops"],
    correctAnswer: 2
  },

  {
    id: 24, careerId: "business", skillType: "analytical",
    q: "Net profit margin is calculated as?",
    options: ["Revenue / Expenses", "(Net Income / Revenue) × 100", "(Revenue - COGS) / Revenue", "Assets - Liabilities"],
    correctAnswer: 1
  },

  {
    id: 25, careerId: "design", skillType: "creative",
    q: "White space in design is primarily used to?",
    options: ["Reduce printing costs", "Improve readability and focus attention", "Fill empty areas with patterns", "Make the design look incomplete"],
    correctAnswer: 1
  },

  {
    id: 26, careerId: "datascience", skillType: "technical",
    q: "Which SQL clause is used to filter grouped results?",
    options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"],
    correctAnswer: 1
  },

  {
    id: 27, careerId: "law", skillType: "communication",
    q: "In a courtroom, 'burden of proof' in criminal cases lies on?",
    options: ["The accused", "The prosecution", "The judge", "The jury"],
    correctAnswer: 1
  },

  {
    id: 28, careerId: "mech", skillType: "technical",
    q: "Which material has the highest carbon content?",
    options: ["Wrought iron", "Cast iron", "Steel", "Stainless steel"],
    correctAnswer: 1
  },

  {
    id: 29, careerId: "arts", skillType: "creative",
    q: "Which color theory term describes colors opposite each other on the wheel?",
    options: ["Analogous", "Complementary", "Triadic", "Monochromatic"],
    correctAnswer: 1
  },

  {
    id: 30, careerId: "cyber", skillType: "logical",
    q: "A URL starts with 'https://'. What does the 'S' stand for?",
    options: ["Simple", "Secure", "Standard", "Server"],
    correctAnswer: 1
  }
];

export const careerNameMap = {
  btech: "B.Tech",
  cse: "CSE",
  aiml: "AIML",
  aids: "AIDS",
  cyber: "Cyber Security",
  datascience: "Data Science",
  it: "IT",
  ece: "ECE",
  eee: "EEE",
  mech: "Mechanical",
  civil: "Civil",
  business: "Business / Management",
  commerce: "Commerce",
  arts: "Arts / Humanities",
  law: "Law",
  design: "Design",
  medical: "Medical",
  govt: "Government Jobs",
  teaching: "Teaching",
  entrepreneur: "Entrepreneurship"
};

export const skillLabels = {
  technical: "Technical Knowledge",
  logical: "Logical Thinking",
  analytical: "Analytical Skills",
  creative: "Creativity",
  communication: "Communication"
};

