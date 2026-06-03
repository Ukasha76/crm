import React from 'react';
import { cn } from '../../utils/cn';

const ActivityCard = ({ title, activities }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
      </div>
      <div className="flex-1 space-y-6">
        {activities.map((activity, idx) => (
          <div key={idx} className="flex gap-4 group">
            <div className="relative flex flex-col items-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 z-10",
                activity.bgColor || "bg-accent"
              )}>
                {activity.icon && <activity.icon size={18} />}
              </div>
              {idx !== activities.length - 1 && (
                <div className="w-[2px] h-full bg-slate-100 absolute top-10" />
              )}
            </div>
            <div className="pb-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-bold text-slate-800">{activity.user}</span>
                <span className="text-xs text-slate-400">{activity.time}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activity.action} <span className="font-semibold text-slate-700">{activity.target}</span>
              </p>
              {activity.tag && (
                <span className="inline-block mt-2 px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-bold uppercase tracking-wider">
                  {activity.tag}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityCard;
