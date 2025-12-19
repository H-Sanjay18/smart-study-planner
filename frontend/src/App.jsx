import React, { useState } from 'react';
import TopicForm from './components/TopicForm';
import ScheduleView from './components/ScheduleView';
import { generateScheduleAPI } from './services/api';
import './styles/app.css';

function App() {
  const [topics, setTopics] = useState([]);
  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateScheduleAPI({ topics, dailyHours: 4 });
      setSchedule(result);
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>📚 Smart Study Planner</h1>
      <TopicForm onAddTopic={(t) => setTopics([...topics, t])} />
      
      <div className="input-section">
        <h4>Current Topics ({topics.length})</h4>
        {topics.map(t => <span key={t.id} className="chip">{t.name} (ID: {t.id})</span>)}
        {topics.length > 0 && (
          <button className="generate-btn" onClick={handleGenerate}>
            {loading ? "Optimizing..." : "Generate Schedule"}
          </button>
        )}
      </div>

      {schedule && <ScheduleView schedule={schedule} />}
    </div>
  );
}

export default App;