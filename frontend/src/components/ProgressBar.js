import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ progress, status, label }) => {
  return (
    <div className="progress-container">
      <div className="progress-header">
        <span className="progress-label">{label}</span>
        <span className="progress-percentage">{Math.round(progress)}%</span>
      </div>
      <div className="progress-bar">
        <div 
          className={`progress-fill ${status}`}
          style={{ width: `${progress}%` }}
        >
          <div className="progress-shimmer"></div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
