# AI Career Reality Check - Complete Implementation Plan

**Current Status:** Full structure exists. Login stuck on loading (fetch/backend issue or auth sync)

**Detailed Plan:**

## 1. 🔍 DIAGNOSE Login Issue (Immediate)
- Network tab: Check /login POST status
- Backend logs: Console output from server terminal
- AuthContext: Verify login() fires setUser
- Router: Check if /dashboard renders post-login

## 2. 🎨 Theme Toggle FULL FIX (Spec)
- Update ThemeContext → body.className + localStorage
- Global index.css: body.dark/light styles
- Component backgrounds/buttons adapt to theme

## 3. 🏠 Home Page → Full-screen Login Card
- Replace hero buttons with centered login form
- Use same login logic as /login page
- Auto-redirect to dashboard on success

## 4. 📊 Dashboard Updates (No 'Start Quiz')
- Remove 'Start Quiz' card
- Keep: Profile, Learning, Leaderboard, Gamification
- Add 'Quiz Access' section below cards:
  - New user: "Take Career Quiz"
  - Existing: "Retake Quiz" + last score

## 5. 🎯 Quiz Enhancements
- Timer per question
- Progress bar
- Result page: Skill suggestions + resume tips

## 6. 📱 Responsive + Animations
- Mobile grid 1-column
- Hover glow effects
- Smooth transitions

## 7. Backend Routes (Verify/Add)
- POST /results
- GET /leaderboard  
- GET /results/:username
- Update server/index.js if missing

## Follow-up
Ready to start with Diagnosis + Home page login integration first?

