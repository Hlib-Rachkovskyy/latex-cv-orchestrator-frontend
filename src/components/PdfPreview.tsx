import React from 'react';

interface PdfPreviewProps {
  pdfUrl: string | null;
  error: string | null;
}

export const PdfPreview: React.FC<PdfPreviewProps> = ({ pdfUrl, error }) => {
  return (
    <div className="pdf-preview">
      <div className="preview-header">
        <h2>PDF Preview</h2>
        {pdfUrl && (
          <a href={pdfUrl} download="resume.pdf" className="download-btn">
            Download PDF
          </a>
        )}
      </div>
      
      <div className="preview-content">
        {error ? (
          <div className="preview-error">
            <p><strong>Error:</strong> {error}</p>
          </div>
        ) : pdfUrl ? (
          <iframe 
            src={pdfUrl} 
            className="pdf-iframe" 
            title="PDF Preview"
          />
        ) : (
          <div className="preview-empty">
            <p>PDF preview will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
