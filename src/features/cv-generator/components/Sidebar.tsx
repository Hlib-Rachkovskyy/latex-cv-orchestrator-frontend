import React from 'react';
import type { AIState } from '../api/aiPipeline';

interface SidebarProps {
  apiKey: string;
  setApiKey: (val: string) => void;
  jsonInput: string;
  setJsonInput: (val: string) => void;
  jobDescription: string;
  setJobDescription: (val: string) => void;
  generateCv: () => void;
  aiState: AIState;
}

export const Sidebar: React.FC<SidebarProps> = ({
  apiKey, setApiKey,
  jsonInput, setJsonInput,
  jobDescription, setJobDescription,
  generateCv, aiState
}) => {
  const isWorking = ['evaluating', 'generating', 'reviewing'].includes(aiState);

  return (
    <div className="w-[350px] bg-white border-r border-gray-200 p-5 flex flex-col gap-5 overflow-y-auto">
      <h2 className="text-xl font-semibold text-blue-500 mb-2">CV Generator</h2>
      
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Gemini API Key</label>
        <input 
          type="password" 
          value={apiKey} 
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="AIzaSy..." 
          className="w-full p-2.5 border border-gray-200 rounded-md text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Master JSON Achievements</label>
        <textarea 
          value={jsonInput} 
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Paste your JSON here..." 
          rows={6}
          className="w-full p-2.5 border border-gray-200 rounded-md text-sm resize-y outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Target Job Description</label>
        <textarea 
          value={jobDescription} 
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..." 
          rows={6}
          className="w-full p-2.5 border border-gray-200 rounded-md text-sm resize-y outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <button 
        onClick={generateCv} 
        disabled={isWorking || !apiKey.trim()}
        className="bg-blue-500 text-white p-3 rounded-md font-semibold transition-colors hover:bg-blue-600 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isWorking ? 'Processing...' : 'Generate CV'}
      </button>

      {isWorking && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-md flex justify-between items-center text-sm">
          <p>Status: <strong>{aiState}</strong></p>
          <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
        </div>
      )}
      {aiState === 'error' && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-500 rounded-md text-sm">
          <p>An error occurred. Check the console.</p>
        </div>
      )}
    </div>
  );
};
