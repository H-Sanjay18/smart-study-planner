import React, { useState } from 'react';

const TopicForm = ({ onAddTopic }) => {
  const [form, setForm] = useState({
    name: '', duration: 2, difficulty: 3, deadline: '', dependencies: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.deadline) return alert("Name and Deadline required");
    const newTopic = {
      ...form,
      id: form.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      dependencies: form.dependencies ? form.dependencies.split(',').map(s => s.trim()).filter(Boolean) : []
    };
    onAddTopic(newTopic);
    setForm({ name: '', duration: 2, difficulty: 3, deadline: '', dependencies: '' });
  };

  return (
    <div className="panel">
      <h3>✨ Add a New Topic</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="topic-name">Topic Name</label>
            <input id="topic-name" placeholder="e.g., Mathematics" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          </div>
          
          <div className="form-group">
            <label htmlFor="topic-hours">Estimated Hours</label>
            <input id="topic-hours" type="number" min="1" placeholder="Hours" value={form.duration} onChange={e => setForm({...form, duration: Number(e.target.value)})} required />
          </div>
          
          <div className="form-group">
            <label htmlFor="topic-deadline">Deadline</label>
            <input id="topic-deadline" type="date" value={form.deadline} onChange={e => setForm({...form, deadline: e.target.value})} required />
          </div>
          
          <div className="form-group">
            <label htmlFor="topic-prereqs">Prerequisites</label>
            <input id="topic-prereqs" placeholder="IDs (comma separated)" value={form.dependencies} onChange={e => setForm({...form, dependencies: e.target.value})} />
            <span className="help-text">Leave blank if none</span>
          </div>
          
          <div className="form-group">
            <label htmlFor="topic-difficulty">Difficulty Level</label>
            <select id="topic-difficulty" value={form.difficulty} onChange={e => setForm({...form, difficulty: Number(e.target.value)})}>
              <option value="1">1 - Easy</option>
              <option value="3">3 - Medium</option>
              <option value="5">5 - Hard</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn btn-primary">➕ Add Topic</button>
      </form>
    </div>
  );
};

export default TopicForm;