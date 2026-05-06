export const compilePdf = async (latex: string): Promise<string> => {
  console.log("Mocking PDF compilation for latex length:", latex.length);
  
  // We mock a short delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Return a dummy PDF blob URL (in reality, this would fetch from the backend)
  // We'll create a simple text file blob and pretend it's a PDF for the mock
  const blob = new Blob(['Mock PDF Content - Imagine this is a real PDF rendering of the LaTeX'], { type: 'application/pdf' });
  return URL.createObjectURL(blob);
};
