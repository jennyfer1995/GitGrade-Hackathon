import React, { useState } from 'react';
import { SearchHeader } from './components/SearchHeader';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { AnalysisResult, AnalysisStatus } from './types';
import { analyzeRepository } from './services/geminiService';
import { AlertCircle, Terminal } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (url: string) => {
    setStatus(AnalysisStatus.LOADING);
    setError(null);
    setResult(null);

    try {
      // Small artificial delay to show the nice loading animation if API is too fast, 
      // but mostly Gemini takes a few seconds.
      const data = await analyzeRepository(url);
      setResult(data);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to analyze repository. Please try again.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50 selection:bg-orange-500 selection:text-white">
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <SearchHeader onAnalyze={handleAnalyze} isLoading={status === AnalysisStatus.LOADING} />

        <main className="flex-grow flex flex-col items-center w-full">
          {status === AnalysisStatus.LOADING && (
            <div className="flex flex-col items-center justify-center py-20 animate-pulse">
               <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-6"></div>
               <p className="text-xl text-slate-300 font-light">Analyzing Codebase...</p>
               <p className="text-sm text-slate-500 mt-2">Fetching structure, checking docs, calculating scores</p>
               <div className="mt-8 font-mono text-xs text-slate-600 bg-slate-900 p-4 rounded-lg border border-slate-800 max-w-sm w-full">
                  <div className="mb-1 text-green-500">$ git clone {result?.repoName || 'repository'}</div>
                  <div className="mb-1 text-blue-400">... counting lines of code</div>
                  <div className="mb-1 text-purple-400">... analyzing complexity</div>
                  <div className="animate-pulse">_</div>
               </div>
            </div>
          )}

          {status === AnalysisStatus.ERROR && (
            <div className="max-w-md mx-auto mt-8 p-6 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-4 text-red-200">
              <AlertCircle className="w-6 h-6 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-1">Analysis Failed</h3>
                <p className="text-sm opacity-90">{error}</p>
              </div>
            </div>
          )}

          {status === AnalysisStatus.SUCCESS && result && (
            <AnalysisDashboard result={result} />
          )}
          
          {status === AnalysisStatus.IDLE && (
            <div className="mt-12 text-center opacity-40 hover:opacity-100 transition-opacity">
               <div className="flex justify-center gap-8">
                 <div className="flex flex-col items-center gap-2">
                    <Terminal className="w-8 h-8" />
                    <span className="text-xs">Deep Analysis</span>
                 </div>
                 <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold">A+</div>
                    <span className="text-xs">Smart Grading</span>
                 </div>
               </div>
            </div>
          )}
        </main>
        
        <footer className="py-6 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} GitGrade Hackathon Edition. Powered by Gemini.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;