import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: number; // 0-10
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value }) => {
  const percentage = (value / 10) * 100;
  
  let colorClass = 'bg-red-500';
  if (value >= 8) colorClass = 'bg-green-500';
  else if (value >= 5) colorClass = 'bg-orange-500';

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-slate-300">{label}</span>
        <span className="text-sm font-bold text-white">{value}/10</span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2.5">
        <div
          className={`h-2.5 rounded-full ${colorClass} transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};