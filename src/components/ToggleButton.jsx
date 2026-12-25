/**
 * @file ToggleButton.jsx
 * @description Single on/off toggle button for binary demo options.
 * @param {{ label: string, active: boolean, onToggle: function }} props
 */
import React from 'react';

function ToggleButton({ label, active, onToggle }) {
  return (
    <button
      className={`toggle-btn${active ? ' active' : ''}`}
      onClick={onToggle}
    >
      {label}
    </button>
  );
}

export default ToggleButton;
