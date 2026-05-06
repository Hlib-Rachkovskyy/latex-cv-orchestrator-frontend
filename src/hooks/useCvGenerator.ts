import { useState, useCallback } from 'react';
import { runAIPipeline } from '../services/aiPipeline';
import type { AIState } from '../services/aiPipeline';
import { compilePdf } from '../services/pdfCompiler';

export const useCvGenerator = () => {
  const [apiKey, setApiKey] = useState('');
  const [jsonInput, setJsonInput] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  
  const [aiState, setAiState] = useState<AIState>('idle');
  const [latexCode, setLatexCode] = useState('');
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCompiling, setIsCompiling] = useState(false);

  const generateCv = useCallback(async () => {
    setError(null);
    setPdfUrl(null);
    
    const result = await runAIPipeline(apiKey, jsonInput, jobDescription, setAiState);
    
    if (result.error) {
      setError(result.error);
    } else {
      setLatexCode(result.latex);
      // Trigger compile
      compile(result.latex);
    }
  }, [apiKey, jsonInput, jobDescription]);

  const compile = useCallback(async (latex: string) => {
    setIsCompiling(true);
    try {
      const url = await compilePdf(latex);
      setPdfUrl(url);
    } catch (err: any) {
      setError(err.message || "Failed to compile PDF");
    } finally {
      setIsCompiling(false);
    }
  }, []);

  // Update compilation when user manually changes latex
  // We can debounce this or let the user click a "Compile" button.
  // For now, let's provide a manual compile function.
  const updateLatex = useCallback((newLatex: string) => {
    setLatexCode(newLatex);
  }, []);

  return {
    apiKey, setApiKey,
    jsonInput, setJsonInput,
    jobDescription, setJobDescription,
    aiState,
    latexCode, updateLatex,
    pdfUrl,
    error,
    isCompiling,
    generateCv,
    compileManual: () => compile(latexCode)
  };
};
