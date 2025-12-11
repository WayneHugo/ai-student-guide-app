
import React, { useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info, ArrowRight } from 'lucide-react';
import { ModuleLevel, WorkType, ViewState } from '../types';

interface DecisionTreeProps {
  onNavigate: (view: ViewState) => void;
}

const DecisionTree: React.FC<DecisionTreeProps> = ({ onNavigate }) => {
  const [workType, setWorkType] = useState<WorkType | null>(null);
  const [moduleLevel, setModuleLevel] = useState<ModuleLevel | null>(null);

  const getResult = () => {
    if (!workType) return null;

    // Formative Logic
    if (workType === WorkType.FORMATIVE) {
      return (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 animate-fade-in">
          <div className="flex items-center text-green-800 mb-3">
            <CheckCircle2 className="w-6 h-6 mr-2" />
            <h3 className="text-xl font-bold">Green Light: Learning Phase</h3>
          </div>
          <p className="text-green-800 mb-4">
            This is about building <strong>YOUR</strong> capacity. You have freedom to experiment.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-green-900 mb-6">
            <li>Use AI as a tutor or debate partner.</li>
            <li>Ask it to explain difficult concepts.</li>
            <li>Generate practice quizzes.</li>
          </ul>
          <div className="p-4 bg-white rounded-lg border border-green-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
                <div className="font-bold text-green-900">Document your learning</div>
                <div className="text-sm text-green-700">Keep a record of your prompts to show your lecturer.</div>
            </div>
            <button 
              onClick={() => onNavigate('LOG_BUILDER')}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors w-full sm:w-auto justify-center"
            >
                Open Log Builder <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      );
    }

    // Summative Logic
    if (!moduleLevel) return (
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
         <Info className="w-8 h-8 mx-auto text-blue-500 mb-2" />
         <p className="text-blue-900 font-medium">For assessment, you MUST check your Module Outline. Which level is it?</p>
      </div>
    );

    if (moduleLevel === ModuleLevel.LEVEL_3) {
      return (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 animate-fade-in">
          <div className="flex items-center text-ukzn-red mb-3">
            <XCircle className="w-6 h-6 mr-2" />
            <h3 className="text-xl font-bold">STOP: No AI Permitted</h3>
          </div>
          <p className="text-red-900 mb-2">
            This module restricts AI use, likely to ensure you develop foundational skills independently.
          </p>
          <p className="text-sm text-red-800 font-semibold">
            Using AI here is academic misconduct.
          </p>
        </div>
      );
    }

    if (moduleLevel === ModuleLevel.LEVEL_2) {
      return (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 animate-fade-in">
          <div className="flex items-center text-yellow-800 mb-3">
            <AlertTriangle className="w-6 h-6 mr-2" />
            <h3 className="text-xl font-bold">CAUTION: Limited Use</h3>
          </div>
          <p className="text-yellow-900 mb-4">
            AI is allowed ONLY for specific tasks defined by your lecturer (e.g., grammar checking, code debugging).
          </p>
          <div className="bg-white p-4 rounded-lg border border-yellow-100 mb-4">
             <p className="font-semibold text-yellow-900">Action Required:</p>
             <p className="text-yellow-800 text-sm">Read your assignment brief carefully. If it doesn't explicitly say you can use AI for a task, assume you CANNOT.</p>
          </div>
          <div className="p-4 bg-white/80 rounded-lg border border-yellow-100 flex items-center justify-between">
            <div className="text-sm text-yellow-900 font-medium">If you do use it, you must log it.</div>
            <button 
              onClick={() => onNavigate('LOG_BUILDER')}
              className="text-yellow-800 hover:text-yellow-900 text-sm font-bold underline"
            >
              Go to Log Builder
            </button>
          </div>
        </div>
      );
    }

    if (moduleLevel === ModuleLevel.LEVEL_1) {
      return (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 animate-fade-in">
          <div className="flex items-center text-green-800 mb-3">
            <CheckCircle2 className="w-6 h-6 mr-2" />
            <h3 className="text-xl font-bold">GO: Full Use (With Disclosure)</h3>
          </div>
          <p className="text-green-900 mb-4">
            AI tools can be used for all aspects, BUT you must disclose it.
          </p>
          <div className="bg-white p-4 rounded-lg border border-green-100 space-y-2 mb-4">
             <p className="font-semibold text-green-900">Remember:</p>
             <ul className="list-disc pl-5 text-sm text-green-800">
               <li>You are responsible for the final content.</li>
               <li>You must verify all facts and citations.</li>
               <li>You must fill out the AI Declaration Form.</li>
             </ul>
          </div>
           <div className="p-4 bg-green-100 rounded-lg border border-green-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
                <div className="font-bold text-green-900">Start your Audit Trail</div>
                <div className="text-sm text-green-800">You need to submit a log with your assignment.</div>
            </div>
            <button 
              onClick={() => onNavigate('LOG_BUILDER')}
              className="flex items-center px-4 py-2 bg-green-700 text-white rounded-lg text-sm font-medium hover:bg-green-800 transition-colors w-full sm:w-auto justify-center"
            >
                Open Log Builder <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 pb-24 md:pb-6">
      <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">Permitted Use Checker</h2>
      <p className="text-gray-600 mb-8">UKZN Guideline 6.5 mandates checking your module level before starting.</p>

      <div className="space-y-8">
        {/* Step 1: Work Type */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <span className="bg-gray-100 text-gray-600 w-6 h-6 rounded-full inline-flex items-center justify-center text-xs mr-2">1</span>
            Is this for Learning or Assessment?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => { setWorkType(WorkType.FORMATIVE); setModuleLevel(null); }}
              className={`p-4 rounded-lg border-2 text-left transition-all ${workType === WorkType.FORMATIVE ? 'border-green-500 bg-green-50 ring-1 ring-green-500' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <div className="font-bold text-gray-900">Formative Work</div>
              <div className="text-sm text-gray-600">Practice, studying, drafts. Not graded.</div>
            </button>
            <button
              onClick={() => { setWorkType(WorkType.SUMMATIVE); }}
              className={`p-4 rounded-lg border-2 text-left transition-all ${workType === WorkType.SUMMATIVE ? 'border-ukzn-red bg-red-50/10 ring-1 ring-ukzn-red' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <div className="font-bold text-gray-900">Summative Work</div>
              <div className="text-sm text-gray-600">Essays, exams, thesis, reports. Graded.</div>
            </button>
          </div>
        </div>

        {/* Step 2: Module Level (Only if Summative) */}
        {workType === WorkType.SUMMATIVE && (
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 animate-slide-up">
           <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
             <span className="bg-gray-100 text-gray-600 w-6 h-6 rounded-full inline-flex items-center justify-center text-xs mr-2">2</span>
             Check your Module Outline. What is the AI Level?
           </h3>
           <div className="space-y-3">
             {Object.values(ModuleLevel).map((level) => (
               <button
                 key={level}
                 onClick={() => setModuleLevel(level)}
                 className={`w-full p-3 rounded-lg border text-left transition-all flex items-center justify-between ${moduleLevel === level ? 'border-ukzn-black bg-gray-50 font-semibold text-gray-900' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
               >
                 <span>{level}</span>
                 {moduleLevel === level && <CheckCircle2 className="w-5 h-5 text-ukzn-black" />}
               </button>
             ))}
           </div>
         </div>
        )}

        {/* Result */}
        <div className="pt-4">
          {getResult()}
        </div>
      </div>
    </div>
  );
};

export default DecisionTree;
