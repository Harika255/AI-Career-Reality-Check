# TODO: AI Career Reality Check — Quiz System Upgrade

## Plan
Upgrade the entire quiz system with career selection + career-based questions + timer + realistic result comparison.

## Steps

- [ ] 1. Update `App.js` — Add `/career-selection` route, update login/register redirect to `/career-selection`
- [ ] 2. Update `Nav.js` — Change "Quiz" link from `/quiz` → `/career-selection`
- [ ] 3. Update `Home.js` — After login, redirect to `/career-selection` instead of `/dashboard`
- [ ] 4. Update `CareerSelection.js` — Change localStorage key from `'selectedCareer'` to `'career'`
- [ ] 5. Rewrite `quizData.js` — 100 career-specific questions (5 per career × 20 careers)
- [ ] 6. Rewrite `Quiz.js` — Timer (15s), hidden count, all questions, result comparison, insights
- [ ] 7. Test and verify the complete flow

## Files Modified
- `client/my-app/src/App.js`
- `client/my-app/src/components/Nav.js`
- `client/my-app/src/pages/Home.js`
- `client/my-app/src/pages/CareerSelection.js`
- `client/my-app/src/data/quizData.js`
- `client/my-app/src/components/Quiz.js`

