/**
 * @file Header.jsx
 * @description App header with Exeter College logo, title, and attribution link.
 * @author Simon Rundell, Dept of ITDD, Exeter College
 */
import React from 'react';

/**
 * Application header component.
 * @returns {JSX.Element}
 */
function Header() {
  return (
    <header className="app-header">
      <img
        src="/exeter-college-black-text.png"
        alt="Exeter College"
        className="header-logo"
      />
      <div className="header-titles">
        <h1 className="header-title">CSS Centering Guide</h1>
        <p className="header-subtitle">An interactive tutorial for Exeter College students</p>
      </div>
      <a
        href="https://www.joshwcomeau.com/css/center-a-div/"
        target="_blank"
        rel="noopener noreferrer"
        className="header-attr-link"
      >
        Original article by Josh W. Comeau →
      </a>
    </header>
  );
}

export default Header;
