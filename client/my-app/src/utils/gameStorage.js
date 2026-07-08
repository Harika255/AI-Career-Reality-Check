export const saveGameResult = async (gameName, score, time) => {
  const username = localStorage.getItem('user') || 'Guest';
  try {
    await fetch('http://localhost:5000/game-results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, gameName, score, time })
    });
  } catch (err) {
    console.log('Backend not available - result not saved');
  }
};

export const getGameResults = async () => {
  const username = localStorage.getItem('user') || 'Guest';
  try {
    const res = await fetch(`http://localhost:5000/game-results/${username}`);
    return await res.json();
  } catch (err) {
    return [];
  }
};

