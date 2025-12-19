const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const mockExplanation = (topic) => {
  return `AI (Mock): Scheduled '${topic.name}' now because prerequisites are done and deadline is ${topic.deadline}.`;
};

const getExplanation = async (topic) => {
  if (!process.env.GEMINI_API_KEY) return mockExplanation(topic);

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `Explain in one sentence why a student should study "${topic.name}" (Difficulty: ${topic.difficulty}/5) on ${topic.scheduledDate}.`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("AI Error:", error);
    return mockExplanation(topic);
  }
};

module.exports = { getExplanation };