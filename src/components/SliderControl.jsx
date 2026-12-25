/**
 * @file SliderControl.jsx
 * @description Labelled range slider for controlling demo parameters.
 * @param {{ label: string, value: number, min: number, max: number, step?: number, unit?: string, onChange: function }} props
 */
import React from 'react';

function SliderControl({ label, value, min, max, step = 1, unit = '%', onChange }) {
  return (
    <div className="slider-control">
      <div className="slider-label">
        <span>{label}</span>
        <span className="slider-value-pill">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export default SliderControl;
