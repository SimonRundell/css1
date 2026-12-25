/**
 * @file AutoMarginsTab.jsx
 * @description Auto Margins centering tab — demo of margin-inline: auto technique.
 */
import React, { useState, useRef, useEffect } from 'react';
import DemoContainer from '../components/DemoContainer';
import SliderControl from '../components/SliderControl';
import RadioControl from '../components/RadioControl';
import ToggleButton from '../components/ToggleButton';
import CodeBlock from '../components/CodeBlock';

const MARGIN_OPTIONS = [
  { value: 'left-only', label: 'margin-left only' },
  { value: 'both',      label: 'margin-inline: auto' },
];

/**
 * Auto Margins tab — teaches horizontal centering with auto margins.
 */
function AutoMarginsTab() {
  const [containerWidth, setContainerWidth] = useState(80);
  const [revealMargin, setRevealMargin] = useState(false);
  const [marginMode, setMarginMode] = useState('both');

  const elementRef = useRef(null);
  const viewportRef = useRef(null);
  const [overlayStyle, setOverlayStyle] = useState({ left: null, right: null });

  useEffect(() => {
    if (revealMargin && elementRef.current && viewportRef.current) {
      const elRect = elementRef.current.getBoundingClientRect();
      const vpRect = viewportRef.current.getBoundingClientRect();
      setOverlayStyle({
        left: elRect.left - vpRect.left,
        right: vpRect.right - elRect.right,
        top: elRect.top - vpRect.top,
        bottom: vpRect.bottom - elRect.bottom,
        height: elRect.height,
      });
    }
  }, [revealMargin, containerWidth, marginMode]);

  const elementStyle = {
    maxWidth: 'fit-content',
    ...(marginMode === 'both'
      ? { marginLeft: 'auto', marginRight: 'auto' }
      : { marginLeft: 'auto', marginRight: '0' }),
  };

  const codeString = marginMode === 'both'
    ? `.element {\n  max-width: fit-content;\n  margin-inline: auto;\n}`
    : `.element {\n  max-width: fit-content;\n  margin-left: auto;\n}`;

  return (
    <div>
      <h2 className="section-h2">Auto Margins</h2>
      <p className="section-p">
        Auto margins are one of the oldest centering techniques in CSS. The idea: set{' '}
        <code className="inline-code">margin-left</code> and{' '}
        <code className="inline-code">margin-right</code> to{' '}
        <code className="inline-code">auto</code>, and the browser distributes the remaining
        horizontal space equally on both sides.
      </p>
      <p className="section-p">
        The catch: flow-layout elements expand to fill their container by default, so you must
        constrain the width first. Using <code className="inline-code">max-width: fit-content</code>{' '}
        makes the element shrink-wrap its content — like how height behaves naturally.
        Use <code className="inline-code">max-width</code> rather than{' '}
        <code className="inline-code">width</code> so the element can still shrink on narrow screens.
      </p>
      <p className="section-p">
        Think of it like the "Hungry Hungry Hippos" game: each <code className="inline-code">auto</code>{' '}
        margin gobbles up as much space as it can. With both sides set to{' '}
        <code className="inline-code">auto</code>, they compete equally — and the element ends up centred.
      </p>

      <DemoContainer
        title="Demo 2a — Horizontal centering with margin-inline: auto"
        controls={
          <>
            <SliderControl label="Container Width" value={containerWidth} min={30} max={100} unit="%" onChange={setContainerWidth} />
            <RadioControl label="Margin Side" options={MARGIN_OPTIONS} value={marginMode} onChange={setMarginMode} />
            <ToggleButton label="Reveal Margin" active={revealMargin} onToggle={() => setRevealMargin(v => !v)} />
          </>
        }
        preview={
          <div
            ref={viewportRef}
            className="demo-viewport"
            style={{ width: `${containerWidth}%`, height: '100px', display: 'flex', alignItems: 'center', position: 'relative' }}
          >
            <div ref={elementRef} className="demo-element" style={elementStyle}>
              element
            </div>
            {revealMargin && overlayStyle.left != null && (
              <>
                <div className="margin-overlay-left" style={{ left: 0, top: 0, width: overlayStyle.left, height: '100%' }} />
                <div className="margin-overlay-right" style={{ right: 0, top: 0, width: overlayStyle.right, height: '100%' }} />
              </>
            )}
          </div>
        }
      />

      <CodeBlock code={codeString} />

      <h3 className="section-h3">Logical Properties</h3>
      <div className="callout-box">
        <strong>Logical Properties</strong> — <code className="inline-code">margin-inline</code> sets
        both <code className="inline-code">margin-left</code> and{' '}
        <code className="inline-code">margin-right</code>. It's designed for internationalisation:
        in right-to-left languages like Arabic, the "inline" direction reverses automatically.{' '}
        <code className="inline-code">margin-inline-start</code> is the logical equivalent of{' '}
        <code className="inline-code">margin-left</code> in LTR languages.
      </div>
    </div>
  );
}

export default AutoMarginsTab;
