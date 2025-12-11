import React from 'react';
import { Brain, Link, ShieldAlert, Zap, FileText, GitMerge } from 'lucide-react';
import { ViewState } from '../types';

interface HeroProps {
  onChangeView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ onChangeView }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4 md:p-6 space-y-8 md:space-y-12 max-w-5xl mx-auto">
      <div className="text-center space-y-4 md:space-y-6 mt-4 md:mt-0">
        <h1 className="text-3xl md:text-5xl font-bold text-ukzn-black tracking-tight font-serif leading-tight">
          UKZN AI Guide <span className="text-ukzn-gold">Companion</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          AI is here. How you use it will shape your mind. Will you choose the path of <span className="font-bold text-ukzn-black">Mastery</span> or <span className="font-bold text-ukzn-black">Dependency</span>?
        </p>

        {/* Quick Access Buttons for Rules & Visuals */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-4">
          <button
            onClick={() => onChangeView('RULES')}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-ukzn-black transition-all shadow-sm"
          >
            <FileText className="w-4 h-4 mr-2 text-ukzn-gold" />
            Read Official Rules
          </button>
          <button
            onClick={() => onChangeView('FLOWCHART')}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-ukzn-black transition-all shadow-sm"
          >
            <GitMerge className="w-4 h-4 mr-2 text-ukzn-gold" />
            View Process Flowchart
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full">
        {/* Path of Mastery */}
        <div className="relative group bg-white border border-gray-200 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-green-500"></div>
          <div className="flex items-center mb-4 text-green-600">
            <Brain className="w-6 h-6 md:w-8 md:h-8 mr-3" />
            <h3 className="text-xl md:text-2xl font-bold font-serif">Path of Mastery</h3>
          </div>
          <p className="text-gray-600 mb-6 text-sm md:text-base">
            Intellectual Sovereignty. You use AI as a thinking partner, not a replacement. You stay in control, verify everything, and build genuine understanding.
          </p>
          <ul className="space-y-2 mb-8 text-sm text-gray-700">
            <li className="flex items-start"><Zap className="w-4 h-4 mr-2 mt-1 text-green-500 shrink-0" /> AI extends your capabilities.</li>
            <li className="flex items-start"><Zap className="w-4 h-4 mr-2 mt-1 text-green-500 shrink-0" /> You verify all facts.</li>
            <li className="flex items-start"><Zap className="w-4 h-4 mr-2 mt-1 text-green-500 shrink-0" /> You own the final work.</li>
          </ul>
          <button 
            onClick={() => onChangeView('WORKFLOWS')}
            className="w-full py-3 px-4 bg-gray-50 hover:bg-green-50 text-green-700 font-semibold rounded-lg border border-green-200 transition-colors active:bg-green-100"
          >
            Learn How to Master AI
          </button>
        </div>

        {/* Path of Dependency */}
        <div className="relative group bg-white border border-gray-200 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-ukzn-red"></div>
          <div className="flex items-center mb-4 text-ukzn-red">
            <Link className="w-6 h-6 md:w-8 md:h-8 mr-3" />
            <h3 className="text-xl md:text-2xl font-bold font-serif">Path of Dependency</h3>
          </div>
          <p className="text-gray-600 mb-6 text-sm md:text-base">
            The "Colonised Mind". You let AI do the thinking. You panic without it. You gain credentials without competence and risk academic misconduct.
          </p>
          <ul className="space-y-2 mb-8 text-sm text-gray-700">
            <li className="flex items-start"><ShieldAlert className="w-4 h-4 mr-2 mt-1 text-red-500 shrink-0" /> AI replaces your thinking.</li>
            <li className="flex items-start"><ShieldAlert className="w-4 h-4 mr-2 mt-1 text-red-500 shrink-0" /> You submit fake citations.</li>
            <li className="flex items-start"><ShieldAlert className="w-4 h-4 mr-2 mt-1 text-red-500 shrink-0" /> You cannot defend your work.</li>
          </ul>
          <button 
             onClick={() => onChangeView('DECISION_TREE')}
             className="w-full py-3 px-4 bg-gray-50 hover:bg-red-50 text-ukzn-red font-semibold rounded-lg border border-red-200 transition-colors active:bg-red-100"
          >
            Check Your Risk Level
          </button>
        </div>
      </div>
      
      <p className="text-[10px] md:text-xs text-gray-400 italic mt-8 text-center">
        Based on the official UKZN Principles and Guidelines on the Use of Generative Artificial Intelligence Tools in Academic Work (Effective 1 Jan 2025).
      </p>
    </div>
  );
};

export default Hero;