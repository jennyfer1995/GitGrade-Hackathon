import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface ScoreGaugeProps {
  score: number;
  level: string;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score, level }) => {
  const data = [
    {
      name: 'Score',
      value: score,
      fill: score >= 80 ? '#22c55e' : score >= 50 ? '#f97316' : '#ef4444',
    },
  ];

  const getLevelColor = (l: string) => {
    switch (l) {
      case 'Advanced': return 'text-green-500';
      case 'Intermediate': return 'text-orange-500';
      default: return 'text-red-500';
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-slate-800 rounded-2xl border border-slate-700 shadow-xl h-full min-h-[300px]">
      <h3 className="text-xl font-semibold text-slate-300 mb-2">Overall Score</h3>
      <div className="w-full h-48 relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="70%"
            outerRadius="100%"
            barSize={15}
            data={data}
            startAngle={180}
            endAngle={0}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />
            <RadialBar
              background
              dataKey="value"
              cornerRadius={10}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
          <span className="text-5xl font-bold text-white">{score}</span>
          <span className="text-slate-400 text-sm">/ 100</span>
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <span className={`text-2xl font-bold tracking-wide uppercase ${getLevelColor(level)}`}>
          {level}
        </span>
        <p className="text-slate-500 text-sm mt-1">Developer Proficiency</p>
      </div>
    </div>
  );
};