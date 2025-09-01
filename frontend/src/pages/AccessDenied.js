import React from 'react';
import { Link } from 'react-router-dom';

const AccessDenied = () => {
  return (
    <div className="access-denied-page">
      <div className="access-denied-container">
        <div className="access-denied-icon">🔒</div>
        <h1 className="access-denied-title">Authentication Required</h1>
        <p className="access-denied-subtitle">
          You need to be logged in to access the benchmark feature.
        </p>
        <div className="access-denied-actions">
          <Link to="/login" className="btn btn-primary">
            Sign In
          </Link>
          <Link to="/signup" className="btn btn-secondary">
            Create Account
          </Link>
        </div>
        <Link to="/" className="back-home-link">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default AccessDenied;
