const schedulerService = require('../services/scheduler');
const aiService = require('../services/aiService');

exports.createSchedule = async (req, res) => {
  try {
    const { topics, dailyHours } = req.body;

    if (!topics || !Array.isArray(topics)) {
      return res.status(400).json({ success: false, error: "Invalid topics list" });
    }

    const schedule = schedulerService.generateSchedule(topics, dailyHours);

    // Enrich first item with AI for demo purposes
    if (schedule.length > 0) {
      schedule[0].aiReasoning = await aiService.getExplanation(schedule[0]);
    }

    res.json({ success: true, schedule });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};