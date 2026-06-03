import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../../utils/cn';

const StatCard = ({ title, value, icon: Icon, growthPercentage, growthType }) => {
  const isIncrease = growthType === 'increase';
  const isDecrease = growthType === 'decrease';

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2.5 bg-slate-50 rounded-xl text-slate-600 group-hover:bg-accent group-hover:text-white transition-colors">
          <Icon size={24} />
        </div>
        {growthPercentage && (
          <div className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold",
            isIncrease ? "bg-emerald-50 text-emerald-600" : 
            isDecrease ? "bg-rose-50 text-rose-600" : 
            "bg-slate-50 text-slate-600"
          )}>
            {isIncrease && <TrendingUp size={14} />}
            {isDecrease && <TrendingDown size={14} />}
            {!isIncrease && !isDecrease && <Minus size={14} />}
            {growthPercentage}%
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{value}</h3>
      </div>
    </div>
  );
};

export default StatCard;
