const buildGraph = (topics) => {
  const adjList = new Map();
  const inDegree = new Map();
  const topicMap = new Map();

  // Initialize
  topics.forEach(t => {
    adjList.set(t.id, []);
    inDegree.set(t.id, 0);
    topicMap.set(t.id, t);
  });

  // Build Edges
  topics.forEach(t => {
    if (t.dependencies) {
      t.dependencies.forEach(depId => {
        if (adjList.has(depId) && adjList.has(t.id)) {
          adjList.get(depId).push(t.id);
          inDegree.set(t.id, inDegree.get(t.id) + 1);
        }
      });
    }
  });

  return { adjList, inDegree, topicMap };
};

module.exports = { buildGraph };