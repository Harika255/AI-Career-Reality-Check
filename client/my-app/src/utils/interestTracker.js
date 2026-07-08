const STORAGE_KEY = 'career_interests';

export const getInterests = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : { likedTasks: [], dislikedTasks: [] };
};

export const likeTask = (taskId, taskType) => {
  const interests = getInterests();
  if (!interests.likedTasks.find(t => t.id === taskId)) {
    interests.likedTasks.push({ id: taskId, type: taskType, timestamp: Date.now() });
    // Remove from disliked if present
    interests.dislikedTasks = interests.dislikedTasks.filter(t => t.id !== taskId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(interests));
  }
};

export const dislikeTask = (taskId, taskType) => {
  const interests = getInterests();
  if (!interests.dislikedTasks.find(t => t.id === taskId)) {
    interests.dislikedTasks.push({ id: taskId, type: taskType, timestamp: Date.now() });
    // Remove from liked if present
    interests.likedTasks = interests.likedTasks.filter(t => t.id !== taskId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(interests));
  }
};

export const clearInterests = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getInterestCounts = () => {
  const { likedTasks, dislikedTasks } = getInterests();
  const counts = { technical: 0, creative: 0, analytical: 0, communication: 0 };
  likedTasks.forEach(t => { if (counts[t.type] !== undefined) counts[t.type]++; });
  return { counts, liked: likedTasks.length, disliked: dislikedTasks.length };
};
