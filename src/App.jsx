/**
 * @file App.jsx
 * @description Root application component. Manages active tab state and renders layout.
 * @author Simon Rundell, Dept of ITDD, Exeter College
 */
import { useState } from 'react';
import Header from './components/Header';
import TabNav from './components/TabNav';
import CMFloatAd from './components/CMFloatAd';
import IntroTab from './tabs/IntroTab';
import AutoMarginsTab from './tabs/AutoMarginsTab';
import FlexboxTab from './tabs/FlexboxTab';
import PositionedTab from './tabs/PositionedTab';
import GridTab from './tabs/GridTab';
import TextTab from './tabs/TextTab';
import FutureTab from './tabs/FutureTab';
import DecisionTreeTab from './tabs/DecisionTreeTab';
import './styles/main.css';

/** Map of tab IDs to their components */
const TAB_COMPONENTS = {
  intro:      IntroTab,
  auto:       AutoMarginsTab,
  flexbox:    FlexboxTab,
  positioned: PositionedTab,
  grid:       GridTab,
  text:       TextTab,
  future:     FutureTab,
  decision:   DecisionTreeTab,
};

function App() {
  const [activeTab, setActiveTab] = useState('intro');

  const ActiveComponent = TAB_COMPONENTS[activeTab];

  return (
    <div className="app-wrapper">
      <Header />
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="tab-content">
        <ActiveComponent onTabChange={setActiveTab} />
      </main>
      <CMFloatAd color="#6e6e6e" />
    </div>
  );
}

export default App;
