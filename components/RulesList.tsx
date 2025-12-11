import React from 'react';
import { Shield, BookOpen, UserCheck, AlertTriangle, Eye, Gavel } from 'lucide-react';

const RulesList: React.FC = () => {
  const rules = [
    {
      icon: Shield,
      title: "1. Intellectual Sovereignty",
      desc: "You are the author. You must remain in control of the creative and critical process. AI is a tool, not a replacement for your mind."
    },
    {
      icon: BookOpen,
      title: "2. Module Outlines govern use",
      desc: "The Module Outline is the supreme law for that specific course. If it says 'No AI', using AI is misconduct. Always check the outline first."
    },
    {
      icon: Eye,
      title: "3. Mandatory Disclosure",
      desc: "If you use AI (Level 1 or 2), you MUST disclose it. Use the standard UKZN Declaration Form. Hiding AI use is considered academic dishonesty."
    },
    {
      icon: UserCheck,
      title: "4. Verification is Your Duty",
      desc: "AI models hallucinate (lie). You must verify every fact, case law, and citation against a real source. You are liable for any errors the AI makes."
    },
    {
      icon: AlertTriangle,
      title: "5. Data Privacy",
      desc: "Never upload confidential data, patient information, or other students' work into public AI tools. Once uploaded, you lose control of that data."
    },
    {
      icon: Gavel,
      title: "6. Disciplinary Action",
      desc: "Failure to acknowledge AI assistance, or submitting AI-generated text as your own without significant intellectual contribution, constitutes plagiarism/misconduct."
    }
  ];

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 pb-24 md:pb-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-2">Core Principles</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          What is actually said in the UKZN Guidelines (Effective Jan 2025).
        </p>
      </div>

      <div className="grid gap-4">
        {rules.map((rule, index) => (
          <div key={index} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-start">
            <div className="bg-gray-100 p-2 rounded-lg mr-4 shrink-0">
              <rule.icon className="w-6 h-6 text-ukzn-black" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">{rule.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{rule.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-ukzn-gold/10 p-6 rounded-xl border border-ukzn-gold/30 text-center">
        <h3 className="font-bold text-ukzn-black mb-2">The Golden Rule</h3>
        <p className="text-sm text-gray-800 italic">
          "Students must not use GAI tools to do their work for them, but rather to help them do their work better."
        </p>
      </div>
    </div>
  );
};

export default RulesList;