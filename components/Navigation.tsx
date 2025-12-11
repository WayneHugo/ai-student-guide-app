import React from 'react';
import { ViewState } from '../types';
import { Home, Book, MessageSquare, FileText, Map, Scale } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems: { id: ViewState; label: string; icon: React.ElementType }[] = [
    { id: 'HOME', label: 'Home', icon: Home },
    { id: 'DECISION_TREE', label: 'Check', icon: Map },
    { id: 'WORKFLOWS', label: 'Guides', icon: Book },
    { id: 'LOG_BUILDER', label: 'Log', icon: FileText },
    { id: 'ADVISOR', label: 'Advisor', icon: MessageSquare },
  ];

  return (
    <>
      {/* TOP BAR - Branding & Desktop Nav */}
      <nav className="bg-white sticky top-0 z-50 border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => setView('HOME')}
            >
              {/* UKZN Logo */}
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/thumb/8/8a/University_of_KwaZulu-Natal_Logo.svg/1200px-University_of_KwaZulu-Natal_Logo.svg.png" 
                alt="UKZN Logo" 
                className="h-10 md:h-12 mr-3 object-contain"
              />
              <div className="flex flex-col justify-center">
                <span className="font-bold text-gray-900 text-base md:text-lg tracking-tight leading-tight">UKZN AI Guide</span>
                <span className="text-[9px] md:text-[10px] text-ukzn-gold uppercase tracking-widest font-semibold">Student Companion</span>
              </div>
            </div>
            
            {/* Desktop Navigation (Hidden on Mobile) */}
            <div className="hidden md:flex space-x-1 md:space-x-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === item.id 
                      ? 'bg-gray-900 text-ukzn-gold shadow-sm' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${currentView === item.id ? 'text-ukzn-gold' : 'text-gray-500'} mr-2`} />
                  <span>{item.label}</span>
                </button>
              ))}
               {/* Extra Rules Link for Desktop */}
               <button
                  onClick={() => setView('RULES')}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === 'RULES' 
                      ? 'bg-gray-900 text-ukzn-gold shadow-sm' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Scale className={`w-4 h-4 ${currentView === 'RULES' ? 'text-ukzn-gold' : 'text-gray-500'} mr-2`} />
                  <span>Rules</span>
                </button>
            </div>
          </div>
        </div>
      </nav>

      {/* BOTTOM BAR - Mobile Navigation Only */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className="flex flex-col items-center justify-center w-full h-full space-y-1"
            >
              <item.icon className={`w-6 h-6 ${currentView === item.id ? 'text-ukzn-gold fill-current' : 'text-gray-400'}`} />
              <span className={`text-[10px] font-medium ${currentView === item.id ? 'text-gray-900' : 'text-gray-500'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Spacer for bottom nav on mobile */}
      <div className="h-16 md:hidden"></div>
    </>
  );
};

export default Navigation;