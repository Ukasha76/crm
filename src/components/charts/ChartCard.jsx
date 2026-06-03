import React from 'react';
import { MoreHorizontal } from 'lucide-react';

const ChartCard = ({ title, children, subtitle }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
        </div>
        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
          <MoreHorizontal size={20} />
        </button>
      </div>
      <div className="flex-1 min-h-[300px]">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;
