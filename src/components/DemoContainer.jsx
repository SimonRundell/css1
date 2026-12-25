/**
 * @file DemoContainer.jsx
 * @description Wrapper for live interactive demos. Two-column layout: controls | preview.
 * @param {{ title?: string, controls: ReactNode, preview: ReactNode }} props
 */
import React from 'react';

function DemoContainer({ title, controls, preview }) {
  return (
    <div className="demo-container">
      {title && <p className="demo-container-title">▶ {title}</p>}
      <div className="demo-layout">
        <div className="demo-controls">{controls}</div>
        <div className="demo-preview">{preview}</div>
      </div>
    </div>
  );
}

export default DemoContainer;
