import { useCvGenerator } from './hooks/useCvGenerator';
import { Sidebar } from './components/Sidebar';
import { LatexEditor } from './components/LatexEditor';
import { PdfPreview } from './components/PdfPreview';

function App() {
  const {
    apiKey, setApiKey,
    jsonInput, setJsonInput,
    jobDescription, setJobDescription,
    aiState,
    latexCode, updateLatex,
    pdfUrl,
    error,
    isCompiling,
    generateCv,
    compileManual
  } = useCvGenerator();

  return (
    <div className="dashboard-container">
      <Sidebar 
        apiKey={apiKey} setApiKey={setApiKey}
        jsonInput={jsonInput} setJsonInput={setJsonInput}
        jobDescription={jobDescription} setJobDescription={setJobDescription}
        generateCv={generateCv}
        aiState={aiState}
      />
      <div className="main-content">
        <LatexEditor 
          latexCode={latexCode}
          updateLatex={updateLatex}
          compileManual={compileManual}
          isCompiling={isCompiling}
        />
        <PdfPreview 
          pdfUrl={pdfUrl}
          error={error}
        />
      </div>
    </div>
  );
}

export default App;
