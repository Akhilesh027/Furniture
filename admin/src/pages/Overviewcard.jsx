import React from 'react';
import './OverviewCard.css';

const OverviewCard = ({ title, value, color }) => {
  return (
    <div className="overview-card" style={{ backgroundColor: color }}>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
};

export default OverviewCard;
