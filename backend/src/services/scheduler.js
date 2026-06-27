const PriorityQueue = require('../utils/priorityQueue');
const { buildGraph } = require('../utils/graph');
const { formatDate } = require('../utils/dateUtils');

const generateSchedule = (topics, dailyHours) => {
  const schedule = [];
  const { adjList, inDegree, topicMap } = buildGraph(topics);

  // Priority: Earlier Deadline > Higher Difficulty
  const compare = (a, b) => {
    const dateA = new Date(a.deadline).getTime();
    const dateB = new Date(b.deadline).getTime();
    if (dateA === dateB) return a.difficulty > b.difficulty;
    return dateA < dateB;
  };

  const pq = new PriorityQueue(compare);

  // Add sources (0 in-degree)
  inDegree.forEach((count, id) => {
    if (count === 0) pq.enqueue(topicMap.get(id));
  });

  let currentDate = new Date();
  currentDate.setHours(0,0,0,0);
  let hoursUsedToday = 0;

  while (!pq.isEmpty()) {
    const currentTopic = pq.dequeue();
    
    // Check if fits in today or if it's the start of a new day
    if (hoursUsedToday === 0 || hoursUsedToday + currentTopic.duration <= dailyHours) {
      schedule.push({
        ...currentTopic,
        scheduledDate: formatDate(currentDate)
      });
      hoursUsedToday += currentTopic.duration;
    } else {
      // Move to next day
      currentDate.setDate(currentDate.getDate() + 1);
      hoursUsedToday = 0;
      
      // Schedule on new day
      schedule.push({
        ...currentTopic,
        scheduledDate: formatDate(currentDate)
      });
      hoursUsedToday += currentTopic.duration;
    }

    // Unlock neighbors
    const neighbors = adjList.get(currentTopic.id) || [];
    neighbors.forEach(neighborId => {
      inDegree.set(neighborId, inDegree.get(neighborId) - 1);
      if (inDegree.get(neighborId) === 0) {
        pq.enqueue(topicMap.get(neighborId));
      }
    });
  }

  if (schedule.length !== topics.length) {
    throw new Error("Cycle detected! Check your prerequisites.");
  }

  return schedule;
};

module.exports = { generateSchedule };