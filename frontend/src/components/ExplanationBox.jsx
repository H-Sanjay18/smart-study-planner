import React from 'react';

const ExplanationBox = ({ text }) => {
  if (!text) return null;
  return (
    <div className="ai-box">
      <span>🤖</span> <p>{text}</p>
    </div>
  );
};

export default ExplanationBox;