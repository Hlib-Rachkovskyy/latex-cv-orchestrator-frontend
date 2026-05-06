# AI-Powered CV Generator

A React-based frontend dashboard for generating highly tailored CVs using AI. The application takes a user's master list of achievements (JSON) and a specific Job Description, and uses a 3-stage AI pipeline to generate a formatted LaTeX CV. 

This repository currently contains the frontend dashboard and the architectural foundation for the AI orchestration. 

## Key Features

- **Unified Dashboard Layout**: A split-pane interface allowing users to simultaneously edit inputs, tweak raw LaTeX, and preview the compiled PDF without losing context.
- **Client-Side AI Orchestration**: A structured 3-stage agentic pipeline (Evaluator → Generator → Reviewer) designed to run in the browser to ensure maximum privacy and flexibility.
- **Real-Time Editor**: An integrated LaTeX source editor for power users to refine the AI's output.
- **Feature-Based Architecture**: Strict separation of concerns keeping API layers, global state hooks, and presentation components isolated.

---

## Tech Stack

- **Language**: TypeScript
- **Framework**: React 19 (via Vite)
- **Styling**: Tailwind CSS v4
- **State Management**: Custom React Hooks
- **Target Deployment**: Vercel / Netlify (Static Hosting)

---

## Prerequisites

- Node.js 20 or higher
- `npm` (Node Package Manager)

---

## Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd resume-generator
```

### 2. Install Dependencies

Install the required packages using npm:

```bash
npm install
```

### 3. Start Development Server

Run the Vite development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Architecture Overview

### Directory Structure

The codebase strictly follows a Feature-Based Organization pattern to ensure scalability.

```text
src/
├── features/
│   └── cv-generator/
│       ├── api/               # API layer and AI orchestration logic
│       │   ├── aiPipeline.ts  # The 3-agent orchestration pipeline
│       │   └── pdfCompiler.ts # Backend integration for PDF compilation
│       ├── components/        # UI components specific to this feature
│       │   ├── LatexEditor.tsx
│       │   ├── PdfPreview.tsx
│       │   └── Sidebar.tsx
│       └── hooks/             # Custom state management
│           └── useCvGenerator.ts
├── App.tsx                    # Main layout composition
├── index.css                  # Tailwind CSS v4 configuration
└── vite.config.ts             # Vite configuration with Tailwind plugin
```

### Data Flow

1. User inputs API Key, JSON achievements, and Job Description in the `Sidebar`.
2. Clicking "Generate CV" triggers `generateCv()` in the `useCvGenerator` hook.
3. The hook calls `runAIPipeline()` in `aiPipeline.ts`.
4. The pipeline sequentially runs 3 stages:
   - **Evaluator**: Analyzes inputs to filter relevant achievements.
   - **Generator**: Produces the initial LaTeX code.
   - **Reviewer**: Fixes formatting and finalizes the LaTeX string.
5. The resulting LaTeX is stored in state and displayed in the `LatexEditor`.
6. The hook automatically calls `compilePdf()` in `pdfCompiler.ts` to convert the LaTeX to a PDF blob.
7. The `PdfPreview` component renders the resulting blob in an `<iframe>`.

---

## Functionalities Needed to Implement (Roadmap)

The current state of the project provides the complete UI and data flow architecture, but uses mocked services for development. The following functionalities must be implemented for a production release:

### 1. Connect the Gemini API (`src/features/cv-generator/api/aiPipeline.ts`)
The `aiPipeline.ts` currently simulates the AI pipeline with `setTimeout()`.
- **Task**: Integrate the `@google/genai` SDK or use native `fetch()` to call the Gemini API.
- **Task**: Write the specific system prompts for the Evaluator, Generator, and Reviewer subagents.
- **Task**: Parse the structured output from each step to pass to the next.

### 2. Implement the Backend PDF Compiler (`src/features/cv-generator/api/pdfCompiler.ts`)
The `pdfCompiler.ts` currently creates a dummy text file to mock the PDF rendering process.
- **Task**: Build a backend service (e.g., using Node.js + `pdflatex`, or a serverless function) that accepts a raw LaTeX string and returns a compiled `.pdf` file.
- **Task**: Update `compilePdf()` to make a `POST` request to this new backend endpoint and return the `Blob` URL.

### 3. Polish the LaTeX Editor (`src/features/cv-generator/components/LatexEditor.tsx`)
- **Task**: Replace the native `<textarea>` with a robust code editor component like Monaco Editor (`@monaco-editor/react`) for syntax highlighting, line numbers, and better LaTeX autocompletion.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Compile TypeScript and build for production |
| `npm run preview` | Serve the production build locally for testing |
| `npm run lint` | Run ESLint across the codebase |

---

## Deployment

Because the AI orchestration currently runs in the browser, this project can be hosted on any static hosting provider.

### Vercel / Netlify

1. Connect your GitHub repository to Vercel or Netlify.
2. Set the build command to: `npm run build`
3. Set the output directory to: `dist`
4. Deploy!

*Note: Once the backend PDF compiler is built, ensure CORS is properly configured to allow requests from your frontend domain.*
