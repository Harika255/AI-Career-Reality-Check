const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🧠 In-memory storage (temporary DB)
let users = [];
let results = [];

// 🔐 LOGIN / REGISTER
app.post("/login", (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: "Username required" });
  }

  let user = users.find(u => u.username === username);

  if (!user) {
    user = { username };
    users.push(user);
  }

  res.json({ message: "Login success", user });
});

// 👤 REGISTER
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username) {
    return res.status(400).json({ error: "Username required" });
  }

  if (users.find(u => u.username === username)) {
    return res.status(400).json({ error: "Username already exists" });
  }

  const newUser = { username, password: password || "" }; // Demo - plain text (use bcrypt in prod)
  users.push(newUser);
  res.json({ message: "Registered successfully", user: newUser });
});

// 💾 SAVE RESULT
app.post("/results", (req, res) => {
  const { username, score, career } = req.body;

  results.push({
    username,
    score,
    career,
    timestamp: new Date().toISOString()
  });

  res.json({ message: "Result saved ✅" });
});

// 🏆 LEADERBOARD
app.get("/leaderboard", (req, res) => {
  const sorted = results.sort((a, b) => b.score - a.score);
  res.json(sorted);
});

// 👤 USER RESULTS
app.get("/results/:username", (req, res) => {
  const username = req.params.username;
  const userResults = results.filter(r => r.username === username);
  res.json(userResults);
});

// 👤 USER DASHBOARD DATA
app.get("/user/:username", (req, res) => {
  const username = req.params.username;
  const userResults = results.filter(r => r.username === username);
  const userGameResults = gameResults.filter(r => r.username === username);

  const totalQuizAttempts = userResults.length;
  const totalGameAttempts = userGameResults.length;
  const totalAttempts = totalQuizAttempts + totalGameAttempts;

  const quizScores = userResults.map(r => r.score);
  const gameScores = userGameResults.map(r => r.score);

  const bestQuiz = userResults.length > 0
    ? userResults.reduce((best, r) => r.score > best.score ? r : best, userResults[0])
    : null;

  const bestGame = userGameResults.length > 0
    ? userGameResults.reduce((best, r) => r.score > best.score ? r : best, userGameResults[0])
    : null;

  const avgQuizScore = quizScores.length > 0
    ? (quizScores.reduce((a, b) => a + b, 0) / quizScores.length).toFixed(1)
    : 0;

  const avgGameScore = gameScores.length > 0
    ? (gameScores.reduce((a, b) => a + b, 0) / gameScores.length).toFixed(1)
    : 0;

  const totalScore = [...quizScores, ...gameScores].reduce((a, b) => a + b, 0);

  res.json({
    username,
    totalAttempts,
    totalQuizAttempts,
    totalGameAttempts,
    avgQuizScore: Number(avgQuizScore),
    avgGameScore: Number(avgGameScore),
    totalScore,
    bestCareer: bestQuiz ? bestQuiz.career : 'Not yet determined',
    bestQuizScore: bestQuiz ? bestQuiz.score : 0,
    bestGameScore: bestGame ? bestGame.score : 0,
    bestGameName: bestGame ? bestGame.gameName : '',
    quizHistory: userResults.slice(-5).reverse(),
    gameHistory: userGameResults.slice(-5).reverse()
  });
});

// 🎮 GAME RESULTS
let gameResults = [];

app.post("/game-results", (req, res) => {
  const { username, gameName, score, time } = req.body;
  gameResults.push({
    username: username || "Guest",
    gameName: gameName || "Unknown",
    score: score || 0,
    time: time || 0,
    timestamp: new Date().toISOString()
  });
  res.json({ message: "Game result saved ✅" });
});

app.get("/game-results", (req, res) => {
  res.json(gameResults);
});

app.get("/game-results/:username", (req, res) => {
  const username = req.params.username;
  const userGameResults = gameResults.filter(r => r.username === username);
  res.json(userGameResults);
});

// 🧪 TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend running ✅");
});

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});
