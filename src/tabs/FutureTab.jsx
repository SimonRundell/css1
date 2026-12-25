/**
 * @file FutureTab.jsx
 * @description Future CSS tab — align-content in Flow layout (simulated demo).
 */
import React, { useState } from 'react';
import DemoContainer from '../components/DemoContainer';
import SliderControl from '../components/SliderControl';
import CodeBlock from '../components/CodeBlock';

/**
 * Future CSS tab — demonstrates align-content in block layout (simulated with Flexbox).
 */
function FutureTab() {
  const [containerWidth, setContainerWidth] = useState(80);
  const [containerHeight, setContainerHeight] = useState(160);

  return (
    <div>
      <h2 className="section-h2">The Future: align-content in Flow Layout</h2>

      <div className="callout-box" style={{ borderLeftColor: '#f0a06f' }}>
        <strong>Demo Note:</strong> This demo is simulated using Flexbox internally to reproduce
        the intended behaviour of <code className="inline-code">align-content</code> in Flow layout.
        The code block shows the intended CSS. Josh W. Comeau also noted his version of this demo
        was simulated — the property wasn't universally available in 2024.
      </div>

      <p className="section-p">
        Historically, CSS properties like <code className="inline-code">align-content</code> only
        worked in Flexbox and Grid layout contexts — not in regular Flow (block) layout.
      </p>
      <p className="section-p">
        Starting in 2024, browser vendors began implementing{' '}
        <code className="inline-code">align-content</code> in Flow layout. This means you can
        vertically centre a block-level element with a single property — no need to switch to
        Flexbox or Grid.
      </p>
      <p className="section-p">
        As of writing, browser support is still maturing. Always check browser compatibility
        before using this in production.
      </p>

      <DemoContainer
        title="Demo 7a — align-content in Flow (simulated)"
        controls={
          <>
            <SliderControl label="Container Width" value={containerWidth} min={30} max={100} unit="%" onChange={setContainerWidth} />
            <SliderControl label="Container Height" value={containerHeight} min={80} max={300} unit="px" onChange={setContainerHeight} />
          </>
        }
        preview={
          <div
            className="demo-viewport"
            style={{
              display: 'flex', flexDirection: 'column', alignContent: 'center', justifyContent: 'center',
              width: `${containerWidth}%`, height: `${containerHeight}px`, minHeight: '160px',
            }}
          >
            <div className="demo-element" style={{ maxWidth: 'fit-content', marginInline: 'auto' }}>
              element
            </div>
          </div>
        }
      />

      <CodeBlock code={`/* Future Flow layout syntax (improving browser support) */\n.container {\n  align-content: center;\n}\n\n.element {\n  max-width: fit-content;\n  margin-inline: auto;\n}`} />

      <p className="section-p">
        Check current browser support for{' '}
        <code className="inline-code">align-content</code> in block layout at{' '}
        <a href="https://caniuse.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ec-teal-light)' }}>
          caniuse.com
        </a>.
      </p>
    </div>
  );
}

export default FutureTab;
