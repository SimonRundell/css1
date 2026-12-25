/**
 * @file DecisionTreeTab.jsx
 * @description Interactive decision tree for choosing a CSS centering method, plus summary table.
 * @param {{ onTabChange: function }} props
 */
import React, { useState } from 'react';
import CodeBlock from '../components/CodeBlock';

const QUESTIONS = {
  q1: {
    text: 'Is this element floating above the page content — like a modal, dialog, or fixed banner?',
    yes: 'positioned',
    no: 'q2',
  },
  q2: {
    text: 'Do you need to centre more than one child element together?',
    yes: 'q3',
    no: 'q4',
  },
  q3: {
    text: 'Should the children stack on top of each other (overlapping)?',
    yes: 'grid-stack',
    no: 'flexbox',
  },
  q4: {
    text: 'Do you only need horizontal centring, without affecting any sibling elements?',
    yes: 'auto',
    no: 'flexbox',
  },
};

const RESULTS = {
  positioned: {
    title: 'Positioned Layout',
    summary: 'For floating UI, use position: fixed + inset: 0 + margin: auto.',
    code: `.element {\n  position: fixed;\n  inset: 0px;\n  width: 12rem;\n  height: 4rem;\n  margin: auto;\n}`,
    tab: 'positioned',
  },
  flexbox: {
    title: 'Flexbox',
    summary: 'Most versatile. Centre one or many children, horizontally and vertically.',
    code: `.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}`,
    tab: 'flexbox',
  },
  'grid-stack': {
    title: 'CSS Grid (stacking)',
    summary: 'Stack multiple elements in the same cell with grid-row: 1; grid-column: 1.',
    code: `.container {\n  display: grid;\n  place-content: center;\n}\n.element {\n  grid-row: 1;\n  grid-column: 1;\n}`,
    tab: 'grid',
  },
  auto: {
    title: 'Auto Margins',
    summary: 'Horizontally centre without disturbing siblings: margin-inline: auto.',
    code: `.element {\n  max-width: fit-content;\n  margin-inline: auto;\n}`,
    tab: 'auto',
  },
};

const SUMMARY_ROWS = [
  { method: 'Auto Margins', bestFor: 'Horizontal centering of one element without affecting siblings', css: 'margin-inline: auto', notes: 'Needs constrained width' },
  { method: 'Flexbox', bestFor: 'Most scenarios; one or many children; both axes', css: 'display:flex; justify-content:center; align-items:center', notes: 'Most versatile' },
  { method: 'Positioned Layout', bestFor: 'Floating UI (modals, banners, dialogs)', css: 'position:fixed; inset:0; margin:auto', notes: 'Needs constrained size' },
  { method: 'CSS Grid (basic)', bestFor: 'Single element, both axes', css: 'display:grid; place-content:center', notes: 'Be careful with % child sizes' },
  { method: 'CSS Grid (stacking)', bestFor: 'Multiple overlapping elements', css: 'grid-row:1; grid-column:1', notes: 'Add place-items:center for different sizes' },
  { method: 'text-align', bestFor: 'Centering inline text characters', css: 'text-align:center', notes: 'Use alongside a layout method' },
];

/**
 * Decision Tree tab — interactive questionnaire + summary table.
 * @param {{ onTabChange: function }} props
 */
function DecisionTreeTab({ onTabChange }) {
  const [step, setStep] = useState('q1');
  const [history, setHistory] = useState([]);

  /** @param {string} next */
  const advance = (next) => {
    setHistory(h => [...h, step]);
    setStep(next);
  };

  const goBack = () => {
    const prev = [...history];
    const last = prev.pop();
    setHistory(prev);
    setStep(last);
  };

  const reset = () => {
    setStep('q1');
    setHistory([]);
  };

  const isResult = step in RESULTS;
  const result = isResult ? RESULTS[step] : null;
  const question = !isResult ? QUESTIONS[step] : null;

  return (
    <div>
      <h2 className="section-h2">Decision Tree</h2>
      <p className="section-p">
        Not sure which centering method to use? Answer the questions below and we'll recommend the right approach.
      </p>

      <div className="decision-tree">
        {history.length > 0 && (
          <div className="dt-breadcrumb">
            Step {history.length + 1} of ~{history.length + 1}
            {' · '}
            <button onClick={goBack} style={{ background: 'none', border: 'none', color: 'var(--ec-teal-light)', cursor: 'pointer', fontSize: '0.75rem', padding: 0 }}>
              ← Back
            </button>
          </div>
        )}

        {question && (
          <div className="dt-question">
            <h3>{question.text}</h3>
            <div className="dt-options">
              <button className="dt-btn yes" onClick={() => advance(question.yes)}>Yes</button>
              <button className="dt-btn no" onClick={() => advance(question.no)}>No</button>
            </div>
          </div>
        )}

        {result && (
          <div className="dt-result">
            <h3>Use: {result.title}</h3>
            <p>{result.summary}</p>
            <CodeBlock code={result.code} />
            <div className="dt-result-actions">
              <button className="dt-jump-btn" onClick={() => onTabChange(result.tab)}>
                View demo →
              </button>
              <button className="dt-reset-btn" onClick={reset}>↺ Start over</button>
            </div>
          </div>
        )}
      </div>

      <h2 className="section-h2">Summary Table</h2>
      <table className="summary-table">
        <thead>
          <tr>
            <th>Method</th>
            <th>Best for</th>
            <th>Key CSS</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {SUMMARY_ROWS.map(row => (
            <tr key={row.method}>
              <td><strong style={{ color: 'var(--ec-text)' }}>{row.method}</strong></td>
              <td>{row.bestFor}</td>
              <td><code>{row.css}</code></td>
              <td>{row.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DecisionTreeTab;
