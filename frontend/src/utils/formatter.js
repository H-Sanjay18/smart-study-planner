export const formatDate = (dateString) => {
  const options = { weekday: 'short', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

export const getDifficultyLabel = (level) => {
  const labels = ["Easy", "Moderate", "Hard", "Very Hard", "Extreme"];
  return labels[level - 1] || "Unknown";
};