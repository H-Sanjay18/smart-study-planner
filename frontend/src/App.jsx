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
      <header className="app-header">
        <h1>Smart Study Planner</h1>
        <p>Optimize your learning path with AI-driven scheduling.</p>
      </header>

      <TopicForm onAddTopic={(t) => {
        if (topics.some(existing => existing.id === t.id)) {
          alert("Topic with this name already exists!");
          return;
        }
        setTopics([...topics, t]);
      }} />
      
      <div className="panel">
        <h4>📚 Current Topics ({topics.length})</h4>
        <div className="topics-list">
          {topics.length === 0 && <span className="help-text">No topics added yet. Add your first topic above!</span>}
          {topics.map(t => (
            <span key={t.id} className="chip">
              {t.name} <span style={{opacity: 0.7, fontSize: '0.8em'}}>#{t.id}</span>
            </span>
          ))}
        </div>
        {topics.length > 0 && (
          <button className="btn btn-success" onClick={handleGenerate} disabled={loading}>
            {loading ? (
              <><span className="loading-spinner"></span> Optimizing Schedule...</>
            ) : "🚀 Generate Schedule"}
          </button>
        )}
      </div>

      {schedule && <ScheduleView schedule={schedule} />}
    </div>
  );
}

export default App;