/**
 * @file TextTab.jsx
 * @description Text centering tab — explains the difference between block and character centering.
 */
import React, { useState } from 'react';
import DemoContainer from '../components/DemoContainer';
import SliderControl from '../components/SliderControl';
import ToggleButton from '../components/ToggleButton';
import CodeBlock from '../components/CodeBlock';

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.';

/**
 * Text centering tab — teaches text-align:center vs layout centering.
 */
function TextTab() {
  const [width1, setWidth1] = useState(80);
  const [width2, setWidth2] = useState(80);
  const [useTextAlign, setUseTextAlign] = useState(false);

  return (
    <div>
      <h2 className="section-h2">Text Centering</h2>
      <p className="section-p">
        Text requires special treatment. Layout centering (Flexbox, Grid, etc.) centres the{' '}
        <em>block</em> containing the text — but the individual characters remain left-aligned
        within that block.
      </p>
      <p className="section-p">
        <code className="inline-code">text-align: center</code> centres the characters and words
        within their container. You often need to use both: a layout method to position the block,
        and <code className="inline-code">text-align</code> to centre the text inside it.
      </p>

      <DemoContainer
        title="Demo 6a — Flexbox without text-align"
        controls={
          <SliderControl label="Container Width" value={width1} min={30} max={100} unit="%" onChange={setWidth1} />
        }
        preview={
          <div className="demo-viewport" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '140px', width: `${width1}%` }}>
            <p style={{ maxWidth: '200px', color: 'var(--ec-text)', background: 'var(--ec-surface-2)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', margin: 0 }}>
              {LOREM}
            </p>
          </div>
        }
      />

      <CodeBlock code={`.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n/* The paragraph is centred, but the TEXT is still left-aligned */`} />

      <DemoContainer
        title="Demo 6b — Adding text-align: center"
        controls={
          <>
            <SliderControl label="Container Width" value={width2} min={30} max={100} unit="%" onChange={setWidth2} />
            <ToggleButton label="Add text-align: center" active={useTextAlign} onToggle={() => setUseTextAlign(v => !v)} />
          </>
        }
        preview={
          <div className="demo-viewport" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '140px', width: `${width2}%` }}>
            <p style={{ maxWidth: '200px', color: 'var(--ec-text)', background: 'var(--ec-surface-2)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', margin: 0, textAlign: useTextAlign ? 'center' : 'left' }}>
              {LOREM}
            </p>
          </div>
        }
      />

      <CodeBlock code={`.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;${useTextAlign ? '\n  text-align: center; /* ← add this */' : ''}\n}`} />
    </div>
  );
}

export default TextTab;
