/**
 * @file RadioControl.jsx
 * @description Pill-button style radio group for demo option selection.
 * @param {{ label: string, options: Array<{value:string, label:string}>, value: string, onChange: function }} props
 */
import React from 'react';

function RadioControl({ label, options, value, onChange }) {
  return (
    <div className="radio-control">
      {label && <span className="radio-label">{label}</span>}
      <div className="radio-options">
        {options.map(opt => (
          <button
            key={opt.value}
            className={`radio-option${value === opt.value ? ' active' : ''}`}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RadioControl;
