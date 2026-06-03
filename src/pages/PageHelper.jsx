import React from 'react';

const PageHelper = ({ title }) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{title}</h1>
        <p className="text-slate-500">Manage your {title.toLowerCase()} and view detailed reports.</p>
      </div>
      
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm min-h-[400px] flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <div className="w-8 h-8 border-2 border-slate-200 border-t-accent rounded-full animate-spin" />
        </div>
        <h3 className="text-lg font-semibold text-slate-700">Loading {title}...</h3>
        <p className="text-slate-400 mt-1 max-w-xs">We're gathering the latest data for your dashboard.</p>
      </div>
    </div>
  );
};

export default PageHelper;
