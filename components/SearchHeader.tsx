import React, { useState } from 'react';
import { Search, Github, Loader2 } from 'lucide-react';

interface SearchHeaderProps {
  onAnalyze: (url: string) => void;
  isLoading: boolean;
}

export const SearchHeader: React.FC<SearchHeaderProps> = ({ onAnalyze, isLoading }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url.trim());
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto text-center py-12 px-4">
      <div className="flex items-center justify-center gap-3 mb-4 text-orange-500">
        <Github className="w-10 h-10" />
        <h1 className="text-4xl font-bold tracking-tight text-white">GitGrade</h1>
      </div>
      <p className="text-slate-400 mb-8 text-lg">
        AI-powered Code Analysis & Developer Profiling. <br/>
        Enter a GitHub URL to get your Score, Summary, and Personalized Roadmap.
      </p>

      <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto">
        <div className="relative flex items-center">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://github.com/username/repository"
            className="w-full h-14 pl-12 pr-32 bg-slate-800 border-2 border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all text-lg shadow-lg"
            required
            disabled={isLoading}
          />
          <Search className="absolute left-4 w-6 h-6 text-slate-500" />
          <button
            type="submit"
            disabled={isLoading || !url}
            className="absolute right-2 h-10 px-6 bg-orange-600 hover:bg-orange-500 disabled:bg-slate-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing</span>
              </>
            ) : (
              'Analyze'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};