import React, { useState } from 'react';

const TopicForm = ({ onAddTopic }) => {
  const [form, setForm] = useState({
    name: '', duration: 2, difficulty: 3, deadline: '', dependencies: ''
  });

  const handleSubmit = () => {
    if (!form.name || !form.deadline) return alert("Name and Deadline required");
    const newTopic = {
      ...form,
      id: form.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      dependencies: form.dependencies ? form.dependencies.split(',').map(s => s.trim()) : []
    };
    onAddTopic(newTopic);
    setForm({ name: '', duration: 2, difficulty: 3, deadline: '', dependencies: '' });
  };

  return (
    <div className="input-section">
      <h3>Add Topic</h3>
      <div className="form-grid">
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input type="number" placeholder="Hours" value={form.duration} onChange={e => setForm({...form, duration: Number(e.target.value)})} />
        <input type="date" value={form.deadline} onChange={e => setForm({...form, deadline: e.target.value})} />
        <input placeholder="Prereqs (IDs comma sep)" value={form.dependencies} onChange={e => setForm({...form, dependencies: e.target.value})} />
        <select value={form.difficulty} onChange={e => setForm({...form, difficulty: Number(e.target.value)})}>
          <option value="1">1 - Easy</option>
          <option value="3">3 - Medium</option>
          <option value="5">5 - Hard</option>
        </select>
      </div>
      <button className="add-btn" onClick={handleSubmit}>Add Topic</button>
    </div>
  );
};

export default TopicForm;