import React from 'react';
import './AnimatedBackground.css';

const AnimatedBackground = () => {
  return (
    <div className="animated-background">
      <div className="floating-elements">
        <div className="legal-element element-1">⚖️</div>
        <div className="legal-element element-2">📜</div>
        <div className="legal-element element-3">🏛️</div>
        <div className="legal-element element-4">📚</div>
        <div className="legal-element element-5">⚖️</div>
        <div className="legal-element element-6">📋</div>
      </div>
      <div className="gradient-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
    </div>
  );
};

export default AnimatedBackground;
