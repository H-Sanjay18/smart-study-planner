import React from 'react';
import ExplanationBox from './ExplanationBox';
import { formatDate, getDifficultyLabel } from '../utils/formatter';

const ScheduleView = ({ schedule }) => {
  return (
    <div className="schedule-view">
      <h2>📅 Your Optimized Schedule</h2>
      <div className="timeline">
        {schedule.map((item, idx) => (
          <div key={idx} className="schedule-card">
            <div className="card-header">
              <span className="date-badge">🗓️ {formatDate(item.scheduledDate)}</span>
              <span className={`diff-badge diff-${item.difficulty}`}>
                {getDifficultyLabel(item.difficulty)}
              </span>
            </div>
            <h3>{item.name}</h3>
            <span className="duration-tag">⏱️ {item.duration} Hours Required</span>
            {item.aiReasoning && <ExplanationBox text={item.aiReasoning} />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScheduleView;