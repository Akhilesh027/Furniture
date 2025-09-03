import React from 'react';
import './Filters.css';

function Filters({ selectedColor, onFilterChange }) {
  const colors = ['All', 'Black', 'Ivory', 'Brown'];
  return (
    <div className="filters">
      <h3>Colour</h3>
      {colors.map(color => (
        <label key={color}>
          <input
            type="radio"
            value={color === 'All' ? '' : color}
            checked={selectedColor === (color === 'All' ? '' : color)}
            onChange={(e) => onFilterChange(e.target.value)}
          />
          {color}
        </label>
      ))}
    </div>
  );
}

export default Filters;