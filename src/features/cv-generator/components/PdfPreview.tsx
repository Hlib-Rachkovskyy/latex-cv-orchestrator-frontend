import React from 'react';

interface PdfPreviewProps {
  pdfUrl: string | null;
  error: string | null;
}

export const PdfPreview: React.FC<PdfPreviewProps> = ({ pdfUrl, error }) => {
  return (
    <div className="flex-1 flex flex-col bg-slate-200">
      <div className="h-[60px] px-5 border-b border-gray-200 flex justify-between items-center bg-slate-50">
        <h2 className="text-lg font-semibold">PDF Preview</h2>
        {pdfUrl && (
          <a 
            href={pdfUrl} 
            download="resume.pdf" 
            className="px-4 py-2 bg-white border border-gray-200 rounded-md text-sm font-medium text-gray-800 transition-colors hover:bg-slate-100 hover:border-slate-300 decoration-none"
          >
            Download PDF
          </a>
        )}
      </div>
      
      <div className="flex-1 flex items-center justify-center overflow-hidden p-5">
        {error ? (
          <div className="bg-white p-5 rounded-lg border-l-4 border-red-500 shadow-sm">
            <p className="text-gray-800"><strong>Error:</strong> {error}</p>
          </div>
        ) : pdfUrl ? (
          <iframe 
            src={pdfUrl} 
            className="w-full h-full border border-gray-200 bg-white shadow-md" 
            title="PDF Preview"
          />
        ) : (
          <div className="text-gray-500 text-sm">
            <p>PDF preview will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
