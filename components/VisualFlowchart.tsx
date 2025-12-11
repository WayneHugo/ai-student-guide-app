import React from 'react';
import { ArrowDown, ArrowRight, GraduationCap, Scale } from 'lucide-react';

const VisualFlowchart: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 pb-24 md:pb-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-2">Decision Flowchart</h2>
        <p className="text-gray-600">Follow this path before starting any assignment.</p>
      </div>

      <div className="relative flex flex-col items-center space-y-8">
        
        {/* Step 1: Start */}
        <div className="w-full max-w-md bg-ukzn-black text-white p-4 rounded-xl text-center shadow-md relative z-10">
          <h3 className="font-bold text-lg">Start: Received Assignment</h3>
          <p className="text-xs text-gray-300 mt-1">What is the purpose of this work?</p>
        </div>

        <ArrowDown className="w-8 h-8 text-gray-300" />

        {/* Step 2: Work Type Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl relative">
          
          {/* Left Branch: Learning */}
          <div className="flex flex-col items-center">
             <div className="bg-green-100 border-2 border-green-500 p-4 rounded-xl text-center w-full relative z-10">
                <GraduationCap className="w-8 h-8 text-green-700 mx-auto mb-2" />
                <h4 className="font-bold text-green-900">Formative Work</h4>
                <p className="text-xs text-green-800">Learning, Practice, Drafts</p>
             </div>
             <ArrowDown className="w-6 h-6 text-green-300 my-2" />
             <div className="bg-green-50 border border-green-200 p-4 rounded-lg text-center w-full text-sm text-green-900">
               <strong>GREEN LIGHT</strong><br/>
               Use AI to tutor you.<br/>
               Experiment freely.<br/>
               (No declaration needed)
             </div>
          </div>

          {/* Right Branch: Assessment */}
          <div className="flex flex-col items-center">
             <div className="bg-red-50 border-2 border-ukzn-red p-4 rounded-xl text-center w-full relative z-10">
                <Scale className="w-8 h-8 text-ukzn-red mx-auto mb-2" />
                <h4 className="font-bold text-red-900">Summative Work</h4>
                <p className="text-xs text-red-800">Graded Assessments, Exams</p>
             </div>
             
             <ArrowDown className="w-6 h-6 text-red-300 my-2" />
             
             {/* Assessment Logic Block */}
             <div className="bg-white border-2 border-dashed border-gray-300 p-6 rounded-xl w-full relative">
               <p className="font-bold text-center text-gray-900 mb-4 border-b pb-2">Check Module Outline</p>
               
               <div className="space-y-4">
                  {/* Level 1 */}
                  <div className="flex items-start">
                    <div className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded mr-3 shrink-0 mt-1">Level 1</div>
                    <div className="text-sm">
                      <span className="font-bold block text-gray-800">No Restriction</span>
                      <span className="text-gray-600 text-xs">Must disclose use. Must verify facts.</span>
                    </div>
                  </div>

                  {/* Level 2 */}
                  <div className="flex items-start">
                    <div className="bg-ukzn-gold text-ukzn-black text-xs font-bold px-2 py-1 rounded mr-3 shrink-0 mt-1">Level 2</div>
                    <div className="text-sm">
                      <span className="font-bold block text-gray-800">Specific Use Only</span>
                      <span className="text-gray-600 text-xs">e.g. "Only for grammar" or "Only for code". Log everything.</span>
                    </div>
                  </div>

                   {/* Level 3 */}
                   <div className="flex items-start">
                    <div className="bg-ukzn-red text-white text-xs font-bold px-2 py-1 rounded mr-3 shrink-0 mt-1">Level 3</div>
                    <div className="text-sm">
                      <span className="font-bold block text-gray-800">No AI Allowed</span>
                      <span className="text-gray-600 text-xs">Strict prohibition. Use is misconduct.</span>
                    </div>
                  </div>
               </div>
             </div>
          </div>
        </div>

        <ArrowDown className="w-8 h-8 text-gray-300" />

        {/* Final Outcome */}
        <div className="w-full max-w-md bg-white border border-gray-200 p-4 rounded-xl text-center shadow-sm">
           <h3 className="font-bold text-gray-900">Final Requirement</h3>
           <p className="text-sm text-gray-600 mt-1">If AI was used (Level 1 or 2):</p>
           <div className="flex justify-center gap-2 mt-3">
             <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-bold">Fill Declaration Form</span>
             <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-bold">Submit Prompt Log</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default VisualFlowchart;