import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard (Main Landing Page)</h1>
      <div className="monitoring-profile">
        <h2>Overall Monitoring Profile:</h2>
        <ul>
          <li>Depression Signal: Increased Risk (Decreased signal / Stable no change / NA insufficient data)</li>
          <li>Anxiety/Activation Signal: Increased signal (Decreased signal / NA insufficient data)</li>
          <li>Treatment Response Signal: No Clear Response signal (Increasing signal / Decreasing signal / NA not enough data or no treatment response)</li>
        </ul>
      </div>
      <div className="summary-factors">
        <h2>Summary of Factors Impacting Monitoring Signals:</h2>
        <ul>
          <li>Sleep</li>
          <li>Stressors</li>
          <li>Medications Changes</li>
          <li>Treatment Interventions</li>
          <li>Medical Illness/conditions</li>
          <li>Etc. any notable factor impacting</li>
        </ul>
      </div>
      <button onClick={() => navigate('/admin-options')}>Go to Admin Options</button>
    </div>
  );
};

export default Dashboard;