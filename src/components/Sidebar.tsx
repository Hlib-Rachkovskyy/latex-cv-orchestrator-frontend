import React from 'react';
import type { AIState } from '../services/aiPipeline';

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
    <div className="sidebar">
      <h2>CV Generator</h2>
      
      <div className="input-group">
        <label>Gemini API Key</label>
        <input 
          type="password" 
          value={apiKey} 
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="AIzaSy..." 
        />
      </div>

      <div className="input-group">
        <label>Master JSON Achievements</label>
        <textarea 
          value={jsonInput} 
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Paste your JSON here..." 
          rows={6}
        />
      </div>

      <div className="input-group">
        <label>Target Job Description</label>
        <textarea 
          value={jobDescription} 
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..." 
          rows={6}
        />
      </div>

      <button 
        className="generate-btn" 
        onClick={generateCv} 
        disabled={isWorking || !apiKey.trim()}
      >
        {isWorking ? 'Processing...' : 'Generate CV'}
      </button>

      {isWorking && (
        <div className="ai-status">
          <p>Status: <strong>{aiState}</strong></p>
          <div className="spinner"></div>
        </div>
      )}
      {aiState === 'error' && (
        <div className="error-message">
          <p>An error occurred. Check the console.</p>
        </div>
      )}
    </div>
  );
};
