/**
 * @file IntroTab.jsx
 * @description Introduction tab — attribution, overview, and "what you'll learn" navigation list.
 * @param {{ onTabChange: function }} props
 */
import React from 'react';

const STRATEGIES = [
  { id: 'auto',       label: '2. Auto Margins',    desc: 'The oldest reliable method — perfect for centering a single block horizontally without affecting siblings.' },
  { id: 'flexbox',    label: '3. Flexbox',          desc: 'The most versatile approach. Center one or many children on both axes with just two properties on the parent.' },
  { id: 'positioned', label: '4. Positioned Layout', desc: 'For floating UI like modals, dialogs, and fixed banners — uses position:fixed + inset:0 + margin:auto.' },
  { id: 'grid',       label: '5. CSS Grid',         desc: 'The most terse syntax — place-content:center on a grid container. Also enables element stacking.' },
  { id: 'text',       label: '6. Text Centering',   desc: 'text-align:center centres the characters inside a block, not the block itself. Often combined with Flexbox.' },
  { id: 'future',     label: '7. The Future',       desc: 'align-content in Flow layout — vertical centering without switching layout mode (improving browser support).' },
  { id: 'decision',   label: '8. Decision Tree',    desc: 'Not sure which method to use? Work through the interactive decision tree.' },
];

/**
 * Introduction tab component.
 * @param {{ onTabChange: function }} props
 */
function IntroTab({ onTabChange }) {
  return (
    <div>
      <div className="attribution-box">
        <h3>⚠️ Educational Adaptation</h3>
        <p>
          This interactive tutorial is based on{' '}
          <a href="https://www.joshwcomeau.com/css/center-a-div/" target="_blank" rel="noopener noreferrer">
            "How To Center a Div"
          </a>{' '}
          by Josh W. Comeau. All teaching content, concepts, and demo ideas are his original work, reproduced here
          for educational use at Exeter College. Please visit the original article for the definitive version.
        </p>
        <a
          className="attribution-link-btn"
          href="https://www.joshwcomeau.com/css/center-a-div/"
          target="_blank"
          rel="noopener noreferrer"
        >
          View original article by Josh W. Comeau →
        </a>
      </div>

      <h2 className="section-h2">Why is Centering in CSS So Complicated?</h2>
      <p className="section-p">
        For a long time, centering things in CSS was surprisingly tricky. CSS was designed in an era when
        documents were the primary use-case for the web, and the tools available reflected that. Vertical
        centering in particular was notoriously painful.
      </p>
      <p className="section-p">
        Modern CSS gives us many powerful tools for centering — Flexbox, Grid, positioned layout, and more.
        The challenge now isn't <em>how</em> to center something, it's knowing <em>which approach to choose</em>{' '}
        for a given situation. Each method has trade-offs, and picking the wrong one can cause unexpected behaviour.
      </p>
      <p className="section-p">
        This tutorial covers the most important centering strategies, explains the reasoning behind each one,
        and provides interactive demos so you can see them in action. By the end, you'll have a clear mental
        model for choosing the right tool every time.
      </p>

      <h2 className="section-h2">What You'll Learn</h2>
      <p className="section-p">Click any strategy below to jump straight to that section:</p>

      <ul className="learn-list">
        {STRATEGIES.map(s => (
          <li key={s.id} onClick={() => onTabChange(s.id)}>
            <span>{s.label}:</span> {s.desc}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default IntroTab;
