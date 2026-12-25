/**
 * @file PositionedTab.jsx
 * @description Positioned layout centering tab — modals, banners, and off-centre centering.
 */
import React, { useState } from 'react';
import DemoContainer from '../components/DemoContainer';
import SliderControl from '../components/SliderControl';
import ToggleButton from '../components/ToggleButton';
import CodeBlock from '../components/CodeBlock';

/**
 * Positioned Layout tab — teaches position:fixed + inset:0 + margin:auto.
 */
function PositionedTab() {
  const [modalWidth, setModalWidth] = useState(80);
  const [modalHeight, setModalHeight] = useState(160);
  const [revealModalMargin, setRevealModalMargin] = useState(false);
  const [bannerWidth, setBannerWidth] = useState(80);
  const [charCount, setCharCount] = useState(5);
  const [offset, setOffset] = useState(0);

  return (
    <div>
      <h2 className="section-h2">Positioned Layout</h2>
      <p className="section-p">
        Positioned layout is the right choice when an element needs to <em>float above</em> the
        rest of the page — think modals, dialogs, cookie banners, and tooltips.
      </p>
      <p className="section-p">
        <code className="inline-code">position: fixed</code> anchors the element to the viewport.
        Think of it like a ladybug sitting on a train window — the train (page) moves, but the
        ladybug (element) stays put relative to the glass (viewport).
      </p>
      <p className="section-p">
        <code className="inline-code">inset: 0px</code> is a shorthand for{' '}
        <code className="inline-code">top: 0; right: 0; bottom: 0; left: 0</code> — it stretches
        the element to all four edges simultaneously.
      </p>

      <h3 className="section-h3">The Impossible Condition</h3>
      <div className="callout-box">
        <strong>Why does this work?</strong> CSS can't satisfy{' '}
        <code className="inline-code">left: 0</code>,{' '}
        <code className="inline-code">right: 0</code>, AND{' '}
        <code className="inline-code">width: 12rem</code> simultaneously — the element can't be 0px
        from both sides AND have a fixed width. Without auto margins, CSS resolves the conflict by
        anchoring to the language-start edge (left). With <code className="inline-code">margin: auto</code>,
        CSS distributes the leftover space equally on both sides — centering the element.
        This trick works both horizontally <em>and</em> vertically.
      </div>

      <DemoContainer
        title="Demo 4a — Centred modal / fixed positioning"
        controls={
          <>
            <SliderControl label="Container Width" value={modalWidth} min={30} max={100} unit="%" onChange={setModalWidth} />
            <SliderControl label="Container Height" value={modalHeight} min={80} max={300} unit="px" onChange={setModalHeight} />
            <ToggleButton label="Reveal Margin" active={revealModalMargin} onToggle={() => setRevealModalMargin(v => !v)} />
          </>
        }
        preview={
          <div className="demo-viewport" style={{ width: `${modalWidth}%`, height: `${modalHeight}px`, position: 'relative', overflow: 'hidden' }}>
            <div
              className="demo-element"
              style={{ position: 'absolute', inset: 0, width: '12rem', height: '4rem', maxWidth: '100%', maxHeight: '100%', margin: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              modal
            </div>
            {revealModalMargin && (
              <>
                <div className="margin-overlay-top" style={{ top: 0, left: 0, right: 0, height: `calc(50% - 2rem)` }} />
                <div className="margin-overlay-bottom" style={{ bottom: 0, left: 0, right: 0, height: `calc(50% - 2rem)` }} />
                <div className="margin-overlay-left" style={{ top: 0, bottom: 0, left: 0, width: `calc(50% - 6rem)` }} />
                <div className="margin-overlay-right" style={{ top: 0, bottom: 0, right: 0, width: `calc(50% - 6rem)` }} />
              </>
            )}
          </div>
        }
      />

      <CodeBlock code={`.element {\n  position: fixed;\n  inset: 0px;\n  width: 12rem;\n  height: 4rem;\n  max-width: 100vw;\n  max-height: 100dvh;\n  margin: auto;\n}\n/* Demo uses position:absolute to stay within this box — in real use, position:fixed anchors to the viewport */`} />

      <h3 className="section-h3">Cookie Banner — Bottom Anchored</h3>
      <p className="section-p">
        You don't have to centre on both axes. By setting only{' '}
        <code className="inline-code">left: 0</code> and <code className="inline-code">right: 0</code>{' '}
        with <code className="inline-code">margin-inline: auto</code>, you can horizontally centre
        a fixed-position element while anchoring it to the bottom of the viewport.
      </p>

      <DemoContainer
        title="Demo 4b — Cookie banner (bottom-anchored)"
        controls={
          <SliderControl label="Container Width" value={bannerWidth} min={30} max={100} unit="%" onChange={setBannerWidth} />
        }
        preview={
          <div className="demo-viewport" style={{ width: `${bannerWidth}%`, position: 'relative', overflow: 'hidden', minHeight: '180px' }}>
            <div style={{
              position: 'absolute', left: 0, right: 0, bottom: '8px',
              width: '12rem', maxWidth: 'calc(100% - 16px)', marginInline: 'auto',
              background: 'var(--ec-surface-2)', border: '1px solid var(--ec-border)',
              borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem',
            }}>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.75rem', color: 'var(--ec-text)' }}>We use cookies to improve your experience.</p>
              <button style={{ background: 'var(--ec-teal)', color: 'var(--ec-bg)', border: 'none', borderRadius: 'var(--radius-sm)', padding: '4px 12px', fontSize: '0.75rem', cursor: 'pointer' }}>
                Sounds good
              </button>
            </div>
          </div>
        }
      />

      <CodeBlock code={`.banner {\n  position: fixed;\n  left: 0px;\n  right: 0px;\n  bottom: 8px;\n  width: 12rem;\n  max-width: calc(100vw - 16px);\n  margin-inline: auto;\n}\n/* Demo uses position:absolute to stay within this box — in real use, position:fixed anchors to the viewport */`} />

      <h3 className="section-h3">Unknown Sizes — fit-content</h3>
      <p className="section-p">
        When you don't know the element's dimensions in advance, use{' '}
        <code className="inline-code">width: fit-content; height: fit-content</code>. The element
        shrink-wraps its content, and <code className="inline-code">margin: auto</code> still centres it.
      </p>

      <DemoContainer
        title="Demo 4c — Unknown sizes (fit-content)"
        controls={
          <SliderControl label="Number of Characters" value={charCount} min={1} max={25} unit=" chars" onChange={setCharCount} />
        }
        preview={
          <div className="demo-viewport" style={{ position: 'relative', minHeight: '140px' }}>
            <div
              className="demo-element"
              style={{ position: 'absolute', inset: 0, width: 'fit-content', height: 'fit-content', margin: 'auto', padding: '0.5rem 1rem' }}
            >
              {'A'.repeat(charCount)}
            </div>
          </div>
        }
      />

      <CodeBlock code={`.element {\n  position: fixed;\n  inset: 0;\n  width: fit-content;\n  height: fit-content;\n  margin: auto;\n}\n/* Demo uses position:absolute to stay within this box — in real use, position:fixed anchors to the viewport */`} />

      <h3 className="section-h3">Off-Centre Centering</h3>
      <p className="section-p">
        Because the element is suspended between its boundaries, you can nudge the centre point
        by changing one of the inset values. The element stays centred within its remaining space.
      </p>

      <DemoContainer
        title="Demo 4d — Off-centre centering"
        controls={
          <SliderControl label="Bottom Offset" value={offset} min={0} max={100} unit="px" onChange={setOffset} />
        }
        preview={
          <div className="demo-viewport" style={{ position: 'relative', overflow: 'hidden', minHeight: '220px' }}>
            <div
              className="demo-element"
              style={{ position: 'absolute', inset: 0, bottom: `${offset}px`, width: '14rem', height: '5rem', margin: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              element
            </div>
          </div>
        }
      />

      <p className="section-p" style={{ fontSize: '0.82rem', color: 'var(--ec-text-muted)' }}>
        Offset = {offset}px → element moves {Math.round(offset / 2)}px upward
      </p>

      <div className="callout-box">
        <strong>Why half?</strong> The element is suspended between its top and bottom boundaries.
        When you increase <code className="inline-code">bottom</code>, you shift the lower boundary
        upward — shrinking the total space. The element recentres within that smaller space, so it
        moves up by half the offset amount.
      </div>

      <CodeBlock code={`.element {\n  position: fixed;\n  inset: 0px;\n  bottom: ${offset}px; /* ← your offset */\n  width: 14rem;\n  height: 5rem;\n  margin: auto;\n}\n/* Demo uses position:absolute to stay within this box — in real use, position:fixed anchors to the viewport */`} />
    </div>
  );
}

export default PositionedTab;
