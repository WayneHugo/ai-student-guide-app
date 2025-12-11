import React, { useState } from 'react';
import { LogEntry } from '../types';
import { Copy, Check } from 'lucide-react';

const LogBuilder: React.FC = () => {
  const [entry, setEntry] = useState<LogEntry>({
    date: new Date().toISOString().split('T')[0],
    tool: '',
    prompt: '',
    usageDescription: '',
    verification: ''
  });
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setEntry({ ...entry, [e.target.name]: e.target.value });
  };

  const generateLogText = () => {
    return `AI INTERACTION LOG
Date: ${entry.date}
Tool: ${entry.tool}
Prompt: "${entry.prompt}"
Use Case: ${entry.usageDescription}
Verification Method: ${entry.verification}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateLogText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 pb-24 md:pb-6">
      <div className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">AI Log Builder</h2>
        <p className="text-sm md:text-base text-gray-600 mt-2">
          Keep an interaction log to prove your mastery. This makes filling out the UKZN AI Declaration Form easy.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-1">Date</label>
            <input 
              type="date" 
              name="date" 
              value={entry.date} 
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-ukzn-gold focus:border-transparent outline-none text-gray-900 bg-white"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-1">Tool & Version</label>
            <input 
              type="text" 
              name="tool" 
              placeholder="e.g., ChatGPT-4, Claude Sonnet 3.5"
              value={entry.tool} 
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-ukzn-gold focus:border-transparent outline-none text-gray-900 bg-white placeholder-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 mb-1">Your Prompt</label>
            <textarea 
              name="prompt" 
              placeholder="What exactly did you ask?"
              value={entry.prompt} 
              onChange={handleChange}
              rows={3}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-ukzn-gold focus:border-transparent outline-none text-gray-900 bg-white placeholder-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 mb-1">How did you use it?</label>
            <textarea 
              name="usageDescription" 
              placeholder="e.g., To suggest theoretical frameworks..."
              value={entry.usageDescription} 
              onChange={handleChange}
              rows={3}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-ukzn-gold focus:border-transparent outline-none text-gray-900 bg-white placeholder-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 mb-1">Verification (Crucial)</label>
            <textarea 
              name="verification" 
              placeholder="How did you check the facts? e.g., Cross-checked with JSTOR..."
              value={entry.verification} 
              onChange={handleChange}
              rows={3}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-ukzn-gold focus:border-transparent outline-none bg-green-50 border-green-200 text-gray-900 placeholder-green-700/50"
            />
          </div>
        </div>

        {/* Preview Card */}
        <div className="bg-gray-900 rounded-xl p-4 md:p-6 text-gray-300 font-mono text-sm overflow-hidden relative shadow-lg h-fit lg:sticky lg:top-6 mb-12 lg:mb-0">
          <div className="absolute top-4 right-4">
            <button 
              onClick={handleCopy}
              className="flex items-center space-x-2 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              title="Copy to clipboard"
            >
              <span className="text-xs font-sans font-bold text-white uppercase">Copy</span>
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-white" />}
            </button>
          </div>
          <h3 className="text-gray-500 uppercase tracking-wider text-xs font-bold mb-4">Preview</h3>
          <pre className="whitespace-pre-wrap font-mono text-gray-100 text-xs md:text-sm">{generateLogText()}</pre>
          
          <div className="mt-8 pt-4 border-t border-gray-700">
            <p className="text-xs text-gray-500">
              Tip: Save this in a Word document for your records. It proves you were in control of the process.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogBuilder;