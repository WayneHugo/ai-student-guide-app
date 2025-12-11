import React, { useState } from 'react';
import { BookOpen, PenTool, Quote, Code, AlertOctagon, Check, Copy, Terminal } from 'lucide-react';

type WorkflowCategory = 'READING' | 'WRITING' | 'CITATIONS' | 'DATA';

const WorkflowGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<WorkflowCategory>('READING');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const PromptCard = ({ title, badPrompt, masteryPrompt, id, explanation }: any) => (
    <div className="bg-white border border-gray-300 rounded-xl overflow-hidden shadow-sm mb-6">
      <div className="bg-gray-50 p-4 border-b border-gray-200 flex justify-between items-center">
        <h4 className="font-bold text-gray-900 flex items-center text-sm md:text-base">
          <Terminal className="w-4 h-4 mr-2 text-ukzn-black shrink-0" />
          {title}
        </h4>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
        {/* The Mastery Path (First/Top) */}
        <div className="p-4 md:p-5 bg-green-50/30">
          <div className="flex items-center text-green-700 font-bold text-xs uppercase tracking-wider mb-2">
            <Check className="w-3 h-3 mr-1" /> The Mastery Prompt
          </div>
          <div className="relative group">
            <div className="font-mono text-xs md:text-sm text-green-900 bg-green-100/50 p-3 rounded border border-green-200 mb-2 pr-8 break-words whitespace-pre-wrap">
              "{masteryPrompt}"
            </div>
            <button 
              onClick={() => copyToClipboard(masteryPrompt, id)}
              className="absolute top-2 right-2 p-1.5 bg-white rounded shadow-sm hover:bg-gray-100 text-gray-500 transition-all"
              title="Copy Prompt"
            >
              {copiedId === id ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
            </button>
          </div>
          <p className="text-xs text-gray-600">
            <strong>Why it works:</strong> {explanation.good}
          </p>
        </div>

        {/* The Trap (Second/Bottom) */}
        <div className="p-4 md:p-5 bg-red-50/30">
          <div className="flex items-center text-red-700 font-bold text-xs uppercase tracking-wider mb-2">
            <AlertOctagon className="w-3 h-3 mr-1" /> The Dependency Trap
          </div>
          <div className="font-mono text-xs md:text-sm text-red-900 bg-red-100/50 p-3 rounded border border-red-200 mb-2 break-words whitespace-pre-wrap">
            "{badPrompt}"
          </div>
          <p className="text-xs text-gray-600">
            <strong>Why it fails:</strong> {explanation.bad}
          </p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'READING':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-indigo-50 p-5 md:p-6 rounded-xl border border-indigo-200">
              <h3 className="font-serif text-lg md:text-xl font-bold text-indigo-900 mb-2">Goal: Deep Understanding & Interrogation</h3>
              <p className="text-sm md:text-base text-indigo-900">
                Don't use AI to skip the reading. Use it to simulate a seminar discussion where the AI plays the role of a professor or a critic.
              </p>
            </div>

            <PromptCard 
              id="read1"
              title="The Socratic Tutor"
              badPrompt="Summarize this PDF for me."
              masteryPrompt="I am reading [Article Name]. Act as a Socratic tutor. Quiz me on the central thesis and the methodology. Do not give me the answers, but give me hints if I get stuck. Start by asking me what I think the main argument is."
              explanation={{
                bad: "You passively consume a summary that might miss nuances. You don't engage your brain.",
                good: "Forces recall and active engagement. You prove you understood the text."
              }}
            />

            <PromptCard 
              id="read2"
              title="Concept Simplification (Feynman Technique)"
              badPrompt="Explain quantum entanglement."
              masteryPrompt="I am struggling to understand 'Quantum Entanglement' in the context of this paper. Explain it to me using an analogy involving everyday objects, then explain how the author applies this concept to their specific experiment."
              explanation={{
                bad: "Generic explanation that might not relate to your specific course material.",
                good: "Connects the abstract concept directly to the text you are studying."
              }}
            />
          </div>
        );
      case 'WRITING':
        return (
            <div className="space-y-6 animate-fade-in">
            <div className="bg-blue-50 p-5 md:p-6 rounded-xl border border-blue-200">
              <h3 className="font-serif text-lg md:text-xl font-bold text-blue-900 mb-2">Goal: Iterative Refinement</h3>
              <p className="text-sm md:text-base text-blue-900">
                Writing is the process of thinking. If AI writes for you, you haven't thought. Use AI to critique your logic and structure, not to generate sentences.
              </p>
            </div>

            <PromptCard 
              id="write1"
              title="The Harsh Critic (Reverse Outline)"
              badPrompt="Write an essay on climate change impacts."
              masteryPrompt="I have written the following introduction and first paragraph: [PASTE TEXT]. \n\n1. Identify my thesis statement.\n2. Critique the logical flow between the intro and paragraph 1.\n3. Tell me three counter-arguments I have failed to address.\n\nDo not rewrite the text."
              explanation={{
                bad: "Academic misconduct. You verify nothing. It's not your voice.",
                good: "You keep authorship. AI acts as a reviewer, pointing out holes in your logic."
              }}
            />

            <PromptCard 
              id="write2"
              title="Overcoming Writer's Block"
              badPrompt="Start my essay for me."
              masteryPrompt="I am writing about [Topic]. My main argument is [X]. I am stuck on how to move to point [Y]. Give me 5 bullet points of potential transition ideas. I will write the actual sentences."
              explanation={{
                bad: "Dependence. You rely on AI to initiate thought.",
                good: "AI provides options/scaffolding; you choose the path and execute the writing."
              }}
            />
          </div>
        );
      case 'CITATIONS':
        return (
            <div className="space-y-6 animate-fade-in">
            <div className="bg-yellow-50 p-5 md:p-6 rounded-xl border border-yellow-200">
              <h3 className="font-serif text-lg md:text-xl font-bold text-yellow-900 mb-2">Goal: Discovery, Not Fabrication</h3>
              <p className="text-sm md:text-base text-yellow-900 font-bold">
                WARNING: Generative AI hallucinates references. Never trust a citation generated by a text model.
              </p>
            </div>

            <PromptCard 
              id="cite1"
              title="Keyword Discovery (The Library Assistant)"
              badPrompt="Give me 5 references on AI ethics with links."
              masteryPrompt="I need to find academic sources on [Topic] for my literature review. Suggest 10 specific search keywords and boolean strings I can use in Google Scholar or the UKZN Library database. Also suggest 3 seminal authors in this field I should look up."
              explanation={{
                bad: "High risk of fake authors/titles (Hallucination). Leads to disciplinary action.",
                good: "AI helps you navigate the database, but you find the actual, real sources."
              }}
            />

             <PromptCard 
              id="cite2"
              title="Formatting Checker"
              badPrompt="Fix my bibliography."
              masteryPrompt="Here is a citation I formatted in APA 7 style: [Paste Citation]. Check it against standard APA 7 rules and tell me if I missed any punctuation or italics. Do not generate a new citation, just critique mine."
              explanation={{
                bad: "If the AI doesn't know the specific nuances, you won't learn them.",
                good: "You do the work first; AI acts as a proofreader."
              }}
            />
          </div>
        );
      case 'DATA':
        return (
            <div className="space-y-6 animate-fade-in">
            <div className="bg-purple-50 p-5 md:p-6 rounded-xl border border-purple-200">
              <h3 className="font-serif text-lg md:text-xl font-bold text-purple-900 mb-2">Goal: Methodological Rigour</h3>
              <p className="text-sm md:text-base text-purple-900">
                You must understand the "Why" and "How" of your analysis. Code generation is allowed (usually), but blind execution is dangerous.
              </p>
            </div>

            <PromptCard 
              id="data1"
              title="Code Explanation & Debugging"
              badPrompt="Write code to analyze this excel file."
              masteryPrompt="I need to perform a T-Test in Python on a dataset with columns 'Age' and 'Score'. \n1. Write the code.\n2. Add comments to every single line explaining what it does.\n3. Explain the assumptions this test makes about the data."
              explanation={{
                bad: "You get a black box result. If the data is dirty, the result is wrong.",
                good: "You ensure you understand the mechanism. You verify the statistical assumptions."
              }}
            />
          </div>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 pb-24 md:pb-6">
      <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-4 md:mb-6">Workflows of Mastery</h2>
      <p className="text-gray-600 mb-6 md:mb-8 max-w-2xl text-sm md:text-base">
        The difference between "Cheating" and "Smart Use" is often the prompt. 
        Below are templates designed to keep you in the driver's seat (Intellectual Sovereignty).
      </p>
      
      {/* Scrollable Tabs for Mobile */}
      <div className="flex overflow-x-auto space-x-2 pb-4 mb-4 border-b border-gray-200 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
        <button 
          onClick={() => setActiveTab('READING')}
          className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-colors text-sm md:text-base ${activeTab === 'READING' ? 'bg-indigo-100 text-indigo-900 ring-1 ring-indigo-500 font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          <BookOpen className="w-4 h-4 mr-2" /> Reading
        </button>
        <button 
          onClick={() => setActiveTab('WRITING')}
          className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-colors text-sm md:text-base ${activeTab === 'WRITING' ? 'bg-blue-100 text-blue-900 ring-1 ring-blue-500 font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          <PenTool className="w-4 h-4 mr-2" /> Writing
        </button>
        <button 
          onClick={() => setActiveTab('CITATIONS')}
          className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-colors text-sm md:text-base ${activeTab === 'CITATIONS' ? 'bg-yellow-100 text-yellow-900 ring-1 ring-yellow-500 font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          <Quote className="w-4 h-4 mr-2" /> Citations
        </button>
        <button 
          onClick={() => setActiveTab('DATA')}
          className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-colors text-sm md:text-base ${activeTab === 'DATA' ? 'bg-purple-100 text-purple-900 ring-1 ring-purple-500 font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          <Code className="w-4 h-4 mr-2" /> Data
        </button>
      </div>

      {renderContent()}
    </div>
  );
};

export default WorkflowGuide;