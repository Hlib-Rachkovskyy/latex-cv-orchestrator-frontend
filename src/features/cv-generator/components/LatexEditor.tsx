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
    <div className="flex-1 flex flex-col border-r border-gray-200 bg-white">
      <div className="h-[60px] px-5 border-b border-gray-200 flex justify-between items-center bg-slate-50">
        <h2 className="text-lg font-semibold">LaTeX Source</h2>
        <button 
          onClick={compileManual}
          disabled={isCompiling || !latexCode.trim()}
          className="px-4 py-2 bg-white border border-gray-200 rounded-md text-sm font-medium text-gray-800 transition-colors hover:bg-slate-100 hover:border-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCompiling ? 'Compiling...' : 'Re-compile PDF'}
        </button>
      </div>
      <textarea
        value={latexCode}
        onChange={(e) => updateLatex(e.target.value)}
        placeholder="% Generated LaTeX will appear here..."
        spellCheck="false"
        className="flex-1 w-full p-5 border-none resize-none font-mono text-sm leading-relaxed outline-none bg-[#1e1e1e] text-[#d4d4d4]"
      />
    </div>
  );
};
