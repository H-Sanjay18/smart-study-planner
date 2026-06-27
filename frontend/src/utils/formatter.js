export const formatDate = (dateString) => {
  const options = { weekday: 'short', month: 'short', day: 'numeric' };
  const [year, month, day] = dateString.split('-');
  return new Date(year, month - 1, day).toLocaleDateString('en-US', options);
};

export const getDifficultyLabel = (level) => {
  const labels = { 1: "Easy", 3: "Medium", 5: "Hard" };
  return labels[level] || "Unknown";
};