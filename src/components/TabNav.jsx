/**
 * @file TabNav.jsx
 * @description Horizontal tab navigation bar.
 */
import React from 'react';

/** @type {Array<{id: string, label: string}>} */
export const TABS = [
  { id: 'intro',      label: '1. Introduction'    },
  { id: 'auto',       label: '2. Auto Margins'     },
  { id: 'flexbox',    label: '3. Flexbox'          },
  { id: 'positioned', label: '4. Positioned'       },
  { id: 'grid',       label: '5. CSS Grid'         },
  { id: 'text',       label: '6. Text'             },
  { id: 'future',     label: '7. The Future'       },
  { id: 'decision',   label: '8. Decision Tree'    },
];

/**
 * Tab navigation bar.
 * @param {{ activeTab: string, onTabChange: function }} props
 */
function TabNav({ activeTab, onTabChange }) {
  return (
    <nav className="tab-nav" role="tablist">
      <div className="tab-nav-inner">
        {TABS.map(tab => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default TabNav;
