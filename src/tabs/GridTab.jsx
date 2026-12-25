/**
 * @file GridTab.jsx
 * @description CSS Grid centering tab — place-content, percentage sizes, stacking, place-items.
 */
import React, { useState } from 'react';
import DemoContainer from '../components/DemoContainer';
import SliderControl from '../components/SliderControl';
import RadioControl from '../components/RadioControl';
import ToggleButton from '../components/ToggleButton';
import CodeBlock from '../components/CodeBlock';

const LAYOUT_OPTIONS = [
  { value: 'flexbox', label: 'Flexbox' },
  { value: 'grid',    label: 'CSS Grid' },
];

const PLACE_ITEMS_OPTIONS = [
  { value: 'start',  label: 'start (default)' },
  { value: 'center', label: 'center' },
];

const ITEM_SIZES = [
  { w: 80,  h: 40 },
  { w: 120, h: 60 },
  { w: 60,  h: 80 },
  { w: 100, h: 50 },
];

const ITEM_COLORS = ['var(--ec-item-1)', 'var(--ec-item-2)', 'var(--ec-item-3)', 'var(--ec-item-4)'];
const ITEM_TEXT_COLORS = ['var(--ec-bg)', 'var(--ec-white)', 'var(--ec-white)', 'var(--ec-bg)'];

/**
 * CSS Grid tab — teaches place-content:center, stacking, and place-items.
 */
function GridTab() {
  const [basicWidth, setBasicWidth] = useState(80);
  const [basicHeight, setBasicHeight] = useState(160);
  const [layoutMode, setLayoutMode] = useState('flexbox');
  const [elementWidth, setElementWidth] = useState(50);
  const [elementHeight, setElementHeight] = useState(50);
  const [stackItems, setStackItems] = useState(2);
  const [showStackGrid, setShowStackGrid] = useState(false);
  const [placeItems, setPlaceItems] = useState('start');
  const [placeItemsCount, setPlaceItemsCount] = useState(3);
  const [showPlaceGrid, setShowPlaceGrid] = useState(false);

  const containerStyle = layoutMode === 'flexbox'
    ? { display: 'flex', justifyContent: 'center', alignItems: 'center' }
    : { display: 'grid', placeContent: 'center' };

  return (
    <div>
      <h2 className="section-h2">CSS Grid</h2>
      <p className="section-p">
        CSS Grid offers the most concise centering syntax:{' '}
        <code className="inline-code">display: grid; place-content: center</code>. That's it —
        just two declarations on the parent element.
      </p>
      <p className="section-p">
        <code className="inline-code">place-content</code> is a shorthand for{' '}
        <code className="inline-code">justify-content</code> and{' '}
        <code className="inline-code">align-content</code> — it creates a 1×1 grid with the content
        centred in that cell.
      </p>

      <DemoContainer
        title="Demo 5a — Basic grid centering"
        controls={
          <>
            <SliderControl label="Container Width" value={basicWidth} min={30} max={100} unit="%" onChange={setBasicWidth} />
            <SliderControl label="Container Height" value={basicHeight} min={80} max={300} unit="px" onChange={setBasicHeight} />
          </>
        }
        preview={
          <div className="demo-viewport" style={{ width: `${basicWidth}%`, height: `${basicHeight}px`, display: 'grid', placeContent: 'center' }}>
            <div className="demo-element">element</div>
          </div>
        }
      />

      <CodeBlock code={`.container {\n  display: grid;\n  place-content: center;\n}`} />

      <h3 className="section-h3">Flexbox vs Grid: Percentage Sizes</h3>
      <p className="section-p">
        A key difference between Flexbox and Grid: when you set percentage widths/heights on children,
        the reference point is different. In Flexbox, percentages are relative to the parent container.
        In Grid, they're relative to the auto-sized grid cell — which shrinkwraps its content —
        causing surprising results.
      </p>

      <DemoContainer
        title="Demo 5b — Flexbox vs Grid: percentage sizes"
        controls={
          <>
            <RadioControl label="Layout Algorithm" options={LAYOUT_OPTIONS} value={layoutMode} onChange={setLayoutMode} />
            <SliderControl label="Element Width" value={elementWidth} min={20} max={80} unit="%" onChange={setElementWidth} />
            <SliderControl label="Element Height" value={elementHeight} min={20} max={80} unit="%" onChange={setElementHeight} />
          </>
        }
        preview={
          <div className="demo-viewport" style={{ ...containerStyle, minHeight: '200px' }}>
            <div
              className="demo-element"
              style={{ width: `${elementWidth}%`, height: `${elementHeight}%`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              element
            </div>
          </div>
        }
      />

      <div className="callout-box">
        <strong>Why does Grid behave differently?</strong> In Flexbox, percentage dimensions are
        relative to the <em>parent container</em>. In Grid, they're relative to the{' '}
        <em>grid cell</em>, which is auto-sized to fit its content. Since the content has no
        intrinsic size before layout, the cell collapses — and percentage sizes resolve to 0.
      </div>

      <CodeBlock code={layoutMode === 'flexbox'
        ? `.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.element {\n  width: ${elementWidth}%;\n  height: ${elementHeight}%;\n}`
        : `.container {\n  display: grid;\n  place-content: center;\n}\n.element {\n  width: ${elementWidth}%;\n  height: ${elementHeight}%;\n}`
      } />

      <h3 className="section-h3">Stacking Elements</h3>
      <p className="section-p">
        Grid has a superpower: multiple elements can share the same grid cell using{' '}
        <code className="inline-code">grid-row: 1; grid-column: 1</code>. Combined with{' '}
        <code className="inline-code">place-content: center</code>, this stacks and centres all
        elements simultaneously — without any positioning hacks.
      </p>

      <DemoContainer
        title="Demo 5c — Stacking elements"
        controls={
          <>
            <SliderControl label="Number of items" value={stackItems} min={1} max={4} unit=" items" onChange={setStackItems} />
            <ToggleButton label="Reveal Grid Cell" active={showStackGrid} onToggle={() => setShowStackGrid(v => !v)} />
          </>
        }
        preview={
          <div className="demo-viewport" style={{ display: 'grid', placeContent: 'center', minHeight: '200px', position: 'relative' }}>
            {Array.from({ length: stackItems }, (_, i) => (
              <div
                key={i}
                style={{
                  gridRow: 1, gridColumn: 1,
                  width: ITEM_SIZES[i].w, height: ITEM_SIZES[i].h,
                  background: ITEM_COLORS[i], color: ITEM_TEXT_COLORS[i],
                  borderRadius: 'var(--radius-sm)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontFamily: 'var(--font-code)', fontWeight: 'bold',
                  opacity: 0.85,
                }}
              >
                item {i + 1}
              </div>
            ))}
            {showStackGrid && (
              <div style={{
                gridRow: 1, gridColumn: 1,
                width: ITEM_SIZES[Math.min(stackItems, 4) - 1].w,
                height: ITEM_SIZES[Math.min(stackItems, 4) - 1].h,
                border: '2px dashed rgba(255,100,100,0.7)',
                borderRadius: 'var(--radius-sm)',
                pointerEvents: 'none',
              }} />
            )}
          </div>
        }
      />

      <CodeBlock code={`.container {\n  display: grid;\n  place-content: center;\n}\n\n.element {\n  grid-row: 1;\n  grid-column: 1;\n}`} />

      <h3 className="section-h3">place-items Alignment</h3>
      <p className="section-p">
        When stacked items have different sizes, <code className="inline-code">place-items: center</code>{' '}
        aligns them all to the centre of the grid cell, rather than the default start corner.
      </p>

      <DemoContainer
        title="Demo 5d — place-items alignment"
        controls={
          <>
            <RadioControl label="place-items" options={PLACE_ITEMS_OPTIONS} value={placeItems} onChange={setPlaceItems} />
            <SliderControl label="Items" value={placeItemsCount} min={1} max={4} unit=" items" onChange={setPlaceItemsCount} />
            <ToggleButton label="Reveal Grid Cell" active={showPlaceGrid} onToggle={() => setShowPlaceGrid(v => !v)} />
          </>
        }
        preview={
          <div className="demo-viewport" style={{ display: 'grid', placeContent: 'center', placeItems, minHeight: '220px' }}>
            {Array.from({ length: placeItemsCount }, (_, i) => (
              <div
                key={i}
                style={{
                  gridRow: 1, gridColumn: 1,
                  width: ITEM_SIZES[i].w, height: ITEM_SIZES[i].h,
                  background: ITEM_COLORS[i], color: ITEM_TEXT_COLORS[i],
                  borderRadius: 'var(--radius-sm)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontFamily: 'var(--font-code)', fontWeight: 'bold',
                  opacity: 0.85,
                }}
              >
                item {i + 1}
              </div>
            ))}
            {showPlaceGrid && (
              <div style={{
                gridRow: 1, gridColumn: 1,
                width: Math.max(...ITEM_SIZES.slice(0, placeItemsCount).map(s => s.w)),
                height: Math.max(...ITEM_SIZES.slice(0, placeItemsCount).map(s => s.h)),
                border: '2px dashed rgba(255,100,100,0.7)',
                borderRadius: 'var(--radius-sm)',
                pointerEvents: 'none',
              }} />
            )}
          </div>
        }
      />

      <CodeBlock code={`.container {\n  display: grid;\n  place-content: center;\n  place-items: ${placeItems}; /* ← changes */\n}\n\n.element {\n  grid-row: 1;\n  grid-column: 1;\n}`} />
    </div>
  );
}

export default GridTab;
