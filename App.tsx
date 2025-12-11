
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import DecisionTree from './components/DecisionTree';
import WorkflowGuide from './components/WorkflowGuide';
import LogBuilder from './components/LogBuilder';
import Advisor from './components/Advisor';
import RulesList from './components/RulesList';
import VisualFlowchart from './components/VisualFlowchart';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return <Hero onChangeView={setCurrentView} />;
      case 'DECISION_TREE':
        // Passing the navigation function so buttons inside DecisionTree work
        return <DecisionTree onNavigate={setCurrentView} />;
      case 'WORKFLOWS':
        return <WorkflowGuide />;
      case 'LOG_BUILDER':
        return <LogBuilder />;
      case 'ADVISOR':
        return <Advisor />;
      case 'RULES':
        return <RulesList />;
      case 'FLOWCHART':
        return <VisualFlowchart />;
      default:
        return <Hero onChangeView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 selection:bg-ukzn-gold selection:text-white">
      <Navigation currentView={currentView} setView={setCurrentView} />
      
      <main className="animate-fade-in pb-12">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
