/**
 * @file FlexboxTab.jsx
 * @description Flexbox centering tab with single-element and multi-element demos.
 */
import React, { useState } from 'react';
import DemoContainer from '../components/DemoContainer';
import SliderControl from '../components/SliderControl';
import RadioControl from '../components/RadioControl';
import CodeBlock from '../components/CodeBlock';

const DIRECTION_OPTIONS = [
  { value: 'row',            label: 'row' },
  { value: 'column',         label: 'column' },
  { value: 'row-reverse',    label: 'row-reverse' },
  { value: 'column-reverse', label: 'column-reverse' },
];

/**
 * Flexbox tab — teaches display:flex justify-content/align-items centering.
 */
function FlexboxTab() {
  const [containerWidth, setContainerWidth] = useState(80);
  const [containerHeight, setContainerHeight] = useState(160);
  const [flexDirection, setFlexDirection] = useState('row');

  return (
    <div>
      <h2 className="section-h2">Flexbox</h2>
      <p className="section-p">
        Flexbox was designed specifically for distributing items along a primary axis. By applying
        two properties to the parent — <code className="inline-code">justify-content: center</code>{' '}
        and <code className="inline-code">align-items: center</code> — you can centre a child
        element on both axes simultaneously.
      </p>
      <p className="section-p">
        Flexbox is the most versatile centering tool available. It handles single elements, multiple
        elements, elements of unknown size, and elements that overflow their container. For most
        centering scenarios, Flexbox is the recommended default.
      </p>

      <DemoContainer
        title="Demo 3a — Single element, both axes"
        controls={
          <>
            <SliderControl label="Container Width" value={containerWidth} min={30} max={100} unit="%" onChange={setContainerWidth} />
            <SliderControl label="Container Height" value={containerHeight} min={80} max={300} unit="px" onChange={setContainerHeight} />
          </>
        }
        preview={
          <div
            className="demo-viewport"
            style={{ width: `${containerWidth}%`, height: `${containerHeight}px` }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
              <div className="demo-element">element</div>
            </div>
          </div>
        }
      />

      <CodeBlock code={`.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}`} />

      <h3 className="section-h3">Multiple Children</h3>
      <p className="section-p">
        Flexbox also handles multiple children gracefully. Use{' '}
        <code className="inline-code">flex-direction</code> to control whether children are arranged
        in a row or column, and <code className="inline-code">gap</code> for spacing.
      </p>

      <DemoContainer
        title="Demo 3b — Multiple children with flex-direction"
        controls={
          <RadioControl label="Flex Direction" options={DIRECTION_OPTIONS} value={flexDirection} onChange={setFlexDirection} />
        }
        preview={
          <div
            className="demo-viewport"
            style={{ display: 'flex', flexDirection, justifyContent: 'center', alignItems: 'center', gap: '8px', minHeight: '160px' }}
          >
            <div className="demo-element" style={{ background: 'var(--ec-item-1)', color: 'var(--ec-bg)' }}>1</div>
            <div className="demo-element" style={{ background: 'var(--ec-item-2)', color: 'var(--ec-white)' }}>2</div>
            <div className="demo-element" style={{ background: 'var(--ec-item-3)', color: 'var(--ec-white)' }}>3</div>
          </div>
        }
      />

      <CodeBlock code={`.container {\n  display: flex;\n  flex-direction: ${flexDirection}; /* ← updates */\n  justify-content: center;\n  align-items: center;\n  gap: 8px;\n}`} />
    </div>
  );
}

export default FlexboxTab;
