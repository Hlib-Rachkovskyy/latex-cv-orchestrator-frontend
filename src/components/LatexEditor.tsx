import React from 'react';

interface LatexEditorProps {
  latexCode: string;
  updateLatex: (val: string) => void;
  compileManual: () => void;
  isCompiling: boolean;
}

export const LatexEditor: React.FC<LatexEditorProps> = ({
  latexCode, updateLatex, compileManual, isCompiling
}) => {
  return (
    <div className="latex-editor">
      <div className="editor-header">
        <h2>LaTeX Source</h2>
        <button 
          className="compile-btn" 
          onClick={compileManual}
          disabled={isCompiling || !latexCode.trim()}
        >
          {isCompiling ? 'Compiling...' : 'Re-compile PDF'}
        </button>
      </div>
      <textarea
        className="editor-textarea"
        value={latexCode}
        onChange={(e) => updateLatex(e.target.value)}
        placeholder="% Generated LaTeX will appear here..."
        spellCheck="false"
      />
    </div>
  );
};
