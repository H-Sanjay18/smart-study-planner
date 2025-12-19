import React from 'react';
import ExplanationBox from './ExplanationBox';
import { formatDate, getDifficultyLabel } from '../utils/formatter';

const ScheduleView = ({ schedule }) => {
  return (
    <div className="schedule-view">
      <h2>📅 Optimized Schedule</h2>
      {schedule.map((item, idx) => (
        <div key={idx} className="schedule-card">
          <div className="card-header">
            <span className="date-badge">{formatDate(item.scheduledDate)}</span>
            <span className="diff-badge">{getDifficultyLabel(item.difficulty)}</span>
          </div>
          <h3>{item.name}</h3>
          <p>⏱ {item.duration} Hours</p>
          {item.aiReasoning && <ExplanationBox text={item.aiReasoning} />}
        </div>
      ))}
    </div>
  );
};

export default ScheduleView;