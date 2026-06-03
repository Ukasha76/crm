import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

const TableCard = ({ title, data, columns, onRowClick }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-slate-50 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        <button className="text-sm font-semibold text-accent hover:text-accent/80 transition-colors flex items-center gap-1">
          View All
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50">
              {columns.map((column, idx) => (
                <th 
                  key={idx} 
                  className={cn(
                    "px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider",
                    column.className
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data.map((row, rowIdx) => (
              <tr 
                key={rowIdx} 
                onClick={() => onRowClick && onRowClick(row)}
                className={cn(
                  "hover:bg-slate-50/50 transition-colors cursor-pointer",
                )}
              >
                {columns.map((column, colIdx) => (
                  <td 
                    key={colIdx} 
                    className={cn(
                      "px-6 py-4 text-sm text-slate-600",
                      column.cellClassName
                    )}
                  >
                    {column.render ? column.render(row) : row[column.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableCard;
