import { useCvGenerator } from './features/cv-generator/hooks/useCvGenerator';
import { Sidebar } from './features/cv-generator/components/Sidebar';
import { LatexEditor } from './features/cv-generator/components/LatexEditor';
import { PdfPreview } from './features/cv-generator/components/PdfPreview';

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
    <div className="flex h-screen w-screen">
      <Sidebar 
        apiKey={apiKey} setApiKey={setApiKey}
        jsonInput={jsonInput} setJsonInput={setJsonInput}
        jobDescription={jobDescription} setJobDescription={setJobDescription}
        generateCv={generateCv}
        aiState={aiState}
      />
      <div className="flex-1 flex overflow-hidden">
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
