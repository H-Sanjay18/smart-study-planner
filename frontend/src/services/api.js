const API_BASE_URL = 'http://localhost:3000/api';

export const generateScheduleAPI = async (payload) => {
  try {
    const response = await fetch(`${API_BASE_URL}/schedule`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.schedule;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};