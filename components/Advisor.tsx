import React, { useState } from 'react';
import { sendChatMessage } from '../services/geminiService';
import { Send, Bot, AlertTriangle, Loader2, MessageCircle } from 'lucide-react';

const SUGGESTED_QUESTIONS = [
  "What is the difference between Formative and Summative AI use?",
  "How do I disclose that I used AI for brainstorming?",
  "My module is Level 2. Can I use AI to check my grammar?",
  "Is it academic misconduct to ask AI for sources?",
  "Explain the concept of 'Intellectual Sovereignty'.",
  "Can I use ChatGPT to write my introduction if I edit it?",
  "How do I reference AI in my bibliography?",
  "What should I do if the AI gives me wrong information?",
  "Can I upload my lecture notes into an AI tool?",
  "Where can I find the official UKZN AI Declaration form?"
];

const Advisor: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Hello. I am your guide to UKZN's AI policies. I can help you navigate the guidelines, understand module levels, or improve your ethical use of tools.\n\nWhat would you like to know?" }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim()) return;

    const userMessage = textToSend;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setLoading(true);

    const response = await sendChatMessage(userMessage);
    
    setMessages(prev => [...prev, { role: 'ai', text: response }]);
    setLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-3xl mx-auto md:p-4 h-[calc(100vh-64px-64px)] md:h-[85vh] flex flex-col pb-safe">
      <div className="bg-white md:rounded-xl shadow-sm border-x md:border border-gray-200 flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-ukzn-black p-3 md:p-4 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center">
            <div className="bg-ukzn-gold p-1.5 rounded-full mr-3">
                <Bot className="w-4 h-4 md:w-5 md:h-5 text-ukzn-black" />
            </div>
            <div>
              <h3 className="font-bold text-sm md:text-base">Policy Advisor</h3>
              <p className="text-[10px] md:text-xs text-gray-300">Based on UKZN Guidelines (Jan 2025)</p>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-4 bg-gray-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl p-3 md:p-4 ${
                msg.role === 'user' 
                  ? 'bg-ukzn-black text-white rounded-tr-none' 
                  : 'bg-white border border-gray-200 text-gray-900 rounded-tl-none shadow-sm'
              }`}>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}
          
          {loading && (
             <div className="flex justify-start">
               <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-2">
                 <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                 <span className="text-xs text-gray-500">Consulting guidelines...</span>
               </div>
             </div>
          )}
          
          {/* Suggestions (Only show if minimal history) */}
          {messages.length < 3 && !loading && (
            <div className="grid grid-cols-1 gap-2 mt-4 pb-4">
              {SUGGESTED_QUESTIONS.slice(0, 4).map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  className="text-left text-xs p-3 bg-white border border-gray-200 hover:border-ukzn-gold hover:bg-yellow-50 rounded-lg transition-colors text-gray-700 flex items-start"
                >
                  <MessageCircle className="w-3 h-3 mr-2 mt-0.5 text-ukzn-gold shrink-0" />
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-3 md:p-4 bg-white border-t border-gray-200 shrink-0">
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about specific scenarios..."
              className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-ukzn-gold focus:border-transparent resize-none outline-none text-gray-900 placeholder-gray-500 text-sm md:text-base"
              rows={1}
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="absolute right-2 top-2 p-1.5 bg-ukzn-gold text-ukzn-black rounded-lg hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
          <p className="text-[10px] md:text-xs text-gray-400 mt-2 text-center flex items-center justify-center">
             <AlertTriangle className="w-3 h-3 mr-1" /> Use as guidance, not legal rulings.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Advisor;