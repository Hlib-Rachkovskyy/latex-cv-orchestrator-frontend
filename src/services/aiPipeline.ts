export type AIState = 'idle' | 'evaluating' | 'generating' | 'reviewing' | 'complete' | 'error';

export interface PipelineResult {
  latex: string;
  error?: string;
}

export const runAIPipeline = async (
  apiKey: string,
  jsonInput: string,
  jobDescription: string,
  onStateChange: (state: AIState) => void
): Promise<PipelineResult> => {
  try {
    if (!apiKey) throw new Error("API Key is required");
    
    // Stage 1: Evaluator
    onStateChange('evaluating');
    await new Promise(resolve => setTimeout(resolve, 1500)); // Mock delay
    // TODO: Call Gemini API here with Evaluator Prompt
    console.log("Evaluating job description against achievements...", { jsonInput, jobDescription });

    // Stage 2: Generator
    onStateChange('generating');
    await new Promise(resolve => setTimeout(resolve, 1500)); // Mock delay
    // TODO: Call Gemini API here with Generator Prompt
    const mockLatex = `\\documentclass{article}
\\begin{document}
\\section{Experience}
Generated based on evaluation...
\\end{document}`;

    // Stage 3: Reviewer
    onStateChange('reviewing');
    await new Promise(resolve => setTimeout(resolve, 1500)); // Mock delay
    // TODO: Call Gemini API here with Reviewer Prompt
    const finalLatex = mockLatex.replace('...', 'Reviewed and perfected!');

    onStateChange('complete');
    return { latex: finalLatex };
  } catch (error: any) {
    onStateChange('error');
    return { latex: '', error: error.message || 'An unknown error occurred' };
  }
};
