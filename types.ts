export interface Metric {
  name: string;
  score: number; // 0-10
  feedback: string;
}

export interface AnalysisResult {
  repoName: string;
  overallScore: number; // 0-100
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
  roadmap: string[];
  dimensions: {
    codeQuality: number;
    structure: number;
    documentation: number;
    testing: number;
    relevance: number;
  };
  keyStrengths: string[];
  keyWeaknesses: string[];
  sources?: { title: string; uri: string }[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}