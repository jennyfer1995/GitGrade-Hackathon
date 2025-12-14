import React from 'react';
import { AnalysisResult } from '../types';
import { ScoreGauge } from './ScoreGauge';
import { MetricCard } from './MetricCard';
import { BookOpen, Code2, Layers, ShieldCheck, Target, Map, ArrowRight, Link as LinkIcon } from 'lucide-react';

interface AnalysisDashboardProps {
  result: AnalysisResult;
}

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result }) => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 pb-20 animate-in fade-in duration-500 slide-in-from-bottom-4">
      
      {/* Header Info */}
      <div className="mb-8 text-center md:text-left">
        <h2 className="text-2xl font-bold text-white mb-1">{result.repoName}</h2>
        <p className="text-slate-400">Analysis complete</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Left Column: Score */}
        <div className="lg:col-span-1">
          <ScoreGauge score={result.overallScore} level={result.level} />
        </div>

        {/* Middle Column: Summary & Metrics */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Summary Card */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-400" />
              Executive Summary
            </h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {result.summary}
            </p>
          </div>

          {/* Dimensions Grid */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
             <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-purple-400" />
              Detailed Dimensions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              <MetricCard label="Code Quality" value={result.dimensions.codeQuality} />
              <MetricCard label="Project Structure" value={result.dimensions.structure} />
              <MetricCard label="Documentation" value={result.dimensions.documentation} />
              <MetricCard label="Test Coverage" value={result.dimensions.testing} />
              <MetricCard label="Real-world Relevance" value={result.dimensions.relevance} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Strengths & Weaknesses */}
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg h-fit">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-400" />
            Key Insights
          </h3>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-3">Strengths</h4>
              <ul className="space-y-2">
                {result.keyStrengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-300">
                    <div className="min-w-[6px] h-[6px] rounded-full bg-green-500 mt-2"></div>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="w-full h-px bg-slate-700"></div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-3">Areas for Improvement</h4>
              <ul className="space-y-2">
                 {result.keyWeaknesses.map((w, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-300">
                    <div className="min-w-[6px] h-[6px] rounded-full bg-red-500 mt-2"></div>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Personalized Roadmap */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-orange-500/30 shadow-lg shadow-orange-900/10">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Map className="w-5 h-5 text-orange-500" />
            Personalized Roadmap
          </h3>
          
          <div className="relative border-l-2 border-slate-700 ml-3 space-y-8 pb-2">
            {result.roadmap.map((step, index) => (
              <div key={index} className="relative pl-8">
                {/* Timeline dot */}
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-orange-500"></div>
                
                <h4 className="text-white font-medium text-lg mb-1">Step {index + 1}</h4>
                <p className="text-slate-400">
                  {step}
                </p>
                {index < result.roadmap.length - 1 && (
                  <div className="mt-4">
                    <ArrowRight className="w-4 h-4 text-slate-600 rotate-90 md:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg">
             <p className="text-sm text-orange-200 text-center">
               Follow this roadmap to level up your repository to the next tier!
             </p>
          </div>
        </div>
      </div>

      {/* Sources / Grounding Data */}
      {result.sources && result.sources.length > 0 && (
        <div className="mt-8 pt-6 border-t border-slate-800">
          <h4 className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2">
            <LinkIcon className="w-4 h-4" />
            Sources & References
          </h4>
          <div className="flex flex-wrap gap-3">
            {result.sources.map((source, i) => (
              <a 
                key={i} 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs text-blue-400 hover:text-blue-300 bg-slate-800/50 hover:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 transition-colors truncate max-w-sm flex items-center gap-1"
              >
                {source.title || new URL(source.uri).hostname}
              </a>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};